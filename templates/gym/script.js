const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const trialForm = document.querySelector("#trial-form");
const formStatus = document.querySelector("#form-status");

if (trialForm && formStatus) {
  trialForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!trialForm.reportValidity()) return;
    const nameInput = trialForm.querySelector('[name="name"]');
    const guestName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "there";
    formStatus.textContent = `Thanks, ${guestName}! Your sample intro session request has been recorded.`;
    trialForm.reset();
  });
}
