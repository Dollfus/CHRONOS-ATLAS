
    const express = require("express");
    const cors = require("cors");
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
        const ulkeler = [
            {
                id: "tr",
                ad: "Türkiye",
                baskent: "Ankara"
            },
            {
                id: "de",
                ad: "Almanya",
                baskent: "Berlin"
            }
        ];

        res.json(ulkeler);
    });

    app.get("/api/tarihsel-veri", function(req, res) {
        const ulke = req.query.ulke;
        const yil = Number(req.query.yil);

        res.json({
            ulke: ulke,
            yil: yil
        });
    });

    app.listen(PORT, function() {
        console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor.`);
    });
