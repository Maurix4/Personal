// Telegram integration for the CONTACT form only
const BOT_TOKEN = "8387875832:AAHzHKkbS3UROxyvEEL1StbExNwMsROvmI8";
const CHAT_ID = "7778017947";

// Helper: build message text
function serializeForm(formEl, title) {
  const data = new FormData(formEl);
  let lines = [`${title}`, ""];
  for (const [k, v] of data.entries()) {
    lines.push(`${k}: ${v}`);
  }
  return lines.join("\n");
}

// Contact form -> send to Telegram
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!BOT_TOKEN || !CHAT_ID || BOT_TOKEN.includes("8387875832:AAHzHKkbS3UROxyvEEL1StbExNwMsROvmI8") || CHAT_ID.includes("7778017947")) {
      alert("Configura BOT_TOKEN y CHAT_ID en script.js antes de enviar.");
      return;
    }
    const text = serializeForm(contactForm, "📩 Nuevo Formulario");
    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text })
      });
      alert("Formulario enviado con éxito ✅");
      contactForm.reset();
    } catch (err) {
      console.error(err);
      alert("Error al enviar ❌");
    }
  });
}

// Login modal (DEMO only) -> does NOT send anything
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // Demo behavior: just show a message and close the modal
    alert("Este es un login de demostración. No se envían credenciales.");
    const modal = bootstrap.Modal.getInstance(document.getElementById("loginModal"));
    if (modal) modal.hide();
    loginForm.reset();
  });
}
