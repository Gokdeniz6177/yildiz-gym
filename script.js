// 1. İletişim formu gönderildiğinde kullanıcıya bilgi ver
const iletisimFormu = document.querySelector("form");

if (iletisimFormu) {
    iletisimFormu.addEventListener("submit", function () {
        alert("Mesajınız başarıyla alındı! Teşekkür sayfasına yönlendiriliyorsunuz.");
    });
}

// 2. Footer (alt bilgi) kısmındaki yılı otomatik güncelle
const yilAlani = document.getElementById("yil");
if (yilAlani) {
    yilAlani.textContent = new Date().getFullYear();
}