(function () {
  "use strict";

  // 1. Theme Toggle (Light / Dark) with system preference fallback
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme");
  const systemPrefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      themeBtn.setAttribute("title", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  applyTheme(savedTheme || (systemPrefersDark ? "dark" : "light"));

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("theme", next);
    });
  }

  // 2. Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2200);
  }

  // 3. Copy Email button (anti-bot obfuscated placeholder)
  const emailBtn = document.getElementById("copy-email-btn");
  if (emailBtn) {
    emailBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const user = emailBtn.getAttribute("data-user") || "zuxing.lu";
      const domain = emailBtn.getAttribute("data-domain") || "seu.edu.cn";
      const address = `${user}@${domain}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(address).then(() => {
          showToast(`Email copied: ${address}`);
        }).catch(() => {
          showToast(address);
        });
      } else {
        showToast(address);
      }
    });
  }

  // 4. Publication Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const pubCards = document.querySelectorAll(".pub-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });

      pubCards.forEach((card) => {
        if (filter === "all") {
          card.classList.remove("is-hidden");
          return;
        }
        const tags = (card.getAttribute("data-tags") || "").split(/\s+/);
        card.classList.toggle("is-hidden", !tags.includes(filter));
      });
    });
  });

  // 5. BibTeX Accordion Toggle & Copy
  document.querySelectorAll("[data-bib-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-bib-toggle");
      const box = document.getElementById(targetId);
      if (!box) return;
      const isOpen = box.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });

  document.querySelectorAll(".copy-bib-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pre = btn.closest(".bibtex-box")?.querySelector("pre");
      if (!pre) return;
      const text = pre.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          const original = btn.textContent;
          btn.textContent = "Copied!";
          showToast("BibTeX copied to clipboard");
          setTimeout(() => {
            btn.textContent = original;
          }, 1600);
        });
      }
    });
  });

  // 6. Teaser Image Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    if (lightboxCaption) lightboxCaption.textContent = alt || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".pub-media").forEach((media) => {
    const trigger = () => {
      const img = media.querySelector("img");
      if (img) openLightbox(img.src, img.alt);
    };
    media.addEventListener("click", trigger);
    media.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger();
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
})();
