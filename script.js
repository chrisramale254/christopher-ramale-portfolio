/* 1. Welcome Message */
console.log("Welcome to Christopher's Portfolio!");

/* 2. Automatically Update Footer Year */
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

/* 3. Active Navigation on Scroll */
const navLinks = document.querySelectorAll("nav a[href^='#']");
const sections = document.querySelectorAll("section[id]");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            navLinks.forEach((link) => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `nav a[href="#${entry.target.id}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }
        }

    });

}, rootMargin: "-20% 0px -55% 0px",
});

sections.forEach((section) => {
    observer.observe(section);
});