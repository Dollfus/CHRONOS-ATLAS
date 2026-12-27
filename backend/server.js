
const express = require("express");
const cors = require("cors");

const db = require("./database");

const app = express();

    const PORT = 3000;
    app.use(cors({
        origin: "http://127.0.0.1:5500"
    }));
    // Frontend veya API istemcisinden gelen JSON verilerini okuyabilmemizi sağlıyoruz.
    app.use(express.json({ limit: "50kb" }));

    app.get("/api/durum", function(req, res) {
        res.json({
            proje: "Chronos Atlas",
            durum: "aktif",
            mesaj: "Backend API başarıyla çalışıyor!"
        });
    });

app.get("/api/ulkeler", function(req, res) {

    const ulkeler = db.prepare(
        "SELECT id, ad, baskent FROM ulkeler"
    ).all();

    res.json(ulkeler);

});
app.get("/api/tarihsel-veri", function(req, res) {

    
    const ulke = req.query.ulke;
    const yil = Number(req.query.yil);
    const donem = req.query.donem;

 
    if (
        !ulke ||
        !Number.isInteger(yil) ||
        yil < 1 ||
        (donem !== "BCE" && donem !== "CE")
    ) {

        return res.status(400).json({
            hata: "Geçersiz tarihsel veri isteği."
        });

    }

    
    const ulkeKaydi = db.prepare(
        "SELECT id FROM ulkeler WHERE id = ?"
    ).get(ulke);

    if (!ulkeKaydi) {

        return res.status(404).json({
            hata: "Ülke bulunamadı."
        });

    }

    
    const kayitlar = db.prepare(`
        SELECT *
        FROM tarihsel_veriler
        WHERE ulke_id = ? AND yil = ? AND donem = ?
        ORDER BY bolge, siyasi_varlik
    `).all(ulke, yil, donem);

    res.json({
        ulke: ulke,
        yil: yil,
        donem: donem,
        kayitlar: kayitlar
    });

});
// Yeni tarihsel kayıt ekleme isteğini karşılıyoruz.
app.post("/api/tarihsel-veri", function(req, res) {

    // Frontend'den gelen JSON verisini alıyoruz.
    const veri = req.body;

    // Gönderilen verinin geçerli bir nesne olup olmadığını kontrol ediyoruz.
    if (!veri || typeof veri !== "object" || Array.isArray(veri)) {

        return res.status(400).json({
            hata: "Geçerli bir JSON nesnesi gönderilmelidir."
        });

    }

    // Gerekli alanları alıyoruz ve metinlerin başındaki ve sonundaki boşlukları temizliyoruz.
    const ulkeId = typeof veri.ulke_id === "string"
        ? veri.ulke_id.trim()
        : "";

    const yil = Number(veri.yil);
    const donem = veri.donem;

    const bolge = typeof veri.bolge === "string"
        ? veri.bolge.trim()
        : "";

    const siyasiVarlik = typeof veri.siyasi_varlik === "string"
        ? veri.siyasi_varlik.trim()
        : "";


    // Tarihsel kayıt için gerekli bilgilerin doğruluğunu kontrol ediyoruz.
    if (
        !ulkeId ||
        !Number.isInteger(yil) ||
        yil < 1 ||
        (donem !== "BCE" && donem !== "CE") ||
        !bolge ||
        !siyasiVarlik
    ) {

        return res.status(400).json({
            hata: "Ülke, yıl, dönem, bölge ve siyasi varlık bilgileri zorunludur."
        });

    }


    // İsteğe bağlı alanların metin veya null olarak gönderilmesini sağlıyoruz.
    const opsiyonelAlanlar = [
        "baskent",
        "yonetim_bicimi",
        "yonetici",
        "siyasi_aciklama",
        "ekonomik_aciklama",
        "askeri_aciklama",
        "kaynak"
    ];

    for (const alan of opsiyonelAlanlar) {

        if (
            veri[alan] !== undefined &&
            veri[alan] !== null &&
            typeof veri[alan] !== "string"
        ) {

            return res.status(400).json({
                hata: alan + " alanı metin olarak gönderilmelidir."
            });

        }

    }


    // Boş bırakılan isteğe bağlı alanları null olarak kaydediyoruz.
    function metinVeyaNull(deger) {

        if (typeof deger !== "string" || !deger.trim()) {
            return null;
        }

        return deger.trim();

    }


    const baskent = metinVeyaNull(veri.baskent);
    const yonetimBicimi = metinVeyaNull(veri.yonetim_bicimi);
    const yonetici = metinVeyaNull(veri.yonetici);
    const siyasiAciklama = metinVeyaNull(veri.siyasi_aciklama);
    const ekonomikAciklama = metinVeyaNull(veri.ekonomik_aciklama);
    const askeriAciklama = metinVeyaNull(veri.askeri_aciklama);
    const kaynak = metinVeyaNull(veri.kaynak);


    // Kaynak adresi gönderilmişse URL biçimini ve protokolünü kontrol ediyoruz.
    if (kaynak) {

        try {

            const kaynakURL = new URL(kaynak);

            if (
                kaynakURL.protocol !== "https:" &&
                kaynakURL.protocol !== "http:"
            ) {

                return res.status(400).json({
                    hata: "Kaynak adresi HTTP veya HTTPS olmalıdır."
                });

            }

        } catch (error) {

            return res.status(400).json({
                hata: "Geçerli bir kaynak adresi gönderilmelidir."
            });

        }

    }


    // İlişkilendirilen ülkenin veritabanında bulunup bulunmadığını kontrol ediyoruz.
    const ulkeKaydi = db.prepare(
        "SELECT id FROM ulkeler WHERE id = ?"
    ).get(ulkeId);

    if (!ulkeKaydi) {

        return res.status(404).json({
            hata: "Bu ülke veritabanında bulunamadı."
        });

    }


    // Aynı tarihsel kaydın daha önce eklenip eklenmediğini kontrol ediyoruz.
    const mevcutKayit = db.prepare(`
        SELECT id
        FROM tarihsel_veriler
        WHERE ulke_id = ?
        AND yil = ?
        AND donem = ?
        AND bolge = ?
        AND siyasi_varlik = ?
    `).get(
        ulkeId,
        yil,
        donem,
        bolge,
        siyasiVarlik
    );


    if (mevcutKayit) {

        return res.status(409).json({
            hata: "Bu tarihsel kayıt zaten mevcut.",
            kayit_id: mevcutKayit.id
        });

    }


    // Yeni tarihsel kaydı veritabanına ekliyoruz.
    try {

        const sonuc = db.prepare(`
            INSERT INTO tarihsel_veriler (
                ulke_id,
                yil,
                donem,
                bolge,
                siyasi_varlik,
                baskent,
                yonetim_bicimi,
                yonetici,
                siyasi_aciklama,
                ekonomik_aciklama,
                askeri_aciklama,
                kaynak
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            ulkeId,
            yil,
            donem,
            bolge,
            siyasiVarlik,
            baskent,
            yonetimBicimi,
            yonetici,
            siyasiAciklama,
            ekonomikAciklama,
            askeriAciklama,
            kaynak
        );


        // Eklenen kaydın numarasını frontend'e bildiriyoruz.
        res.status(201).json({

            mesaj: "Tarihsel kayıt başarıyla eklendi.",

            kayit_id: Number(sonuc.lastInsertRowid)

        });

    } catch (error) {

        console.error("Tarihsel kayıt ekleme hatası:", error);

        res.status(500).json({
            hata: "Tarihsel kayıt eklenirken bir sunucu hatası oluştu."
        });

    }

});
// Mevcut tarihsel kaydı güncelleme isteğini karşılıyoruz.
app.put("/api/tarihsel-veri/:id", function(req, res) {

    // URL üzerinden güncellenecek kaydın ID değerini alıyoruz.
    const id = Number(req.params.id);

    // Frontend'den gelen JSON verisini alıyoruz.
    const veri = req.body;

    // Kayıt numarasının geçerli olup olmadığını kontrol ediyoruz.
    if (!Number.isInteger(id) || id < 1) {

        return res.status(400).json({
            hata: "Geçerli bir kayıt numarası gönderilmelidir."
        });

    }

    // Gönderilen verinin geçerli bir nesne olup olmadığını kontrol ediyoruz.
    if (!veri || typeof veri !== "object" || Array.isArray(veri)) {

        return res.status(400).json({
            hata: "Geçerli bir JSON nesnesi gönderilmelidir."
        });

    }


    // Güncellenecek kaydın zorunlu alanlarını alıyoruz.
    const ulkeId = typeof veri.ulke_id === "string"
        ? veri.ulke_id.trim()
        : "";

    const yil = Number(veri.yil);
    const donem = veri.donem;

    const bolge = typeof veri.bolge === "string"
        ? veri.bolge.trim()
        : "";

    const siyasiVarlik = typeof veri.siyasi_varlik === "string"
        ? veri.siyasi_varlik.trim()
        : "";


    // Zorunlu alanları kontrol ediyoruz.
    if (
        !ulkeId ||
        !Number.isInteger(yil) ||
        yil < 1 ||
        (donem !== "BCE" && donem !== "CE") ||
        !bolge ||
        !siyasiVarlik
    ) {

        return res.status(400).json({
            hata: "Zorunlu tarihsel veri alanları eksik veya geçersiz."
        });

    }


    // İsteğe bağlı alanların veri türlerini kontrol ediyoruz.
    const opsiyonelAlanlar = [
        "baskent",
        "yonetim_bicimi",
        "yonetici",
        "siyasi_aciklama",
        "ekonomik_aciklama",
        "askeri_aciklama",
        "kaynak"
    ];

    for (const alan of opsiyonelAlanlar) {

        if (
            veri[alan] !== undefined &&
            veri[alan] !== null &&
            typeof veri[alan] !== "string"
        ) {

            return res.status(400).json({
                hata: alan + " alanı metin olarak gönderilmelidir."
            });

        }

    }


    // Boş bırakılan isteğe bağlı alanları null olarak kaydediyoruz.
    function metinVeyaNull(deger) {

        if (typeof deger !== "string" || !deger.trim()) {
            return null;
        }

        return deger.trim();

    }


    const baskent = metinVeyaNull(veri.baskent);
    const yonetimBicimi = metinVeyaNull(veri.yonetim_bicimi);
    const yonetici = metinVeyaNull(veri.yonetici);
    const siyasiAciklama = metinVeyaNull(veri.siyasi_aciklama);
    const ekonomikAciklama = metinVeyaNull(veri.ekonomik_aciklama);
    const askeriAciklama = metinVeyaNull(veri.askeri_aciklama);
    const kaynak = metinVeyaNull(veri.kaynak);


    // Kaynak adresi gönderilmişse URL biçimini kontrol ediyoruz.
    if (kaynak) {

        try {

            const kaynakURL = new URL(kaynak);

            if (
                kaynakURL.protocol !== "https:" &&
                kaynakURL.protocol !== "http:"
            ) {

                return res.status(400).json({
                    hata: "Kaynak adresi HTTP veya HTTPS olmalıdır."
                });

            }

        } catch (error) {

            return res.status(400).json({
                hata: "Geçerli bir kaynak adresi gönderilmelidir."
            });

        }

    }


    // İlişkili ülkenin veritabanında bulunup bulunmadığını kontrol ediyoruz.
    const ulkeKaydi = db.prepare(
        "SELECT id FROM ulkeler WHERE id = ?"
    ).get(ulkeId);

    if (!ulkeKaydi) {

        return res.status(404).json({
            hata: "Bu ülke veritabanında bulunamadı."
        });

    }


    // Güncellenecek tarihsel kaydın varlığını kontrol ediyoruz.
    const mevcutKayit = db.prepare(
        "SELECT id FROM tarihsel_veriler WHERE id = ?"
    ).get(id);

    if (!mevcutKayit) {

        return res.status(404).json({
            hata: "Güncellenecek tarihsel kayıt bulunamadı."
        });

    }


    // Güncelleme sonucunda başka bir kayıtla aynı bilgiler oluşacak mı kontrol ediyoruz.
    const tekrarKontrol = db.prepare(`
        SELECT id
        FROM tarihsel_veriler
        WHERE ulke_id = ?
        AND yil = ?
        AND donem = ?
        AND bolge = ?
        AND siyasi_varlik = ?
        AND id != ?
    `).get(
        ulkeId,
        yil,
        donem,
        bolge,
        siyasiVarlik,
        id
    );

    if (tekrarKontrol) {

        return res.status(409).json({
            hata: "Bu bilgilerle başka bir tarihsel kayıt zaten mevcut."
        });

    }


    // Mevcut kaydın bilgilerini yeni verilerle güncelliyoruz.
    try {

        db.prepare(`
            UPDATE tarihsel_veriler
            SET
                ulke_id = ?,
                yil = ?,
                donem = ?,
                bolge = ?,
                siyasi_varlik = ?,
                baskent = ?,
                yonetim_bicimi = ?,
                yonetici = ?,
                siyasi_aciklama = ?,
                ekonomik_aciklama = ?,
                askeri_aciklama = ?,
                kaynak = ?
            WHERE id = ?
        `).run(
            ulkeId,
            yil,
            donem,
            bolge,
            siyasiVarlik,
            baskent,
            yonetimBicimi,
            yonetici,
            siyasiAciklama,
            ekonomikAciklama,
            askeriAciklama,
            kaynak,
            id
        );


        // Güncellemenin başarılı olduğunu bildiriyoruz.
        res.status(200).json({

            mesaj: "Tarihsel kayıt başarıyla güncellendi.",

            kayit_id: id

        });

    } catch (error) {

        console.error("Tarihsel kayıt güncelleme hatası:", error);

        res.status(500).json({
            hata: "Tarihsel kayıt güncellenirken bir sunucu hatası oluştu."
        });

    }

});

// Tarihsel kayıt silme isteğini karşılıyoruz.
app.delete("/api/tarihsel-veri/:id", function(req, res) {

    // URL üzerinden silinecek kaydın ID değerini alıyoruz.
    const id = Number(req.params.id);

    // Kayıt numarasının geçerli olup olmadığını kontrol ediyoruz.
    if (!Number.isInteger(id) || id < 1) {

        return res.status(400).json({
            hata: "Geçerli bir kayıt numarası gönderilmelidir."
        });

    }

    // Belirtilen ID'ye sahip kaydı veritabanından siliyoruz.
    try {

        const sonuc = db.prepare(`
            DELETE FROM tarihsel_veriler
            WHERE id = ?
        `).run(id);

        // Silinecek kayıt bulunamadıysa 404 gönderiyoruz.
        if (sonuc.changes === 0) {

            return res.status(404).json({
                hata: "Silinecek tarihsel kayıt bulunamadı."
            });

        }

        // Silme işleminin başarılı olduğunu bildiriyoruz.
        res.status(200).json({

            mesaj: "Tarihsel kayıt başarıyla silindi.",

            kayit_id: id

        });

    } catch (error) {

        console.error("Tarihsel kayıt silme hatası:", error);

        res.status(500).json({
            hata: "Tarihsel kayıt silinirken bir sunucu hatası oluştu."
        });

    }

});

app.listen(PORT, function() {

    console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor.`);

});