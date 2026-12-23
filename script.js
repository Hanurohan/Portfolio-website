const roles = [
  "Full Stack Developer",
  "React Developer",
  "UI / UX Designer",
  "Prompt Engineer",
  "AI Developer",
];

const typingElement = document.getElementById("typing");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingElement) return;

  const currentRole = roles[roleIndex];
  let delay = isDeleting ? 50 : 95;

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingElement.textContent = currentRole.substring(0, charIndex);

  if (!isDeleting && charIndex === currentRole.length) {
    isDeleting = true;
    delay = 1400;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 380;
  }

  setTimeout(typeEffect, delay);
}

document.addEventListener("DOMContentLoaded", () => {
  typeEffect();

  const header = document.getElementById("header");
  const menuIcon = document.getElementById("menu-icon");
  const navbar = document.getElementById("navbar");
  const navLinks = navbar ? navbar.querySelectorAll("a") : [];
  const sections = document.querySelectorAll("main section[id]");

  function closeMenu() {
    if (!navbar || !menuIcon) return;
    navbar.classList.remove("active");
    menuIcon.setAttribute("aria-expanded", "false");
    const icon = menuIcon.querySelector("i");
    if (icon) {
      icon.classList.add("bx-menu");
      icon.classList.remove("bx-x");
    }
  }

  if (menuIcon && navbar) {
    menuIcon.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("active");
      menuIcon.setAttribute("aria-expanded", String(isOpen));
      const icon = menuIcon.querySelector("i");
      if (icon) {
        icon.classList.toggle("bx-menu", !isOpen);
        icon.classList.toggle("bx-x", isOpen);
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  window.addEventListener("scroll", () => {
    closeMenu();

    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 40);
    }

    const scrollPos = window.scrollY + 160;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      const link = document.querySelector(`.navbar a[href="#${id}"]`);

      if (link) {
        link.classList.toggle("active", scrollPos >= top && scrollPos < top + height);
      }
    });
  });

  // Scroll reveal animation (browser-safe IntersectionObserver)
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Modal open/close handlers
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");

    const video = modal.querySelector("video");
    if (video) {
      video.play().catch(() => {});
    }
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    const video = modal.querySelector("video");
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.openModal));
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal(modal.id);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal.open").forEach((modal) => {
        closeModal(modal.id);
      });
    }
  });

  // Contact form placeholder handler (wire Formspree or Web3Forms to receive emails)
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      if (contactForm.getAttribute("action") === "#") {
        event.preventDefault();
        formStatus.textContent =
          "Message validated. Connect Formspree or a backend URL in action=\"...\" to deliver emails.";
        contactForm.reset();
      }
    });
  }
});