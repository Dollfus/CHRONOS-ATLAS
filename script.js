const tarihFormu = document.querySelector(".tarih-form");

const tarihKutusu = document.getElementById("tarih");

const donemSecimi = document.getElementById("donem");

const sonucAlani = document.getElementById("tarih-sonucu");

function donemAdiGetir(donemKodu) {

    if (donemKodu === "BCE") {
        return "Milattan Önce";
    }
    else {
        return "Milattan Sonra";
    }

}
// zaman çizelgesi
const anaZamanKaydirici = document.getElementById("ana-zaman-kaydirici");

const anaSeciliTarih = document.getElementById("ana-secili-tarih");

const anaTarihIsaretleri = document.querySelectorAll(
    ".zaman-cizelgesi-yillar button"
);


function anaTarihGuncelle(indeks) {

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

    tarihKutusu.value = yil;
    donemSecimi.value = donem;

    anaZamanKaydirici.value = indeks;

    let tarihMetni;

    if (donem === "BCE") {
        tarihMetni = "MÖ " + yil;
    } else {
        tarihMetni = "MS " + yil;
    }

    anaSeciliTarih.textContent = tarihMetni;

    for (let i = 0; i < anaTarihIsaretleri.length; i++) {

        const butonIndeksi = Number(
            anaTarihIsaretleri[i].getAttribute("data-index")
        );

        anaTarihIsaretleri[i].classList.toggle(
            "aktif",
            butonIndeksi === indeks
        );

    }

}


tarihFormu.addEventListener("submit", function(event) {

    event.preventDefault();

    const secilenYil = Number(tarihKutusu.value);

    const secilenDonem = donemSecimi.value;

    let maksimumYil;

    if (secilenDonem === "BCE") {
        maksimumYil = 3400;
    } else {
        maksimumYil = 2026;
    }

    if (
        !Number.isInteger(secilenYil) ||
        secilenYil < 1 ||
        secilenYil > maksimumYil
    ) {

        sonucAlani.textContent =
            "Geçersiz tarih! MÖ 1-3400, MS 1-2024 arasında bir yıl girin.";

        return;

    }

    let indeks;

    if (secilenDonem === "BCE") {
        indeks = 3400 - secilenYil;
    } else {
        indeks = 3399 + secilenYil;
    }

    anaTarihGuncelle(indeks);

    const yuzyil = Math.ceil(secilenYil / 100);

    const donemYazisi = donemAdiGetir(secilenDonem);

    const tarihMetni = secilenDonem === "BCE"
        ? "MÖ " + secilenYil
        : "MS " + secilenYil;

    sonucAlani.textContent =
        "Seçilen tarih: " + tarihMetni +
        " (" + yuzyil + ". yüzyıl)";

});


anaZamanKaydirici.addEventListener("input", function() {

    const indeks = Number(anaZamanKaydirici.value);

    anaTarihGuncelle(indeks);

});


for (let i = 0; i < anaTarihIsaretleri.length; i++) {

    const tarihButonu = anaTarihIsaretleri[i];

    tarihButonu.addEventListener("click", function() {

        const indeks = Number(
            tarihButonu.getAttribute("data-index")
        );

        anaTarihGuncelle(indeks);

        const secilenYil = Number(tarihKutusu.value);

        const secilenDonem = donemSecimi.value;

        const yuzyil = Math.ceil(secilenYil / 100);

        const tarihMetni = secilenDonem === "BCE"
            ? "MÖ " + secilenYil
            : "MS " + secilenYil;

        sonucAlani.textContent =
            "Seçilen tarih: " + tarihMetni +
            " (" + yuzyil + ". yüzyıl)";

    });

}


