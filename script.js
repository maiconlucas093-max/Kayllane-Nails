// Personalize os contatos antes de publicar.
const WHATSAPP_NUMBER = ""; // Exemplo: 5531999999999 (somente números)
const INSTAGRAM_URL = "";   // Exemplo: https://instagram.com/seuperfil

const form = document.getElementById("bookingForm");
const statusText = document.getElementById("formStatus");
const dateField = document.getElementById("date");
const today = new Date();
dateField.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".navigation");
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

if (WHATSAPP_NUMBER) {
  const wa = document.getElementById("whatsappFooter");
  wa.textContent = "Conversar pelo WhatsApp";
  wa.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  wa.target = "_blank";
  wa.rel = "noopener";
}
if (INSTAGRAM_URL) {
  const ig = document.getElementById("instagramFooter");
  ig.href = INSTAGRAM_URL;
  ig.target = "_blank";
  ig.rel = "noopener";
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const [year, month, day] = data.date.split("-");
  const message = [
    "Olá! Gostaria de solicitar um agendamento na Kayllane Nails.",
    `Nome: ${data.name}`,
    `WhatsApp: ${data.phone}`,
    `Data desejada: ${day}/${month}/${year}`,
    `Serviço: ${data.service}`,
    `Período: ${data.period}`,
    data.notes ? `Observações: ${data.notes}` : ""
  ].filter(Boolean).join("\n");

  if (!WHATSAPP_NUMBER) {
    statusText.textContent = "O formulário está pronto. Para enviar pelo WhatsApp, configure WHATSAPP_NUMBER no início do arquivo script.js.";
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  statusText.textContent = "Mensagem preparada! Envie pelo WhatsApp para concluir sua solicitação.";
});