
const urlParametreleri = new URLSearchParams(window.location.search);

const ulkeKodu = urlParametreleri.get("ulke");
const ulkeAdi = urlParametreleri.get("ad");
// Ana sayfadan gönderilen yıl ve dönem bilgilerini alıyoruz.
const urlYili = urlParametreleri.get("yil");
const urlDonemi = urlParametreleri.get("donem");

const ulkeBasligi = document.getElementById("ulke-adi");

if (ulkeKodu && ulkeAdi) {

    ulkeBasligi.textContent = ulkeAdi;

} else {

    ulkeBasligi.textContent = "Ülke bilgisi bulunamadı.";

}

// yeni
const ulkeBaskenti = document.getElementById("ulke-baskenti");

if (ulkeKodu) {

    fetch("http://localhost:3000/api/ulkeler")

        .then(function(response) {

            if (!response.ok) {
                throw new Error("Sunucudan geçerli bir cevap alınamadı.");
            }

            return response.json();

        })

        .then(function(ulkeler) {

            let secilenUlke = null;

            for (let i = 0; i < ulkeler.length; i++) {

                if (ulkeler[i].id === ulkeKodu) {

                    secilenUlke = ulkeler[i];
                    break;

                }

            }

            if (secilenUlke) {

                ulkeBasligi.textContent = secilenUlke.ad;

                if (ulkeBaskenti) {
                    ulkeBaskenti.textContent = ulkeBaskenti.textContent;
                    ulkeBaskenti.textContent = secilenUlke.baskent;
                }

            } else {

                console.warn("Seçilen ülke backend listesinde bulunamadı:", ulkeKodu);

            }

        })

        .catch(function(error) {

            console.error("Ülke bilgileri alınırken hata oluştu:", error);

        });

}

if (ulkeKodu) {

    fetch("http://localhost:3000/api/ulkeler")

        .then(function(response) {
            return response.json();
        })

        .then(function(ulkeler) {

            for (let i = 0; i < ulkeler.length; i++) {

                if (ulkeler[i].id === ulkeKodu) {

                    ulkeBasligi.textContent = ulkeler[i].ad;
                    ulkeBaskenti.textContent = ulkeler[i].baskent;

                }

            }

        });

}


/* Tarih seçim ekranı */
const ulkeTarihYili = document.getElementById("ulke-tarih-yili");
const ulkeTarihDonemi = document.getElementById("ulke-tarih-donemi");
const ulkeTarihUygula = document.getElementById("ulke-tarih-uygula");

const zamanKaydirici = document.getElementById("ulke-zaman-kaydirici");
const seciliTarihGoster = document.getElementById("ulke-secili-tarih");
const ulkeTarihSonucu = document.getElementById("ulke-tarih-sonucu");

const tarihIsaretleri = document.querySelectorAll(
    ".zaman-cizelgesi-yillar button"
);


