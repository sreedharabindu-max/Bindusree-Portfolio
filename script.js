
// ==========================================
// SREEDHARA BINDUSREE - PORTFOLIO JAVASCRIPT
// ==========================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {

    menuToggle.addEventListener("click", function () {

        nav.classList.toggle("open");

        const isOpen = nav.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

}


// Close mobile menu after clicking a navigation link

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        nav.classList.remove("open");

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }

    });

});


// 2. PROJECT FILTERING

const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all filter buttons

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Add active class to selected button

        button.classList.add("active");

        // Get selected category

        const selectedFilter = button.getAttribute("data-filter");

        // Show or hide projects

        projectCards.forEach(function (card) {

            const projectCategory = card.getAttribute("data-category");

            if (
                selectedFilter === "all" ||
                selectedFilter === projectCategory
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const observerOptions = {

    threshold: 0.12

};

const revealObserver = new IntersectionObserver(

    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    observerOptions

);


// Observe all reveal elements

revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


// 4. AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 5. CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function (event) {

    if (!menuToggle || !nav) {
        return;
    }

    const clickedInsideMenu = nav.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        nav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


// 6. SMOOTH SCROLL FOR INTERNAL LINKS

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});


console.log("Bindusree Portfolio loaded successfully!");
