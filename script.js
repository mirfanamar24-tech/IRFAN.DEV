
const professions = [
    "Web Developer Beginner",
    "Frontend Developer",
    "Creative Coder"
];

const professionElement = document.querySelector(".hero h2");

let professionIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
    const currentText = professions[professionIndex];

    if (!deleting) {
        characterIndex++;
    } else {
        characterIndex--;
    }

    professionElement.textContent =
        currentText.substring(0, characterIndex);

    let speed = deleting ? 60 : 100;

    if (characterIndex === currentText.length) {
        deleting = true;
        speed = 2000;
    }

    if (characterIndex === 0 && deleting) {
        deleting = false;
        professionIndex =
            (professionIndex + 1) % professions.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}


// Animasi section
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    observer.observe(section);
});


// Tahun otomatis
const footer = document.querySelector("footer p");

footer.innerHTML =
    `© ${new Date().getFullYear()} IRFAN.DEV. All Rights Reserved.`;

console.log("Welcome to IRFAN.DEV!");

// ===============================
// 5. CONTACT FORM
// ===============================

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("form-status");

    if (!name || !email || !message) {
        status.textContent = "Mohon lengkapi semua kolom!";
        return;
    }

    status.textContent =
        "Formulir berhasil diperiksa! Fitur pengiriman email akan diaktifkan setelah integrasi layanan.";

    contactForm.reset();

});

// ===============================
// 6. MOBILE NAVIGATION
// ===============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// Tutup menu setelah memilih navigasi
navLinks.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});
