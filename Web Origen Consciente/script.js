const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

revealItems.forEach((item) => revealObserver.observe(item));

const nav = document.querySelector("[data-nav]");
const heroGlow = document.querySelector(".hero-glow");

function updateScrollEffects() {
  const scrolled = window.scrollY > 60;
  nav?.classList.toggle("is-scrolled", scrolled);

  if (heroGlow) {
    heroGlow.style.transform = `translate(-50%, calc(-54% + ${window.scrollY * 0.18}px))`;
  }
}

document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.contains("open");

    document.querySelectorAll(".faq-item.open").forEach((openItem) => {
      openItem.classList.remove("open");
      openItem.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

window.addEventListener("scroll", updateScrollEffects, { passive: true });
updateScrollEffects();
