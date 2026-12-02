
// Wait until the HTML page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Select all navigation links
    const navLinks = document.querySelectorAll(".nav-links a");

    // Select all website sections
    const sections = document.querySelectorAll("section");

    // Highlight the active navigation link
    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });
    }

    // Run when the visitor scrolls
    window.addEventListener("scroll", updateActiveLink);

    // Run once when the page loads
    updateActiveLink();


    // Reveal sections when they enter the screen
    const revealSections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealSections.forEach(function (section) {

        section.classList.add("reveal");

        observer.observe(section);

    });

});
