// ========================================
// ELEMENTS
// ========================================

const root = document.documentElement;

const themeToggle = document.getElementById("themeToggle");

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const scrollTop = document.getElementById("scrollTop");

const progressBar = document.getElementById("progressBar");

const typedText = document.getElementById("typedText");

const year = document.getElementById("year");

// ========================================
// TYPING ANIMATION
// ========================================

const roles = [

    "Front-End Web Developer",

    

    "Java Programmer"

];

let roleIndex = 0;

let charIndex = 0;

let deleting = false;

function typingEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typedText.textContent = currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            deleting = true;

            setTimeout(typingEffect, 1500);

            return;

        }

    }

    else {

        typedText.textContent = currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {

                roleIndex = 0;

            }

        }

    }

    setTimeout(typingEffect, deleting ? 60 : 90);

}

typingEffect();

// ========================================
// THEME SWITCHER
// ========================================

const themes = [

    "light",

    "dark",

    "midnight"

];

function setTheme(theme) {

    root.setAttribute("data-theme", theme);

    localStorage.setItem("theme", theme);

    if (theme === "light") {

        themeToggle.textContent = "🌙";

    }

    else if (theme === "dark") {

        themeToggle.textContent = "☀️";

    }

    else {

        themeToggle.textContent = "✨";

    }

}

const savedTheme = localStorage.getItem("theme") || "light";

setTheme(savedTheme);

themeToggle.addEventListener("click", () => {

    const currentTheme = root.getAttribute("data-theme");

    let index = themes.indexOf(currentTheme);

    index++;

    if (index >= themes.length) {

        index = 0;

    }

    setTheme(themes[index]);

});

// ========================================
// MOBILE MENU
// ========================================

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// ========================================
// ACTIVE NAVIGATION
// ========================================

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ========================================
// SCROLL PROGRESS BAR
// ========================================

window.addEventListener("scroll", () => {

    const scrollTopValue = document.documentElement.scrollTop;

    const scrollHeight =

        document.documentElement.scrollHeight -

        document.documentElement.clientHeight;

    const progress =

        (scrollTopValue / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});

// ========================================
// SCROLL TO TOP
// ========================================

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollTop.style.display = "block";

    }

    else {

        scrollTop.style.display = "none";

    }

});

scrollTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ========================================
// FOOTER YEAR
// ========================================

if (year) {

    year.textContent = new Date().getFullYear();

}
// ========================================
// REVEAL ANIMATION
// ========================================

const revealElements = document.querySelectorAll(
    ".card, .skill-card, .timeline-box, .project-card, .certificate-card, .contact-card"
);

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal", "active");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.2,
    }

);

revealElements.forEach((element) => {

    revealObserver.observe(element);

});

// ========================================
// ANIMATED SKILL BARS
// ========================================

const progressBars = document.querySelectorAll(".progress span");

const skillObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const bar = entry.target;

                const width = bar.style.width;

                bar.style.width = "0";

                setTimeout(() => {

                    bar.style.width = width;

                }, 200);

                skillObserver.unobserve(bar);

            }

        });

    },

    {
        threshold: 0.3,
    }

);

progressBars.forEach((bar) => {

    skillObserver.observe(bar);

});

// ========================================
// ANIMATED COUNTERS
// ========================================

const counters = document.querySelectorAll("[data-target]");

const counterObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const target = Number(counter.dataset.target);

                const suffix = counter.dataset.suffix || "";

                let value = 0;

                const speed = target / 50;

                function updateCounter() {

                    value += speed;

                    if (value >= target) {

                        counter.textContent = target + suffix;

                    }

                    else {

                        counter.textContent = Math.floor(value) + suffix;

                        requestAnimationFrame(updateCounter);

                    }

                }

                updateCounter();

                counterObserver.unobserve(counter);

            }

        });

    },

    {
        threshold: 0.5,
    }

);