anaTarihGuncelle(5425); 
// Komple yenilendi 
function ulkeAdiGetir(ulkeKodu) {

    if (ulkeKodu === "ru") {
        return "Rusya";
    }
    else if (ulkeKodu === "tr") {
        return "Türkiye";
    }
    else if (ulkeKodu === "de") {
        return "Almanya";
    }
    else if (ulkeKodu === "fr") {
        return "Fransa";
    }
    else if (ulkeKodu === "us") {
        return "Amerika Birleşik Devletleri";
    }
    else if (ulkeKodu === "cn") {
        return "Çin";
    }
    else if (ulkeKodu === "gb") {
        return "Birleşik Krallık";
    }
    else if (ulkeKodu === "jp") {
        return "Japonya";
    }
    else if (ulkeKodu === "ca") {
        return "Kanada";
    }
    else if (ulkeKodu === "mx") {
        return "Meksika";
    }
    else if (ulkeKodu === "br") {
        return "Brezilya";
    }
    else if (ulkeKodu === "ar") {
        return "Arjantin";
    }
    else if (ulkeKodu === "in") {
        return "Hindistan";
    }
    else if (ulkeKodu === "au") {
        return "Avustralya";
    }
    else if (ulkeKodu === "es") {
        return "İspanya";
    }
    else if (ulkeKodu === "it") {
        return "İtalya";
    }
    else if (ulkeKodu === "pl") {
        return "Polonya";
    }
    else if (ulkeKodu === "ua") {
        return "Ukrayna";
    }
    else if (ulkeKodu === "se") {
        return "İsveç";
    }
    else if (ulkeKodu === "no") {
        return "Norveç";
    }
    else if (ulkeKodu === "gr") {
        return "Yunanistan";
    }
    else if (ulkeKodu === "eg") {
        return "Mısır";
    }
    else if (ulkeKodu === "sa") {
        return "Suudi Arabistan";
    }
    else if (ulkeKodu === "ir") {
        return "İran";
    }
    else if (ulkeKodu === "za") {
        return "Güney Afrika";
    }
    else if (ulkeKodu === "nl") {
        return "Hollanda";
    }
    else if (ulkeKodu === "be") {
        return "Belçika";
    }
    else if (ulkeKodu === "at") {
        return "Avusturya";
    }
    else if (ulkeKodu === "ch") {
        return "İsviçre";
    }
    else if (ulkeKodu === "pt") {
        return "Portekiz";
    }
    else if (ulkeKodu === "cz") {
        return "Çekya";
    }
    else if (ulkeKodu === "hu") {
        return "Macaristan";
    }
    else if (ulkeKodu === "ro") {
        return "Romanya";
    }
    else if (ulkeKodu === "id") {
        return "Endonezya";
    }
    else if (ulkeKodu === "kr") {
        return "Güney Kore";
    }
    else if (ulkeKodu === "kp") {
        return "Kuzey Kore";
    }
    else if (ulkeKodu === "ng") {
        return "Nijerya";
    }
    else if (ulkeKodu === "et") {
        return "Etiyopya";
    }
    else if (ulkeKodu === "ma") {
        return "Fas";
    }
        else if (ulkeKodu === "ae") {
    return "Birleşik Arap Emirlikleri";
    }
    else if (ulkeKodu === "af") {
        return "Afganistan";
    }
    else if (ulkeKodu === "al") {
        return "Arnavutluk";
    }
    else if (ulkeKodu === "am") {
        return "Ermenistan";
    }
    else if (ulkeKodu === "ao") {
        return "Angola";
    }
    else if (ulkeKodu === "az") {
        return "Azerbaycan";
    }
    else if (ulkeKodu === "ba") {
        return "Bosna-Hersek";
    }
    else if (ulkeKodu === "bd") {
        return "Bangladeş";
    }
    else if (ulkeKodu === "bf") {
        return "Burkina Faso";
    }
    else if (ulkeKodu === "bg") {
        return "Bulgaristan";
    }
    else if (ulkeKodu === "bi") {
        return "Burundi";
    }
    else if (ulkeKodu === "bj") {
        return "Benin";
    }
    else if (ulkeKodu === "bn") {
        return "Brunei";
    }
    else if (ulkeKodu === "bo") {
        return "Bolivya";
    }
    else if (ulkeKodu === "bs") {
        return "Bahamalar";
    }
    else if (ulkeKodu === "bt") {
        return "Bhutan";
    }
    else if (ulkeKodu === "bw") {
        return "Botsvana";
    }
    else if (ulkeKodu === "by") {
        return "Belarus";
    }
    else if (ulkeKodu === "bz") {
        return "Belize";
    }
    else if (ulkeKodu === "cd") {
        return "Demokratik Kongo Cumhuriyeti";
    }
    else if (ulkeKodu === "cf") {
        return "Orta Afrika Cumhuriyeti";
    }
    else if (ulkeKodu === "cg") {
        return "Kongo Cumhuriyeti";
    }
    else if (ulkeKodu === "ci") {
        return "Fildişi Sahili";
    }
    else if (ulkeKodu === "cl") {
        return "Şili";
    }   
    else if (ulkeKodu === "cm") {
        return "Kamerun";
    }
    else if (ulkeKodu === "co") {
        return "Kolombiya";
    }
    else if (ulkeKodu === "cr") {
        return "Kosta Rika";
    }
    else if (ulkeKodu === "cu") {
        return "Küba";
    }
    else if (ulkeKodu === "cv") {
    return "Cabo Verde";
    }
    else if (ulkeKodu === "cy") {
    return "Kıbrıs";
    }
    else if (ulkeKodu === "dj") {
    return "Cibuti";
}
else if (ulkeKodu === "dk") {
    return "Danimarka";
}
else if (ulkeKodu === "dm") {
    return "Dominika";
}
else if (ulkeKodu === "do") {
    return "Dominik Cumhuriyeti";
}
else if (ulkeKodu === "dz") {
    return "Cezayir";
}
else if (ulkeKodu === "ec") {
    return "Ekvador";
}
else if (ulkeKodu === "ee") {
    return "Estonya";
}
else if (ulkeKodu === "eh") {
    return "Batı Sahra";
}
else if (ulkeKodu === "er") {
    return "Eritre";
}
else if (ulkeKodu === "fi") {
    return "Finlandiya";
}
else if (ulkeKodu === "fj") {
    return "Fiji";
}
else if (ulkeKodu === "fk") {
    return "Falkland Adaları";
}
else if (ulkeKodu === "ga") {
    return "Gabon";
}
else if (ulkeKodu === "ge") {
    return "Gürcistan";
}
else if (ulkeKodu === "gh") {
    return "Gana";
}
else if (ulkeKodu === "gl") {
    return "Grönland";
}
else if (ulkeKodu === "gm") {
    return "Gambiya";
}
else if (ulkeKodu === "gn") {
    return "Gine";
}
else if (ulkeKodu === "gq") {
    return "Ekvator Ginesi";
}
else if (ulkeKodu === "gt") {
    return "Guatemala";
}
else if (ulkeKodu === "gw") {
    return "Gine-Bissau";
}
else if (ulkeKodu === "gy") {
    return "Guyana";
}
else if (ulkeKodu === "tz") {
    return "Tanzanya";
}
else if (ulkeKodu === "kz") {
    return "Kazakistan";
}
else if (ulkeKodu === "uz") {
    return "Özbekistan";
}
else if (ulkeKodu === "pg") {
    return "Papua Yeni Gine";
}
else if (ulkeKodu === "so") {
    return "Somali";
}
else if (ulkeKodu === "ke") {
    return "Kenya";
}
else if (ulkeKodu === "sd") {
    return "Sudan";
}
else if (ulkeKodu === "td") {
    return "Çad";
}
else if (ulkeKodu === "ht") {
    return "Haiti";
}
else if (ulkeKodu === "tf") {
    return "Fransız Güney ve Antarktika Toprakları";
}
else if (ulkeKodu === "tl") {
    return "Doğu Timor";
}
else if (ulkeKodu === "ls") {
    return "Lesotho";
}
else if (ulkeKodu === "uy") {
    return "Uruguay";
}
else if (ulkeKodu === "pe") {
    return "Peru";
}
else if (ulkeKodu === "pa") {
    return "Panama";
}
else if (ulkeKodu === "ni") {
    return "Nikaragua";
}
else if (ulkeKodu === "hn") {
    return "Honduras";
}
else if (ulkeKodu === "sv") {
    return "El Salvador";
}
else if (ulkeKodu === "ve") {
    return "Venezuela";
}
else if (ulkeKodu === "sr") {
    return "Surinam";
}
else if (ulkeKodu === "pr") {
    return "Porto Riko";
}
else if (ulkeKodu === "jm") {
    return "Jamaika";
}
else if (ulkeKodu === "zw") {
    return "Zimbabve";
}
else if (ulkeKodu === "na") {
    return "Namibya";
}
else if (ulkeKodu === "sn") {
    return "Senegal";
}
else if (ulkeKodu === "ml") {
    return "Mali";
}
else if (ulkeKodu === "mr") {
    return "Moritanya";
}
else if (ulkeKodu === "ne") {
    return "Nijer";
}
else if (ulkeKodu === "tg") {
    return "Togo";
}
else if (ulkeKodu === "lr") {
    return "Liberya";
}
else if (ulkeKodu === "sl") {
    return "Sierra Leone";
}
else if (ulkeKodu === "zm") {
    return "Zambiya";
}
else if (ulkeKodu === "mw") {
    return "Malavi";
}
else if (ulkeKodu === "mz") {
    return "Mozambik";
}
else if (ulkeKodu === "sz") {
    return "Esvatini";
}
else if (ulkeKodu === "il") {
    return "İsrail";
}
else if (ulkeKodu === "lb") {
    return "Lübnan";
}
else if (ulkeKodu === "mg") {
    return "Madagaskar";
}
else if (ulkeKodu === "ps") {
    return "Filistin";
}
else if (ulkeKodu === "tn") {
    return "Tunus";
}
else if (ulkeKodu === "jo") {
    return "Ürdün";
}
else if (ulkeKodu === "qa") {
    return "Katar";
}
else if (ulkeKodu === "kw") {
    return "Kuveyt";
}else if (ulkeKodu === "hr") {
    return "Hırvatistan";
}
else if (ulkeKodu === "ie") {
    return "İrlanda";
}
else if (ulkeKodu === "iq") {
    return "Irak";
}
else if (ulkeKodu === "is") {
    return "İzlanda";
}
else if (ulkeKodu === "kg") {
    return "Kırgızistan";
}
else if (ulkeKodu === "kh") {
    return "Kamboçya";
}
else if (ulkeKodu === "km") {
    return "Komorlar";
}
else if (ulkeKodu === "la") {
    return "Laos";
}
else if (ulkeKodu === "lc") {
    return "Saint Lucia";
}
else if (ulkeKodu === "lk") {
    return "Sri Lanka";
}
else if (ulkeKodu === "lt") {
    return "Litvanya";
}
else if (ulkeKodu === "lu") {
    return "Lüksemburg";
}
else if (ulkeKodu === "lv") {
    return "Letonya";
}
else if (ulkeKodu === "ly") {
    return "Libya";
}
else if (ulkeKodu === "md") {
    return "Moldova";
}
else if (ulkeKodu === "me") {
    return "Karadağ";
}
else if (ulkeKodu === "mk") {
    return "Kuzey Makedonya";
}
else if (ulkeKodu === "mm") {
    return "Myanmar";
}
else if (ulkeKodu === "mn") {
    return "Moğolistan";
}
else if (ulkeKodu === "mt") {
    return "Malta";
}
else if (ulkeKodu === "mu") {
    return "Mauritius";
}
else if (ulkeKodu === "mv") {
    return "Maldivler";
}
else if (ulkeKodu === "my") {
    return "Malezya";
}
else if (ulkeKodu === "nc") {
    return "Yeni Kaledonya";
}
else if (ulkeKodu === "np") {
    return "Nepal";
}
else if (ulkeKodu === "nz") {
    return "Yeni Zelanda";
}
else if (ulkeKodu === "om") {
    return "Umman";
}
else if (ulkeKodu === "ph") {
    return "Filipinler";
}
else if (ulkeKodu === "pk") {
    return "Pakistan";
}
else if (ulkeKodu === "py") {
    return "Paraguay";
}
else if (ulkeKodu === "rs") {
    return "Sırbistan";
}
else if (ulkeKodu === "rw") {
    return "Ruanda";
}
else if (ulkeKodu === "sb") {
    return "Solomon Adaları";
}
else if (ulkeKodu === "sc") {
    return "Seyşeller";
}
else if (ulkeKodu === "sg") {
    return "Singapur";
}
else if (ulkeKodu === "si") {
    return "Slovenya";
}
else if (ulkeKodu === "sk") {
    return "Slovakya";
}
else if (ulkeKodu === "ss") {
    return "Güney Sudan";
}
else if (ulkeKodu === "st") {
    return "São Tomé ve Príncipe";
}
else if (ulkeKodu === "sy") {
    return "Suriye";
}
else if (ulkeKodu === "th") {
    return "Tayland";
}
else if (ulkeKodu === "tj") {
    return "Tacikistan";
}
else if (ulkeKodu === "tm") {
    return "Türkmenistan";
}
else if (ulkeKodu === "tt") {
    return "Trinidad ve Tobago";
}
else if (ulkeKodu === "ug") {
    return "Uganda";
}
else if (ulkeKodu === "vc") {
    return "Saint Vincent ve Grenadinler";
}
else if (ulkeKodu === "vn") {
    return "Vietnam";
}
else if (ulkeKodu === "vu") {
    return "Vanuatu";
}
else if (ulkeKodu === "xk") {
    return "Kosova";
}
else if (ulkeKodu === "ye") {
    return "Yemen";
}
else if (ulkeKodu === "_ncyprus") {
    return "Kuzey Kıbrıs";
}
else if (ulkeKodu === "_somaliland") {
    return "Somaliland";
}
    else {
        return ulkeKodu;
    }

}

