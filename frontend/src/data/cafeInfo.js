// Café Leyla iletişim bilgileri — tüm sayfalar buradan okur.
// Bir bilgi değişince sadece bu dosyayı güncellemek yeterli.

export const cafeInfo = {
    name: "Café Leyla",
    address: "Bilecik / Merkez",
    phone: "+90 554 136 09 18",
    phoneLink: "tel:+905541360918",
    whatsappNumber: "905541360918",
    instagram: "https://www.instagram.com/leylacafe11/",
    instagramHandle: "@leylacafe11",
    mapsUrl: "https://maps.google.com/?q=Caf%C3%A9+Leyla+Bilecik",
    mapsEmbed:
        "https://maps.google.com/maps?q=Caf%C3%A9%20Leyla%20Bilecik&z=15&output=embed",
    days: "Pazartesi – Pazar",
    workingHours: "09:00 – 23:00",
};

export const whatsappLink = (message = "") =>
    `https://wa.me/${cafeInfo.whatsappNumber}` +
    (message ? `?text=${encodeURIComponent(message)}` : "");
