// Set Celestine's WhatsApp number once: country code + number, digits only (e.g. 2348012345678).
const WHATSAPP_NUMBER = "234XXXXXXXXXX";

document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(a.dataset.wa);
  a.rel = "noopener noreferrer";
  a.target = "_blank";
});
const yr = document.getElementById("yr");
if (yr) yr.textContent = new Date().getFullYear();
