// Mobile menu toggle
function toggleNav() {
  const nav = document.getElementById("mainNav");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

// Update footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form handling
function handleForm(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();
  const formMsg = document.getElementById("formMsg");

  const entry = { name, phone, message, date: new Date().toISOString() };

  let list = JSON.parse(localStorage.getItem("effic_requests") || "[]");
  list.push(entry);
  localStorage.setItem("effic_requests", JSON.stringify(list));

  formMsg.textContent = "Votre message a été enregistré. Nous vous contacterons bientôt.";
  e.target.reset();
}

// Reveal animation using IntersectionObserver
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".service").forEach((el) => observer.observe(el));
// Animation reveal for testimonials and other elements
const revealElements = document.querySelectorAll(".card-anim, .reveal-on-scroll");

const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    })
  },
  { threshold: 0.2 }
);

revealElements.forEach(el => scrollObserver.observe(el));
