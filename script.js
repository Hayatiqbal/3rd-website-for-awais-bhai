const navToggle = document.querySelector(".mobile-toggle");
const navLinks = document.querySelector(".nav-links");
const year = document.querySelector("#year");
const contactForm = document.querySelector("#contactForm");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = data.get("name") || "";
    const email = data.get("email") || "";
    const website = data.get("website") || "";
    const message = data.get("message") || "";
    const subject = encodeURIComponent(`Email marketing inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nWebsite: ${website}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
  });
}
