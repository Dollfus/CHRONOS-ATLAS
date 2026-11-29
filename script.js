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

tarihFormu.addEventListener("submit", function(event) {

    event.preventDefault();

    const secilenYil = Number(tarihKutusu.value);

    const yuzyil = Math.ceil(secilenYil / 100);

    const secilenDonem = donemSecimi.value;

    const donemYazisi = donemAdiGetir(secilenDonem);

    sonucAlani.textContent =
        "Seçilen tarih: " + secilenYil + " " + donemYazisi +
        " (" + yuzyil + ". yüzyıl)";
});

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

console.log("Namespace path sayısı:", yollar.length);
        console.log("Bulunan şekil sayısı:", yollar.length);

    const ulkeBilgisi = document.getElementById("ulke-bilgisi");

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

            ulkeBilgisi.textContent = "Seçilen Ülke: " + ulkeadi;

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

const yakinlastirButonu = document.getElementById("harita-yakinlastir");
const uzaklastirButonu = document.getElementById("harita-uzaklastir");
const sifirlaButonu = document.getElementById("harita-sifirla");

function haritaZoomunuGuncelle() {

    const yeniGenislik = orijinalGenislik / zoomSeviyesi;

    const yeniYukseklik = orijinalYukseklik / zoomSeviyesi;

    const yeniX = orijinalX + (orijinalGenislik - yeniGenislik) / 2;
    const yeniY = orijinalY + (orijinalYukseklik - yeniYukseklik) / 2;

    svgKok.setAttribute(
        "viewBox",
        yeniX + " " + yeniY + " " + yeniGenislik + " " + yeniYukseklik
    );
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

    haritaZoomunuGuncelle();

});
});