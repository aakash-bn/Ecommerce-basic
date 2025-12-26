// script.js

// ---------- DARK MODE ----------
const darkToggleButtons = document.querySelectorAll(".dark-mode-toggle");

darkToggleButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });
});


// ---------- HOMEPAGE CAROUSEL ----------
const carouselTrack = document.querySelector(".carousel-track");
const carouselSlides = document.querySelectorAll(".carousel-slide");
const indicatorButtons = document.querySelectorAll(".carousel-indicators button");

let currentSlide = 0;

function goToSlide(index) {
    if (!carouselTrack) return;
    currentSlide = index;
    const offset = -index * 100;
    carouselTrack.style.transform = `translateX(${offset}%)`;

    indicatorButtons.forEach((btn, i) => {
        btn.classList.toggle("active", i === index);
    });
}

indicatorButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        goToSlide(index);
    });
});

// Optional: auto-slide
if (carouselSlides.length > 0) {
    setInterval(() => {
        let next = (currentSlide + 1) % carouselSlides.length;
        goToSlide(next);
    }, 5000);
}



// ---------- FLASH SALES COUNTDOWN ----------
const daysSpan = document.getElementById("days");
const hoursSpan = document.getElementById("hours");
const minutesSpan = document.getElementById("minutes");
const secondsSpan = document.getElementById("seconds");

// Only run if timer exists (homepage)
if (daysSpan && hoursSpan && minutesSpan && secondsSpan) {
    // 4 days from now
    const targetTime = new Date().getTime() + 4 * 24 * 60 * 60 * 1000;

    setInterval(() => {
        const now = new Date().getTime();
        const distance = targetTime - now;

        if (distance < 0) return;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((distance / (1000 * 60)) % 60);
        const seconds = Math.floor((distance / 1000) % 60);

        daysSpan.textContent = days.toString().padStart(2, "0");
        hoursSpan.textContent = hours.toString().padStart(2, "0");
        minutesSpan.textContent = minutes.toString().padStart(2, "0");
        secondsSpan.textContent = seconds.toString().padStart(2, "0");
    }, 1000);
}



// ---------- PRODUCTS SCROLL (ARROWS) ----------
const productsRow = document.querySelector(".products-row");
const prevBtn = document.getElementById("prevProducts");
const nextBtn = document.getElementById("nextProducts");

if (productsRow && prevBtn && nextBtn) {
    const scrollAmount = 220;

    prevBtn.addEventListener("click", () => {
        productsRow.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });

    nextBtn.addEventListener("click", () => {
        productsRow.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });
}
