document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.querySelector(".name").value.trim();
      const email = form.querySelector(".email").value.trim();
      const phone = form.querySelector(".phone").value.trim();
      const interested = form.querySelector(".interested_in").value.trim();
      const message = form.querySelector(".message").value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneDigits = phone.replace(/\D/g, "");

      if (!name || !email || !interested || !message) {
        alert("Please fill all required fields.");
        return;
      }

      if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      if (phone && phoneDigits.length < 10) {
        alert("Please enter a valid phone number.");
        return;
      }

      alert("Thank you! Your message has been received.");
      form.reset();
    });
  }

  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  if (localStorage.getItem("theme") === "dark-mode") {
    document.body.classList.add("dark-mode");
  }

  const updateButtonText = () => {
    const isDark = document.body.classList.contains("dark-mode");
    toggleBtn.textContent = isDark ? "Light mode" : "Dark mode";
    toggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  };

  updateButtonText();

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark-mode") ? "dark-mode" : ""
    );
    updateButtonText();
  });
});
