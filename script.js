/* =========================================
   RUMI SPA JAVASCRIPT
========================================= */


/* =========================================
   PRELOADER
========================================= */

window.addEventListener("load", function () {

    const preloader = document.getElementById("preloader");

    setTimeout(() => {

        preloader.style.opacity = "0";

        preloader.style.visibility = "hidden";

    }, 1200);

});


/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


/* Close mobile menu after clicking */

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


/* =========================================
   NAVBAR SCROLL
========================================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================
   SET MINIMUM DATE
========================================= */

const dateInput = document.getElementById("date");

const today = new Date();

const year = today.getFullYear();

const month = String(today.getMonth() + 1).padStart(2, "0");

const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;


/* =========================================
   WHATSAPP BOOKING
========================================= */

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const date =
        document.getElementById("date").value;

    const service =
        document.getElementById("service").value;

    const message =
        document.getElementById("message").value.trim();


    /* Validate phone */

    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10-digit mobile number.");

        return;

    }


    /* Format date */

    let formattedDate = date;

    if (date) {

        const dateObj = new Date(date + "T00:00:00");

        formattedDate =
            dateObj.toLocaleDateString(
                "en-IN",
                {
                    day: "2-digit",
                    month: "long",
                    year: "numeric"
                }
            );

    }


    /* WhatsApp message */

    const whatsappMessage =

`✨ *RUMI SPA — BOOKING REQUEST* ✨

Hello RUMI SPA,

I would like to book an appointment.

👤 *Name:* ${name}

📱 *Mobile:* ${phone}

📅 *Preferred Date:* ${formattedDate}

💆 *Service:* ${service}

💬 *Message:* ${message || "No special request"}

🎁 *Offer:* 25% OFF

Please confirm my appointment.

Thank you!
— RUMI SPA`;


    const whatsappURL =
        "https://wa.me/918287436704?text=" +
        encodeURIComponent(whatsappMessage);


    window.open(
        whatsappURL,
        "_blank"
    );

});


/* =========================================
   PHONE NUMBER — ONLY NUMBERS
========================================= */

document
    .getElementById("phone")
    .addEventListener("input", function () {

        this.value =
            this.value
                .replace(/\D/g, "")
                .slice(0, 10);

    });


/* =========================================
   SMOOTH PARALLAX HERO
========================================= */

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    if (!hero) return;

    const scrollPosition = window.scrollY;

    if (scrollPosition < window.innerHeight) {

        hero.style.backgroundPosition =
            `center ${scrollPosition * 0.25}px`;

    }

});


/* =========================================
   GALLERY IMAGE LOADING EFFECT
========================================= */

document.querySelectorAll(".gallery-item img").forEach(img => {

    img.addEventListener("load", () => {

        img.style.opacity = "1";

    });

});