counters.forEach((counter) => {

    counterObserver.observe(counter);

});

// ========================================
// CONTACT FORM
// ========================================

const form = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

form?.addEventListener("submit", (e) => {

    e.preventDefault();

    const formData = new FormData(form);

    const name = formData.get("name").trim();

    const email = formData.get("email").trim();

    const message = formData.get("message").trim();

    if (name === "" || email === "" || message === "") {

        formStatus.style.color = "#ef4444";

        formStatus.textContent =
            "Please fill in all required fields.";

        return;

    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formStatus.style.color = "#ef4444";

        formStatus.textContent =
            "Please enter a valid email address.";

        return;

    }

    formStatus.style.color = "#22c55e";

    formStatus.innerHTML =

        "✅ Thank you <b>" +

        name +

        "</b>! Your message has been sent successfully.";

    form.reset();

});

// ========================================
// TIME BASED GREETING
// ========================================

const greeting = document.getElementById("greeting");

if (greeting) {

    const hour = new Date().getHours();

    if (hour < 12) {

        greeting.textContent = "🌞 Good Morning";

    }

    else if (hour < 17) {

        greeting.textContent = "☀️ Good Afternoon";

    }

    else {

        greeting.textContent = "🌙 Good Evening";

    }

}

// ========================================
// RESUME DOWNLOAD MESSAGE
// ========================================

const resumeButton = document.querySelector(
    'a[href*="Resume"]'
);

resumeButton?.addEventListener("click", () => {

    setTimeout(() => {

        alert(
            "Thank you for downloading my resume!"
        );

    }, 300);

});
// ========================================
// PROJECT IMAGE LIGHTBOX
// ========================================

const projectImages = document.querySelectorAll(".project-thumb");

const lightbox = document.createElement("div");

lightbox.className = "lightbox";

lightbox.innerHTML = `

    <span class="lightbox-close">&times;</span>

    <img class="lightbox-image">

`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector(".lightbox-image");

const lightboxClose = lightbox.querySelector(".lightbox-close");

projectImages.forEach((image) => {

    image.style.cursor = "zoom-in";

    image.addEventListener("click", () => {

        lightbox.classList.add("show");

        lightboxImage.src = image.src;

        lightboxImage.alt = image.alt;

        document.body.style.overflow = "hidden";

    });

});

function closeLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});

// ========================================
// CERTIFICATE PREVIEW
// ========================================

const certificates = document.querySelectorAll(".certificate-card img");

certificates.forEach((certificate) => {

    certificate.style.cursor = "zoom-in";

    certificate.addEventListener("click", () => {

        lightbox.classList.add("show");

        lightboxImage.src = certificate.src;

        lightboxImage.alt = certificate.alt;

        document.body.style.overflow = "hidden";

    });

});

// ========================================
// ESC KEY
// ========================================

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeLightbox();

    }

});

// ========================================
// PAGE LOADER
// ========================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

// ========================================
// NAVBAR SHADOW
// ========================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.style.boxShadow =

            "0 10px 25px rgba(0,0,0,.15)";

    }

    else {

        header.style.boxShadow =

            "none";

    }

});

// ========================================
// BUTTON HOVER EFFECT
// ========================================

const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0)";

    });

});

// ========================================
// SMOOTH SECTION SCROLL
// ========================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

    anchor.addEventListener("click", function (event) {

        event.preventDefault();

        const target = document.querySelector(

            this.getAttribute("href")

        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});

// ========================================
// PREVENT IMAGE DRAG
// ========================================

document.querySelectorAll("img").forEach((image) => {

    image.setAttribute("draggable", "false");

});

// ========================================
// CONSOLE MESSAGE
// ========================================

console.log(

`%cWelcome to Mahalakshmi R's Portfolio 🚀`,

"color:#2563eb;font-size:18px;font-weight:bold;"

);

console.log(

"Developed using HTML5, CSS3 and JavaScript."

);