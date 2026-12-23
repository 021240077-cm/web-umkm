document.addEventListener("DOMContentLoaded", () => {
  // 1. Toggle menu hamburger
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");

  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Filter menu
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuItems = document.querySelectorAll(".menu-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

      menuItems.forEach((item) => {
        const match = selected === "all" || item.dataset.category === selected;
        item.hidden = !match;
      });
    });
  });

  // 3. Validasi form kontak sederhana
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (form && feedback) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailValid || !message) {
        feedback.textContent = "Mohon isi nama, email yang valid, dan pesan terlebih dahulu.";
        feedback.style.color = "#9b1c1c";
        return;
      }

      feedback.textContent = `Terima kasih, ${name}! Pesan kamu sudah tercatat untuk ditindaklanjuti.`;
      feedback.style.color = "#1f6f43";
      form.reset();
    });
  }

  // 4. Tahun footer otomatis
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});