const harita = document.getElementById("dunya-haritasi");
window.addEventListener("load", function(){

const svgBelgesi = harita.contentDocument;

console.log("SVG dosyası:", harita.data);

console.log("SVG elementi:", svgBelgesi.documentElement.tagName);

console.log("SVG namespace:", svgBelgesi.documentElement.namespaceURI);

console.log("Normal path sayısı:", svgBelgesi.getElementsByTagName("path").length);

const yollar = svgBelgesi.getElementsByTagNameNS(
    "http://www.w3.org/2000/svg",
    "path"
);
/* ufak değişiklikler */
console.log("Namespace path sayısı:", yollar.length);
        console.log("Bulunan şekil sayısı:", yollar.length);
        const haritadakiKodlar = [];

        for (let i = 0; i < yollar.length; i++) {
        haritadakiKodlar.push(yollar[i].getAttribute("id"));
        }


    console.log("Ülke kodlarının tamamı:", haritadakiKodlar.join(", "));
    
    const ulkeBilgisi = document.getElementById("ulke-bilgisi");
    const seciliUlkeYazisi = document.getElementById("secili-ulke");
    const ulkeSayfasi = document.getElementById("ulke-sayfasi");

    let seciliYol = null;
    let seciliEskiRenk = "";
    let seciliEskiOncelik = "";

    for (let i = 0; i < yollar.length; i++) {

        const yol = yollar[i];

        const eskiRenk = yol.style.getPropertyValue("fill");
        const eskiOncelik = yol.style.getPropertyPriority("fill");

        yol.addEventListener("mouseenter", function(){
            yol.style.setProperty("fill", "#77C7B7", "important");
        });

        yol.addEventListener("mouseleave", function(){

            if (yol === seciliYol) {
                yol.style.setProperty("fill", "#77C7B7", "important");
            }

            else if (eskiRenk) {
                yol.style.setProperty("fill", eskiRenk, eskiOncelik);
            }

            else {
                yol.style.removeProperty("fill");
            }

        });

        yol.addEventListener("click", function(){
            
            

            if (seciliYol !== null) {

                if (seciliEskiRenk) {
                    seciliYol.style.setProperty("fill", seciliEskiRenk, seciliEskiOncelik);
                }

                else {
                    seciliYol.style.removeProperty("fill");
                }
            }

            seciliYol = yol;

            seciliEskiRenk = eskiRenk;
            seciliEskiOncelik = eskiOncelik;

            yol.style.setProperty("fill", "#77C7B7", "important");

            const bolgeID = yol.getAttribute("id");

            const ulkeadi = ulkeAdiGetir(bolgeID);

            
            seciliUlkeYazisi.textContent = "Seçilen Ülke: " + ulkeadi;
            
           // Ana sayfada seçilen yıl ve dönemi alıyoruz.
const secilenYil = Number(tarihKutusu.value);
const secilenDonem = donemSecimi.value;

// Ülke ve tarih bilgilerini URL parametrelerine dönüştürüyoruz.
const sayfaParametreleri = new URLSearchParams({
    ulke: bolgeID,
    ad: ulkeadi,
    yil: String(secilenYil),
    donem: secilenDonem
});

// Oluşturduğumuz adresi ülke sayfasına geçiş bağlantısına veriyoruz.
ulkeSayfasi.href =
    "ulke.html?" + sayfaParametreleri.toString();

            ulkeSayfasi.hidden = false;

        });

    }
const svgKok = svgBelgesi.documentElement;

const baslangicViewBox = svgKok.getAttribute("viewBox");

const viewBoxParcalari = baslangicViewBox.split(" ");

const orijinalX = Number(viewBoxParcalari[0]);
const orijinalY = Number(viewBoxParcalari[1]);
const orijinalGenislik = Number(viewBoxParcalari[2]);
const orijinalYukseklik = Number(viewBoxParcalari[3]);

let zoomSeviyesi = 1;
// Haritanın mevcut görüntüleme konumunu başlangıç değerlerine ayarlıyoruz.
let gorunumX = orijinalX;
let gorunumY = orijinalY;
let gorunumGenislik = orijinalGenislik;
let gorunumYukseklik = orijinalYukseklik;
/* haritayı sürükleme kısmı 1 */
let suruklemeAktif = false;
let suruklemeYapildi = false;

let fareBaslangicX = 0;
let fareBaslangicY = 0;

let baslangicGorunumX = 0;
let baslangicGorunumY = 0;

let baslangicMatrisi = null;

let suruklemeBaslangicX = 0;
let suruklemeBaslangicY = 0;

const yakinlastirButonu = document.getElementById("harita-yakinlastir");
const uzaklastirButonu = document.getElementById("harita-uzaklastir");
const sifirlaButonu = document.getElementById("harita-sifirla");

function viewBoxGuncelle() {
    svgKok.setAttribute(
        "viewBox",
        gorunumX + " " + gorunumY + " " +
        gorunumGenislik + " " + gorunumYukseklik
    );
}

function haritaZoomunuGuncelle() {

    const merkezX = gorunumX + gorunumGenislik / 2;
    const merkezY = gorunumY + gorunumYukseklik / 2;

    gorunumGenislik = orijinalGenislik / zoomSeviyesi;
    gorunumYukseklik = orijinalYukseklik / zoomSeviyesi;

    gorunumX = merkezX - gorunumGenislik / 2;
    gorunumY = merkezY - gorunumYukseklik / 2;

    viewBoxGuncelle();
}

yakinlastirButonu.addEventListener("click", function() {

    zoomSeviyesi = zoomSeviyesi * 1.2;

    if (zoomSeviyesi > 5) {
        zoomSeviyesi = 5;
    }

    haritaZoomunuGuncelle();

});

uzaklastirButonu.addEventListener("click", function() {

    zoomSeviyesi = zoomSeviyesi / 1.2;

    if (zoomSeviyesi < 1) {
        zoomSeviyesi = 1;
    }

    haritaZoomunuGuncelle();

});

sifirlaButonu.addEventListener("click", function() {

    zoomSeviyesi = 1;

    gorunumX = orijinalX;
    gorunumY = orijinalY;

    gorunumGenislik = orijinalGenislik;
    gorunumYukseklik = orijinalYukseklik;

    viewBoxGuncelle();

});
// haritayı sürükleme kısmı 2
svgKok.addEventListener("pointerdown", function(event) {

    if (event.button !== 0) {
        return;
    }

    suruklemeAktif = true;
    suruklemeYapildi = false;

    fareBaslangicX = event.clientX;
    fareBaslangicY = event.clientY;

    baslangicGorunumX = gorunumX;
    baslangicGorunumY = gorunumY;

    baslangicMatrisi = svgKok.getScreenCTM().inverse();

    const nokta = svgKok.createSVGPoint();

    nokta.x = event.clientX;
    nokta.y = event.clientY;

    const svgKoordinati = nokta.matrixTransform(baslangicMatrisi);

    suruklemeBaslangicX = svgKoordinati.x;
    suruklemeBaslangicY = svgKoordinati.y;

    event.target.setPointerCapture(event.pointerId);

    svgKok.style.cursor = "grabbing";

});
svgKok.addEventListener("pointermove", function(event) {

    if (!suruklemeAktif) {
        return;
    }

    const nokta = svgKok.createSVGPoint();

    nokta.x = event.clientX;
    nokta.y = event.clientY;

    const svgKoordinati = nokta.matrixTransform(baslangicMatrisi);

    const farkX = svgKoordinati.x - suruklemeBaslangicX;
    const farkY = svgKoordinati.y - suruklemeBaslangicY;

    if (
        Math.abs(event.clientX - fareBaslangicX) > 5 ||
        Math.abs(event.clientY - fareBaslangicY) > 5
    ) {
        suruklemeYapildi = true;
    }

    gorunumX = baslangicGorunumX - farkX;
    gorunumY = baslangicGorunumY - farkY;

    viewBoxGuncelle();

});


function suruklemeyiBitir() {

    suruklemeAktif = false;

    svgKok.style.cursor = "grab";

}

svgKok.addEventListener("pointerup", suruklemeyiBitir);
svgKok.addEventListener("pointercancel", suruklemeyiBitir);


svgKok.addEventListener("click", function(event) {

    if (suruklemeYapildi) {

        event.preventDefault();
        event.stopPropagation();

        suruklemeYapildi = false;

    }

}, true); 
const kitaGruplari = {

    avrupa: "ru no fr se by ua pl at hu md ro lt lv ee de bg gr al hr ch lu be nl pt es ie it dk gb is si fi sk cz ba mk rs me xk mt".split(" "),

    asya: "kz uz id tl il lb ps jo ae qa kw iq om kh th la mm vn kp kr mn in bd bt np pk af tj kg tm ir sy am lk cn tw az ge ph my bn jp ye sa _ncyprus cy sg mv tr".split(" "),

    afrika: "tz eh cd so ke sd td tf za ls zw bw na sn ml mr bj ne ng cm tg gh ci gn gw lr sl bf cf cg ga gq zm mw mz sz ao bi mg gm tn dz ma eg ly et dj er _somaliland ug rw ss sc st mu km cv".split(" "),

    "kuzey-amerika": "ca us ht do bs gl mx pa cr ni hn sv gt bz pr jm cu tt vc lc dm".split(" "),

    "guney-amerika": "ar cl fk uy br bo pe co ve gy sr ec py".split(" "),

    okyanusya: "fj pg vu nc sb nz au".split(" "),

    antarktika: []

};
const kitaFiltresi = document.getElementById("kita-filtresi");

kitaFiltresi.addEventListener("change", function() {

    const secilenKita = kitaFiltresi.value;

    const secilenUlkeKodlari = kitaGruplari[secilenKita];

if (
    seciliYol !== null &&
    secilenKita !== "hepsi" &&
    !secilenUlkeKodlari.includes(seciliYol.getAttribute("id"))
) {

    if (seciliEskiRenk) {
        seciliYol.style.setProperty("fill", seciliEskiRenk, seciliEskiOncelik);
    } else {
        seciliYol.style.removeProperty("fill");
    }

    seciliYol = null;
    seciliEskiRenk = "";
    seciliEskiOncelik = "";

    seciliUlkeYazisi.textContent = "Henüz bir ülke seçilmedi.";
    ulkeSayfasi.hidden = true;
}

    for (let i = 0; i < yollar.length; i++) {

        const ulkeKodu = yollar[i].getAttribute("id");

        
        if (
            secilenKita === "hepsi" ||
            secilenUlkeKodlari.includes(ulkeKodu)
        ) {

            yollar[i].style.display = "";

        } else {

            yollar[i].style.display = "none";

        }

    }

});
});