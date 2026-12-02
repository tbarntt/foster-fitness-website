// =========================
// SCROLL REVEAL ANIMATIONS
// =========================

const revealElements = document.querySelectorAll(
    ".about-content, " +
    ".about-image, " +
    ".section-heading, " +
    ".coaching-card, " +
    ".coaching-cta, " +
    ".newsletter-image, " +
    ".newsletter-content, " +
    ".footer-grid"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!reducedMotion && "IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    revealElements.forEach((element) => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}