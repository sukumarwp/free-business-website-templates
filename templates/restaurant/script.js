document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector("#primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive menu category filtering
  const tabButtons = document.querySelectorAll(".tab-btn");
  const menuCards = document.querySelectorAll(".menu-card");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      tabButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-selected", "true");

      menuCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Set minimum date to today and validate table reservation form
  const dateInput = document.querySelector("#booking-date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }

  const bookingForm = document.querySelector("#booking-form");
  const formStatus = document.querySelector("#form-status");

  if (bookingForm && formStatus) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = bookingForm.elements.name.value.trim();
      const email = bookingForm.elements.email.value.trim();
      const date = bookingForm.elements.date.value.trim();
      const guests = bookingForm.elements.guests.value;

      if (!name || !email || !date) {
        formStatus.textContent = "Please enter your name, email address, and preferred date.";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address (for example, name@example.com).";
        return;
      }

      formStatus.textContent = `Thank you, ${name}! Your demo table request for ${guests} guests on ${date} has been received.`;
      bookingForm.reset();
    });
  }
});