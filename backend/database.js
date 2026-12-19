const path = require("node:path");

const { Database } = require("node:sqlite");

const dbPath = path.join(__dirname, "chronos.db");

const db = new Database(dbPath);
db.exec("PRAGMA foreign_keys = ON;");

db.exec(`
    CREATE TABLE IF NOT EXISTS ulkeler (
        id TEXT PRIMARY KEY,
        ad TEXT NOT NULL,
        baskent TEXT NOT NULL
    )
`);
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

const ulkeEkle = db.prepare(`
    INSERT OR IGNORE INTO ulkeler (id, ad, baskent)
    VALUES (?, ?, ?)
`);

ulkeEkle.run("tr", "Türkiye", "Ankara");
ulkeEkle.run("de", "Almanya", "Berlin");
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
module.exports = db;