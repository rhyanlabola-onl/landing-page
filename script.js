#
/* IMAGE CAROUSEL USING DOM */

const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".hero-dot");

const heroPrev = document.getElementById("heroPrev");
const heroNext = document.getElementById("heroNext");

let currentHeroSlide = 0;
let carouselTimer;

// DISPLAY IMAGE
function showHeroSlide(index) {

    if (heroSlides.length === 0) return;

    currentHeroSlide =
        (index + heroSlides.length) % heroSlides.length;

    // REMOVE ACTIVE CLASS
    heroSlides.forEach(slide => {
        slide.classList.remove("active");
    });

    heroDots.forEach(dot => {
        dot.classList.remove("active");
    });

    // ADD ACTIVE CLASS
    heroSlides[currentHeroSlide].classList.add("active");

    if (heroDots[currentHeroSlide]) {
        heroDots[currentHeroSlide].classList.add("active");
    }
}

// AUTOMATIC CAROUSEL
function startCarousel() {

    clearInterval(carouselTimer);

    carouselTimer = setInterval(() => {

        showHeroSlide(currentHeroSlide + 1);

    }, 5000);

}

// NEXT BUTTON
if (heroNext) {
    heroNext.addEventListener("click", () => {

        showHeroSlide(currentHeroSlide + 1);

        startCarousel();

    });
}

// PREVIOUS BUTTON
if (heroPrev) {
    heroPrev.addEventListener("click", () => {

        showHeroSlide(currentHeroSlide - 1);

        startCarousel();

    });
}

// DOT NAVIGATION
heroDots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        showHeroSlide(index);

        startCarousel();

    });

});

// START CAROUSEL
if (heroSlides.length > 1) {
    startCarousel();
}


/* MOBILE NAVIGATION USING DOM */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

// CLOSE MOBILE MENU
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* CONTACT FORM USING DOM */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        alert("Thank you, " + name + "! Your message has been received.");

        contactForm.reset();

    });

}


/* SKILL PERCENTAGE ANIMATION */

const skillBars = document.querySelectorAll(".skill-progress");

skillBars.forEach(skill => {

    const percentage = skill.getAttribute("data-percent");

    skill.style.setProperty("--skill-width", percentage);

});
