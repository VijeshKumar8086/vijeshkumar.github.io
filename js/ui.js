// UI module: mobile menu and scroll-reveal animation.
export const initMenu = () => {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });

    navLinks.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
            navLinks.classList.remove("open");
        }
    });
};

export const initReveal = () => {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    // Sections are only hidden once JavaScript is running,
    // so the page never stays blank if the script fails to load.
    document.querySelectorAll(".reveal").forEach(section => {
        section.classList.add("will-reveal");
        observer.observe(section);
    });
};
