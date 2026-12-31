// ===== Elements =====
const root = document.documentElement;
const header = document.getElementById("header");
const themeButton = document.getElementById("themeToggle");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const rotatingText = document.getElementById("rotatingText");

// ===== Icons =====
function initIcons() {
  if (window.lucide) {
    lucide.createIcons();
  }
}

// ===== Theme (light / dark) =====
function setTheme(theme) {
  const isDark = theme === "dark";

  if (isDark) {
    root.setAttribute("data-theme", "dark");
  } else {
    root.removeAttribute("data-theme");
  }

  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

function initTheme() {
  setTheme(localStorage.getItem("theme"));

  themeButton.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
  });
}

// ===== Active nav link =====
function getCurrentSectionId() {
  const line = header.offsetHeight + 120; // point below the header
  let current = sections[0].id;

  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= line) {
      current = section.id;
    }
  });

  // at the very bottom, always highlight the last section
  if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
    current = sections[sections.length - 1].id;
  }

  return current;
}

function updateActiveLink() {
  const current = getCurrentSectionId();

  navLinks.forEach(function (link) {
    const isActive = link.getAttribute("href") === "#" + current;
    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function initNavigation() {
  window.addEventListener("scroll", updateActiveLink, { passive: true });
  window.addEventListener("resize", updateActiveLink);
  window.addEventListener("load", updateActiveLink);
  updateActiveLink();
}

// ===== Hero sentence that fades in and out =====
const sentences = [
  "Currently learning, one bug at a time.",
  "Building small things to get better.",
  "Always curious about how software works."
];

function initRotatingText() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return; // keep the first sentence still
  }

  let index = 0;

  setInterval(function () {
    rotatingText.classList.add("hidden");

    setTimeout(function () {
      index = (index + 1) % sentences.length;
      rotatingText.textContent = sentences[index];
      rotatingText.classList.remove("hidden");
    }, 600); // matches the CSS fade time
  }, 3500);
}

// ===== Start =====
initIcons();
initTheme();
initNavigation();
initRotatingText();
