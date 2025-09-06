// ===== Background Auto Changing (Gradient) =====
const body = document.body;
const gradients = [
  "linear-gradient(135deg, #74ebd5, #ACB6E5)",  // Blue shades
  "linear-gradient(135deg, #f093fb, #f5576c)",  // Pink shades
  "linear-gradient(135deg, #43e97b, #38f9d7)",  // Green shades
  "linear-gradient(135deg, #fa709a, #fee140)"   // Pink-Yellow
];

let g = 0;
setInterval(() => {
  body.style.background = gradients[g];
  body.style.transition = "background 2s ease";
  g = (g + 1) % gradients.length;
}, 5000); // change every 5 sec


// ===== Set Global Font Style via JS =====
document.body.style.fontFamily = "Arial, Helvetica, sans-serif";
document.body.style.color = "#222";


// ===== Smooth Scroll for Navbar =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});


// ===== Active Navbar Highlight on Scroll =====
window.addEventListener("scroll", () => {
  let sections = document.querySelectorAll("section");
  let navLinks = document.querySelectorAll("nav ul li a");

  sections.forEach(section => {
    let top = window.scrollY;
    let offset = section.offsetTop - 100;
    let height = section.offsetHeight;
    let id = section.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        document.querySelector("nav ul li a[href*=" + id + "]").classList.add("active");
      });
    }
  });
});


// ===== Contact Form Validation =====
const form = document.querySelector("#contact form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      alert("⚠️ Please fill all fields before submitting.");
      return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      alert("⚠️ Please enter a valid email address.");
      return;
    }

    alert("✅ Thank you, " + name + "! Your message has been sent.");
    form.reset();
  });
}


// ===== Fade-in Animation on Scroll =====
const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
  threshold: 0.3
};

const appearOnScroll = new IntersectionObserver(function (entries, appearOnScroll) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("appear");
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});