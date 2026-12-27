// Veritabanı bağlantısını içe aktarıyoruz.
const db = require("./database");

// Wikidata'nın SPARQL sorgu adresini belirliyoruz.
const WIKIDATA_URL = "https://query-next.wikidata.org/sparql";

// Tarihsel ve günümüz devletlerini sorguluyoruz.
const SPARQL_SORGU = `
    SELECT
        ?state
        ?stateLabel
        (SAMPLE(?startDate) AS ?start)
        (SAMPLE(?endDate) AS ?end)
        (SAMPLE(?capitalLabel) AS ?capitalName)

    WHERE {
        VALUES ?countryClass {
            wd:Q3024240
            wd:Q6256
            wd:Q3624078
        }

        ?state wdt:P31 ?countryClass.
        ?state wdt:P571 ?startDate.

        OPTIONAL {
            ?state wdt:P576 ?endDate.
        }

        OPTIONAL {
            ?state wdt:P36 ?capital.
        }

        SERVICE wikibase:label {
            bd:serviceParam wikibase:language "tr,en".
        }
    }

    GROUP BY ?state ?stateLabel
    ORDER BY ?state
    LIMIT 250
`;

// Wikidata tarihini bizim veritabanı tarih biçimimize dönüştürüyoruz.
function wikidataTarihiniCoz(tarihDegeri) {

    if (!tarihDegeri) {
        return null;
    }

    // Tarihin başındaki yıl numarasını yakalıyoruz.
    const eslesme = tarihDegeri.match(/^([+-]?\d+)-/);

    if (!eslesme) {
        return null;
    }

    // Wikidata RDF tarihleri astronomik yıl numaralandırması kullanır.
    const kaynakYili = Number(eslesme[1]);

    if (!Number.isSafeInteger(kaynakYili)) {
        return null;
    }

    // Astronomik yıl 0, tarihsel gösterimde MÖ 1'e karşılık gelir.
    const donem = kaynakYili <= 0 ? "BCE" : "CE";

    const yil = kaynakYili <= 0
        ? 1 - kaynakYili
        : kaynakYili;

    return {
        yil: yil,
        donem: donem,
        siralama: donem === "BCE" ? -yil : yil
    };
}

// Tarihi ekranda okunabilir biçimde gösteriyoruz.
function tarihYazdir(tarih) {

    if (!tarih) {
        return "Belirtilmemiş";
    }

    const donem = tarih.donem === "BCE" ? "MÖ" : "MS";

    return `${donem} ${tarih.yil}`;
}

// Wikidata'dan verileri alıyoruz.
async function wikidataVerisiniGetir() {

    const parametreler = new URLSearchParams({
        query: SPARQL_SORGU
    });

    const cevap = await fetch(
        `${WIKIDATA_URL}?${parametreler.toString()}`,
        {
            headers: {
                "Accept": "application/sparql-results+json",
                "User-Agent": "ChronosAtlas/1.0"
            },
            signal: AbortSignal.timeout(60000)
        }
    );

    // İstek başarısızsa hata oluşturuyoruz.
    if (!cevap.ok) {
        throw new Error(`Wikidata HTTP hatası: ${cevap.status}`);
    }

    const veri = await cevap.json();

    return veri.results.bindings;
}

// Aynı Wikidata kaydı varsa kontrol ediyoruz.
const varlikAra = db.prepare(`
    SELECT id
    FROM tarihsel_varliklar
    WHERE wikidata_id = ?
`);

