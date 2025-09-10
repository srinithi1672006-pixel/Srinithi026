// Toggle Navbar for Mobile
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Contact Form Validation
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    formMessage.textContent = "✅ Thank you, " + name + "! Your message has been sent.";
    formMessage.style.color = "lightgreen";
    contactForm.reset();
  } else {
    formMessage.textContent = "❌ Please fill out all fields!";
    formMessage.style.color = "red";
  }
});