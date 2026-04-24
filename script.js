const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const year = document.querySelector("#year");
const revealItems = document.querySelectorAll(".reveal, .reveal-pop");
const bunny = document.querySelector(".animal-bunny");
const bird = document.querySelector(".animal-bird");
const stars = document.querySelectorAll(".floating-star");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);

  if (bunny) {
    gsap.set(bunny, { y: 0 });
    gsap.to(bunny, {
      y: -18,
      duration: 0.7,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      delay: 1.2,
    });
  }

  if (bird) {
    gsap.to(bird, {
      y: -10,
      rotate: 4,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1.5,
    });
  }

  stars.forEach((star, index) => {
    gsap.to(star, {
      scale: index % 2 === 0 ? 1.28 : 0.88,
      opacity: index % 2 === 0 ? 0.65 : 1,
      duration: 0.9 + index * 0.25,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 0.2 * index,
    });
  });

  gsap.utils.toArray(".mosaic-card, .service-card, .program-panel, .photo-shape").forEach((card) => {
    gsap.fromTo(
      card,
      { y: 30, rotate: 0 },
      {
        y: -6,
        duration: 1.4,
        ease: "sine.inOut",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "bottom 20%",
          scrub: 0.8,
        },
      }
    );
  });
}