if (
    ulkeTarihYili &&
    ulkeTarihDonemi &&
    ulkeTarihUygula &&
    zamanKaydirici &&
    seciliTarihGoster &&
    ulkeTarihSonucu
) {

    function tarihBilgisiniGuncelle(indeks) {

        let yil;
        let donem;

        if (indeks < 3400) {

            yil = 3400 - indeks;
            donem = "BCE";

        }

        else {

            yil = indeks - 3399;
            donem = "CE";

        }

        ulkeTarihYili.value = yil;
        ulkeTarihDonemi.value = donem;

        zamanKaydirici.value = indeks;

        let tarihMetni;

        if (donem === "BCE") {
            tarihMetni = "MÖ " + yil;
        } else {
            tarihMetni = "MS " + yil;
        }

        seciliTarihGoster.textContent = tarihMetni;

        ulkeTarihSonucu.textContent =
            "Seçilen tarih: " + tarihMetni +
            ". Tarihsel harita verileri henüz sisteme bağlanmadı.";

        for (let i = 0; i < tarihIsaretleri.length; i++) {

            const isaretIndeksi = Number(
                tarihIsaretleri[i].getAttribute("data-index")
            );

            tarihIsaretleri[i].classList.toggle(
                "aktif",
                isaretIndeksi === indeks
            );

        }

    }


    function tarihselVeriyiGetir() {

        const yil = Number(ulkeTarihYili.value);
        const donem = ulkeTarihDonemi.value;

        const sorguParametreleri = new URLSearchParams({
            ulke: ulkeKodu,
            yil: String(yil),
            donem: donem
        });

        fetch(
            "http://localhost:3000/api/tarihsel-veri?" +
            sorguParametreleri.toString()
        )

            .then(function(response) {

                if (!response.ok) {
                    throw new Error("Sunucu hatası: HTTP " + response.status);
                }

                return response.json();

            })

            .then(function(veri) {

                const tarihMetni = veri.donem === "BCE"
                    ? "MÖ " + veri.yil
                    : "MS " + veri.yil;


                function alanGuncelle(elementId, deger) {

                    const alan = document.getElementById(elementId);

                    if (alan) {

                        alan.textContent =
                            deger || "Bu tarih için veri eklenmedi.";

                    }

                }


                if (!Array.isArray(veri.kayitlar)) {
                    throw new Error("Backend cevabında tarihsel kayıt listesi bulunamadı.");
                }


                if (veri.kayitlar.length === 0) {

                    alanGuncelle("ulke-baskenti", null);
                    alanGuncelle("ulke-yonetim-bicimi", null);
                    alanGuncelle("ulke-devlet-baskani", null);
                    alanGuncelle("ulke-siyasi-tarih", null);
                    alanGuncelle("ulke-ekonomik-tarih", null);
                    alanGuncelle("ulke-askeri-tarih", null);

                    // Önceki tarihsel kayıttan kalan kaynak bağlantısını temizliyoruz.
                    const kaynakAlani = document.getElementById("ulke-kaynak");

                    if (kaynakAlani) {
                        kaynakAlani.textContent = "Bu tarih için kaynak bulunamadı.";
                    }

                    ulkeTarihSonucu.textContent =
                        veri.ulke + " / " + tarihMetni +
                        " için veritabanında henüz tarihsel kayıt bulunmuyor.";

                    return;

                }


                const kayit = veri.kayitlar[0];


                alanGuncelle("ulke-baskenti", kayit.baskent);

                alanGuncelle(
                    "ulke-yonetim-bicimi",
                    kayit.yonetim_bicimi
                );

                alanGuncelle(
                    "ulke-devlet-baskani",
                    kayit.yonetici
                );

                alanGuncelle(
                    "ulke-siyasi-tarih",
                    kayit.siyasi_aciklama
                );


                // Kaynak bağlantısının gösterileceği HTML alanını seçiyoruz.
                const kaynakAlani = document.getElementById("ulke-kaynak");

                // Önceki kaynağı temizliyoruz.
                if (kaynakAlani) {

                    kaynakAlani.replaceChildren();

                    // Veritabanında kaynak adresi bulunuyorsa bağlantı oluşturuyoruz.
                    if (kayit.kaynak) {

                        try {

                            const kaynakURL = new URL(kayit.kaynak);

                            // Yalnızca HTTPS adreslerine izin veriyoruz.
                            if (kaynakURL.protocol !== "https:") {
                                throw new Error("Güvenli olmayan kaynak adresi.");
                            }

                            // Yeni bir bağlantı elemanı oluşturuyoruz.
                            const kaynakLinki = document.createElement("a");

                            kaynakLinki.href = kaynakURL.href;
                            kaynakLinki.textContent = "Kaynağı Görüntüle";
                            kaynakLinki.target = "_blank";
                            kaynakLinki.rel = "noopener noreferrer";

                            // Bağlantıyı kaynak paneline ekliyoruz.
                            kaynakAlani.appendChild(kaynakLinki);

                        } catch (error) {

                            kaynakAlani.textContent =
                                "Kaynak bağlantısı geçerli değil.";

                            console.error("Kaynak bağlantısı hatası:", error);

                        }

                    } else {

                        kaynakAlani.textContent = "Bu kayıt için kaynak eklenmedi.";

                    }

                }


                alanGuncelle(
                    "ulke-ekonomik-tarih",
                    kayit.ekonomik_aciklama
                );

                alanGuncelle(
                    "ulke-askeri-tarih",
                    kayit.askeri_aciklama
                );


                ulkeTarihSonucu.textContent =
                    veri.ulke + " / " + tarihMetni +
                    ": " + kayit.siyasi_varlik +
                    " için tarihsel kayıt yüklendi.";

            })

            .catch(function(error) {

                console.error("Tarihsel veri alınırken hata oluştu:", error);

                ulkeTarihSonucu.textContent =
                    "Tarihsel veriler yüklenirken bir hata oluştu.";

            });

    }


    ulkeTarihUygula.addEventListener("click", function() {

        const yil = Number(ulkeTarihYili.value);
        const donem = ulkeTarihDonemi.value;

        let maksimumYil;

        if (donem === "BCE") {
            maksimumYil = 3400;
        } else {
            maksimumYil = 2026;
        }

        if (
            !Number.isInteger(yil) ||
            yil < 1 ||
            yil > maksimumYil
        ) {

            ulkeTarihSonucu.textContent =
                "Geçersiz tarih! MÖ için 1–3400, MS için 1–2026 arasında bir yıl girin.";

            return;

        }

        let indeks;

        if (donem === "BCE") {
            indeks = 3400 - yil;
        } else {
            indeks = 3399 + yil;
        }

        tarihBilgisiniGuncelle(indeks);
        tarihselVeriyiGetir();

    });


    zamanKaydirici.addEventListener("input", function() {

        const indeks = Number(zamanKaydirici.value);

        tarihBilgisiniGuncelle(indeks);

    });


    zamanKaydirici.addEventListener("change", function() {

        tarihselVeriyiGetir();

    });


    for (let i = 0; i < tarihIsaretleri.length; i++) {

        const tarihIsareti = tarihIsaretleri[i];

        tarihIsareti.addEventListener("click", function() {

            const indeks = Number(
                tarihIsareti.getAttribute("data-index")
            );

            tarihBilgisiniGuncelle(indeks);
            tarihselVeriyiGetir();

        });

    }


    // Ana sayfadan gönderilen tarih bilgilerini kontrol ediyoruz.
const gelenYil = Number(urlYili);
const gelenDonem = urlDonemi;

// Gönderilen tarihin geçerli olup olmadığını kontrol ediyoruz.
const gecerliTarih =
    Number.isInteger(gelenYil) &&
    gelenYil >= 1 &&
    (
        (gelenDonem === "BCE" && gelenYil <= 3400) ||
        (gelenDonem === "CE" && gelenYil <= 2026)
    );

// Geçerli tarih geldiyse onu kullanıyoruz.
if (gecerliTarih) {

    let indeks;

    if (gelenDonem === "BCE") {
        indeks = 3400 - gelenYil;
    } else {
        indeks = 3399 + gelenYil;
    }

    // Zaman çizelgesini gelen tarihe ayarlıyoruz.
    tarihBilgisiniGuncelle(indeks);

    // Seçilen tarihin tarihsel verilerini backend'den getiriyoruz.
    tarihselVeriyiGetir();

} else {

    // URL'den geçerli tarih gelmediyse MS 2026'yı başlangıç kabul ediyoruz.
    tarihBilgisiniGuncelle(5425);

}   

}
