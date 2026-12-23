/**
 * Agency Portfolio client-side hydration and UI interactions.
 * Reads window.AGENCY_CONFIG and wires mobile menu, preview switcher, and FAQ accordion.
 */

(function () {
  "use strict";

  const DEFAULT_CONFIG = {
    agencyName: "NexaFlow AI",
    tagline: "Custom AI Systems That Book Leads & Eliminate Manual Work",
    email: "hello@nexaflowai.in",
    phone: "+91 90000 00000",
    whatsappDigits: "919000000000",
    calLink: "https://cal.com/ra-bruhh-aios7z/30min",
    liveDemoUrl: "https://whatsapp-automation-chatbot-oh47.onrender.com/chat",
    location: "India",
  };

  function hydrateConfig() {
    const cfg = Object.assign({}, DEFAULT_CONFIG, window.AGENCY_CONFIG || {});

    document.querySelectorAll("[data-config]").forEach(function (el) {
      const key = el.getAttribute("data-config");
      if (key && cfg[key]) {
        el.textContent = String(cfg[key]);
      }
    });

    document.querySelectorAll("[data-config-href]").forEach(function (el) {
      const key = el.getAttribute("data-config-href");
      if (!key) return;

      if (key === "mailto" && cfg.email) {
        el.setAttribute("href", "mailto:" + cfg.email);
      } else if (key === "tel" && cfg.phone) {
        el.setAttribute("href", "tel:" + String(cfg.phone).replace(/\s+/g, ""));
      } else if (key === "whatsapp" && cfg.whatsappDigits) {
        const digits = String(cfg.whatsappDigits).replace(/\D/g, "");
        el.setAttribute("href", "https://wa.me/" + digits);
      } else if (cfg[key]) {
        el.setAttribute("href", String(cfg[key]));
      }
    });

    if (cfg.agencyName && cfg.tagline) {
      document.title = cfg.agencyName + " — " + cfg.tagline;
    }
  }

  function initMobileMenu() {
    const btn = document.getElementById("mobile-menu-btn");
    const menu = document.getElementById("mobile-menu");
    if (!btn || !menu) return;

    function setOpen(open) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      menu.classList.toggle("hidden", !open);
    }

    btn.addEventListener("click", function () {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    menu.querySelectorAll(".mobile-nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    });
  }

  function initPreviewSwitcher() {
    const tabs = document.querySelectorAll("[data-preview-tab]");
    const panels = document.querySelectorAll("[data-preview-panel]");
    if (!tabs.length || !panels.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const target = tab.getAttribute("data-preview-tab");

        tabs.forEach(function (t) {
          const active = t.getAttribute("data-preview-tab") === target;
          t.setAttribute("aria-selected", active ? "true" : "false");
          t.classList.toggle("bg-white/10", active);
          t.classList.toggle("text-white", active);
          t.classList.toggle("text-zinc-400", !active);
        });

        panels.forEach(function (panel) {
          const match = panel.getAttribute("data-preview-panel") === target;
          panel.classList.toggle("hidden", !match);
        });
      });
    });
  }

  function initFaqAccordion() {
    const toggles = document.querySelectorAll(".faq-toggle");
    toggles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const panel = btn.nextElementSibling;
        const icon = btn.querySelector(".faq-icon");

        btn.setAttribute("aria-expanded", expanded ? "false" : "true");
        if (panel) {
          panel.classList.toggle("hidden", expanded);
        }
        if (icon) {
          icon.textContent = expanded ? "+" : "−";
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    hydrateConfig();
    initMobileMenu();
    initPreviewSwitcher();
    initFaqAccordion();
  });
})();
