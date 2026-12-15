document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("is-flipped"));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.classList.toggle("is-flipped");
      }
    });
  });

  const tgBtn = document.getElementById("tgRedirectBtn");
  const consentBox = document.getElementById("copyrightConsent");
  const feedback = document.getElementById("feedbackText");

  if (tgBtn && consentBox && feedback) {
    tgBtn.addEventListener("click", (e) => {
      if (!consentBox.checked) {
        e.preventDefault();
        feedback.textContent = "Please confirm the no-copyright checkbox before submitting.";
        feedback.style.color = "#DC2626";
        const wrap = consentBox.closest(".checkbox-wrap");
        if (wrap) {
          wrap.classList.remove("shake");
          void wrap.offsetWidth;
          wrap.classList.add("shake");
        }
      } else {
        feedback.textContent = "Opening Telegram submission link...";
        feedback.style.color = "#0F8B72";
      }
    });
    consentBox.addEventListener("change", () => {
      if (consentBox.checked) feedback.textContent = "";
    });
  }
});
