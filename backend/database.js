// Gerekli modülleri içe aktarıyoruz.
const path = require("node:path");
const { Database } = require("node:sqlite");

// Veritabanı dosyasının konumunu belirliyoruz.
const dbPath = path.join(__dirname, "chronos.db");
const db = new Database(dbPath);

// Tablolar arasındaki yabancı anahtar ilişkilerini etkinleştiriyoruz.
db.exec("PRAGMA foreign_keys = ON;");

// Ülkeler tablosunu oluşturuyoruz.
db.exec(`
    CREATE TABLE IF NOT EXISTS ulkeler (
        id TEXT PRIMARY KEY,
        ad TEXT NOT NULL,
        baskent TEXT NOT NULL
    )
`);

// Tek bir yıla ait tarihsel bilgileri saklayan mevcut tabloyu koruyoruz.
db.exec(`
    CREATE TABLE IF NOT EXISTS tarihsel_veriler (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ulke_id TEXT NOT NULL,
        yil INTEGER NOT NULL CHECK (yil >= 1),
        donem TEXT NOT NULL CHECK (donem IN ('BCE', 'CE')),
        bolge TEXT NOT NULL,
        siyasi_varlik TEXT NOT NULL,
        baskent TEXT,
        yonetim_bicimi TEXT,
        yonetici TEXT,
        siyasi_aciklama TEXT,
        ekonomik_aciklama TEXT,
        askeri_aciklama TEXT,
        kaynak TEXT,
        FOREIGN KEY (ulke_id) REFERENCES ulkeler(id),
        UNIQUE (ulke_id, yil, donem, bolge, siyasi_varlik)
    )
`);

// Tarihsel devletlerin varlık sürelerini saklayan yeni tabloyu oluşturuyoruz.
db.exec(`
    CREATE TABLE IF NOT EXISTS tarihsel_varliklar (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ulke_id TEXT,
        ad TEXT NOT NULL,
        bolge TEXT NOT NULL,

        baslangic_yili INTEGER NOT NULL CHECK (baslangic_yili >= 1),
        baslangic_donemi TEXT NOT NULL CHECK (baslangic_donemi IN ('BCE', 'CE')),
        baslangic_siralama INTEGER NOT NULL,

        bitis_yili INTEGER CHECK (bitis_yili >= 1),
        bitis_donemi TEXT CHECK (bitis_donemi IN ('BCE', 'CE')),
        bitis_siralama INTEGER,

        baskent TEXT,
        yonetim_bicimi TEXT,
        yonetici TEXT,
        siyasi_aciklama TEXT,
        ekonomik_aciklama TEXT,
        askeri_aciklama TEXT,
        kaynak TEXT,

        CHECK (
            (bitis_yili IS NULL AND bitis_donemi IS NULL AND bitis_siralama IS NULL)
            OR
            (bitis_yili IS NOT NULL AND bitis_donemi IS NOT NULL AND bitis_siralama IS NOT NULL)
        ),

        CHECK (
            bitis_siralama IS NULL
            OR bitis_siralama >= baslangic_siralama
        ),

        FOREIGN KEY (ulke_id) REFERENCES ulkeler(id),

        UNIQUE (ulke_id, ad, bolge, baslangic_yili, baslangic_donemi)
    )
`);
// Wikidata kimliği sütununu kontrol ediyoruz.
const tarihselVarlikKolonlari = db.prepare(
    "PRAGMA table_info(tarihsel_varliklar)"
).all();

// Sütun henüz yoksa tabloya ekliyoruz.
if (!tarihselVarlikKolonlari.some(kolon => kolon.name === "wikidata_id")) {
    db.exec(`
        ALTER TABLE tarihsel_varliklar
        ADD COLUMN wikidata_id TEXT
    `);
}

// Her Wikidata kaydının yalnızca bir kez eklenmesini sağlıyoruz.
db.exec(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_tarihsel_varliklar_wikidata
    ON tarihsel_varliklar (wikidata_id)
    WHERE wikidata_id IS NOT NULL
`);

// Tarihsel varlıkları tarihe göre daha hızlı sorgulamak için indeks oluşturuyoruz.
db.exec(`
    CREATE INDEX IF NOT EXISTS idx_tarihsel_varliklar_tarih
    ON tarihsel_varliklar (baslangic_siralama, bitis_siralama)
`);

// Ülkeye göre yapılacak sorguları hızlandırmak için indeks oluşturuyoruz.
db.exec(`
    CREATE INDEX IF NOT EXISTS idx_tarihsel_varliklar_ulke
    ON tarihsel_varliklar (ulke_id)
`);

// Başlangıç ülkelerini veritabanına ekliyoruz.
// OR IGNORE sayesinde aynı ülkeler tekrar eklenmez.
const ulkeEkle = db.prepare(`
    INSERT OR IGNORE INTO ulkeler (id, ad, baskent)
    VALUES (?, ?, ?)
`);

ulkeEkle.run("tr", "Türkiye", "Ankara");
ulkeEkle.run("de", "Almanya", "Berlin");

// Mevcut örnek tarihsel veri ekleme sorgusunu koruyoruz.
const tarihselVeriEkle = db.prepare(`
    INSERT OR IGNORE INTO tarihsel_veriler (
        ulke_id,
        yil,
        donem,
        bolge,
        siyasi_varlik,
        baskent,
        yonetim_bicimi,
        yonetici,
        siyasi_aciklama,
        kaynak
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

// Türkiye için 1453 yılına ait örnek kaydı ekliyoruz.
tarihselVeriEkle.run(
    "tr",
    1453,
    "CE",
    "İstanbul ve çevresi",
    "Osmanlı İmparatorluğu",
    "Edirne - Konstantiniyye (1453 geçiş dönemi)",
    "Monarşi (saltanat)",
    "II. Mehmed",
    "29 Mayıs 1453'te Konstantinopolis Osmanlıların eline geçti. II. Mehmed şehri yeni başkent ilan etti.",
    "https://openstax.org/books/world-history-volume-1/pages/17-1-the-ottomans-and-the-mongols"
);

// Veritabanı bağlantısını diğer dosyalarda kullanabilmek için dışa aktarıyoruz.
module.exports = db;