// Yeni tarihsel varlık eklemek için sorgu hazırlıyoruz.
const varlikEkle = db.prepare(`
    INSERT INTO tarihsel_varliklar (
        wikidata_id,
        ulke_id,
        ad,
        bolge,
        baslangic_yili,
        baslangic_donemi,
        baslangic_siralama,
        bitis_yili,
        bitis_donemi,
        bitis_siralama,
        baskent,
        kaynak
    )
    VALUES (?, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

// Daha önce eklenmiş bir kaydı güncelliyoruz.
const varlikGuncelle = db.prepare(`
    UPDATE tarihsel_varliklar
    SET
        ad = ?,
        bolge = ?,
        baslangic_yili = ?,
        baslangic_donemi = ?,
        baslangic_siralama = ?,
        bitis_yili = COALESCE(?, bitis_yili),
        bitis_donemi = COALESCE(?, bitis_donemi),
        bitis_siralama = COALESCE(?, bitis_siralama),
        baskent = COALESCE(?, baskent),
        kaynak = ?
    WHERE wikidata_id = ?
`);

// Kayıtları veritabanına güvenli bir işlem içinde aktarıyoruz.
function kayitlariIsle(kayitlar) {

    let yeniKayit = 0;
    let guncellenenKayit = 0;

    // Veritabanı işlemini başlatıyoruz.
    db.exec("BEGIN IMMEDIATE");

    try {

        for (const kayit of kayitlar) {

            // Wikidata kaydının adresini alıyoruz.
            const stateAdresi = kayit.state?.value;

            // Wikidata kimliğini (Q numarasını) buluyoruz.
            const qidEslesmesi = stateAdresi?.match(/Q\d+$/);

            if (!qidEslesmesi) {
                continue;
            }

            const wikidataId = qidEslesmesi[0];

            const ad = kayit.stateLabel?.value || wikidataId;

            const baskent = kayit.capitalName?.value || null;

            const baslangic = wikidataTarihiniCoz(
                kayit.start?.value
            );

            const bitis = wikidataTarihiniCoz(
                kayit.end?.value
            );

            // Başlangıç tarihi olmayan kayıtları aktarmıyoruz.
            if (!baslangic) {
                continue;
            }

            // Bitiş tarihi başlangıçtan önce olamaz.
            if (bitis && bitis.siralama < baslangic.siralama) {
                continue;
            }

            const kaynak = `https://www.wikidata.org/wiki/${wikidataId}`;

            // Kayıt daha önce eklenmiş mi kontrol ediyoruz.
            const mevcutKayit = varlikAra.get(wikidataId);

            const alanlar = [
                ad,
                "Belirtilmemiş",
                baslangic.yil,
                baslangic.donem,
                baslangic.siralama,
                bitis?.yil ?? null,
                bitis?.donem ?? null,
                bitis?.siralama ?? null,
                baskent,
                kaynak
            ];

            if (mevcutKayit) {

                // Mevcut kaydı güncelliyoruz.
                varlikGuncelle.run(
                    ...alanlar,
                    wikidataId
                );

                guncellenenKayit++;

            } else {

                // Yeni kayıt oluşturuyoruz.
                varlikEkle.run(
                    wikidataId,
                    ...alanlar
                );

                yeniKayit++;
            }
        }

        // Bütün işlemler başarılıysa kaydediyoruz.
        db.exec("COMMIT");

        return {
            yeniKayit,
            guncellenenKayit
        };

    } catch (error) {

        // Herhangi bir hata varsa işlemleri geri alıyoruz.
        db.exec("ROLLBACK");

        throw error;
    }
}

// Aktarım sürecini başlatıyoruz.
async function aktarimiBaslat() {

    console.log("Wikidata bağlantısı kuruluyor...\n");

    const gelenKayitlar = await wikidataVerisiniGetir();

    console.log(`Gelen kayıt sayısı: ${gelenKayitlar.length}`);

    const aktarilabilirKayitlar = gelenKayitlar
        .map(kayit => {

            const baslangic = wikidataTarihiniCoz(
                kayit.start?.value
            );

            const bitis = wikidataTarihiniCoz(
                kayit.end?.value
            );

            return {
                id: kayit.state?.value?.split("/").pop(),
                ad: kayit.stateLabel?.value || "İsimsiz kayıt",
                baslangic: baslangic,
                bitis: bitis,
                baskent: kayit.capitalName?.value || "Belirtilmemiş"
            };
        })
        .filter(kayit => kayit.baslangic !== null);

    console.log(`İşlenebilir kayıt sayısı: ${aktarilabilirKayitlar.length}`);

    // İlk 15 kaydı ekrana yazdırıyoruz.
    console.log("\nİlk 15 kaydın ön izlemesi:");

    console.table(
        aktarilabilirKayitlar.slice(0, 15).map(kayit => ({
            Kimlik: kayit.id,
            Devlet: kayit.ad,
            Başlangıç: tarihYazdir(kayit.baslangic),
            Bitiş: tarihYazdir(kayit.bitis),
            Başkent: kayit.baskent
        }))
    );

    // --aktar parametresi yoksa veritabanına kayıt yapmıyoruz.
    if (!process.argv.includes("--aktar")) {

        console.log("\nÖn izleme tamamlandı.");
        console.log("Kaydetmek için node veri-aktar.js --aktar komutunu kullan.");

        return;
    }

    // Verileri veritabanına aktarıyoruz.
    const sonuc = kayitlariIsle(gelenKayitlar);

    console.log("\nVeri aktarımı tamamlandı!");
    console.log(`Yeni kayıt: ${sonuc.yeniKayit}`);
    console.log(`Güncellenen kayıt: ${sonuc.guncellenenKayit}`);
}

// Hataları yakalıyoruz.
aktarimiBaslat().catch(error => {
    console.error("\nAktarım hatası:", error.message);
    process.exitCode = 1;
});