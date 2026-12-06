const urlParametreleri = new URLSearchParams(window.location.search);

const ulkeKodu = urlParametreleri.get("ulke");
const ulkeAdi = urlParametreleri.get("ad");

const ulkeBasligi = document.getElementById("ulke-adi");

if (ulkeKodu && ulkeAdi) {

    ulkeBasligi.textContent = ulkeAdi;

} else {

    ulkeBasligi.textContent = "Ülke bilgisi bulunamadı.";

}