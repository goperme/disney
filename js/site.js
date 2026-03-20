const faqItems = Array.from(document.querySelectorAll(".faq-item"));
const accordionToggleButton = document.querySelector("[data-accordion-toggle]");
const revealTargets = document.querySelectorAll("[data-reveal]");
const currentYearTarget = document.getElementById("current-year");

const setAccordionItem = (item, isOpen) => {
  const button = item.querySelector(".faq-question");
  const panel = item.querySelector(".faq-answer");

  item.classList.toggle("is-open", isOpen);
  button.setAttribute("aria-expanded", String(isOpen));
  panel.hidden = !isOpen;
};

if (faqItems.length > 0) {
  faqItems.forEach((item, index) => {
    const shouldStartOpen = item.classList.contains("is-open") || index === 0;
    setAccordionItem(item, shouldStartOpen);

    const button = item.querySelector(".faq-question");
    button.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      setAccordionItem(item, !isOpen);

      if (accordionToggleButton) {
        const allOpen = faqItems.every((faqItem) => faqItem.classList.contains("is-open"));
        accordionToggleButton.textContent = allOpen ? "Tout fermer" : "Tout ouvrir";

        if (document.documentElement.lang === "en") {
          accordionToggleButton.textContent = allOpen ? "Close all" : "Open all";
        }
      }
    });
  });
}

if (accordionToggleButton && faqItems.length > 0) {
  accordionToggleButton.addEventListener("click", () => {
    const shouldOpenAll = faqItems.some((item) => !item.classList.contains("is-open"));
    faqItems.forEach((item) => setAccordionItem(item, shouldOpenAll));

    if (document.documentElement.lang === "en") {
      accordionToggleButton.textContent = shouldOpenAll ? "Close all" : "Open all";
    } else {
      accordionToggleButton.textContent = shouldOpenAll ? "Tout fermer" : "Tout ouvrir";
    }
  });
}

if (revealTargets.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealTargets.forEach((target, index) => {
    target.style.transitionDelay = `${Math.min(index * 45, 260)}ms`;
    revealObserver.observe(target);
  });
}

if (currentYearTarget) {
  currentYearTarget.textContent = String(new Date().getFullYear());
}
