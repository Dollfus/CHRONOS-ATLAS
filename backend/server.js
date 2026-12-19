
const express = require("express");
const cors = require("cors");

const db = require("./database");

const app = express();

    const PORT = 3000;
    app.use(cors({
        origin: "http://127.0.0.1:5500"
    }));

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


app.listen(PORT, function() {

    console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor.`);

});