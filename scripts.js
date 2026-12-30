 lucide.createIcons();


const button = document.getElementById("themeToggle");
const html = document.documentElement;

// 1. When the page opens, use the theme the visitor picked last time
const saved = localStorage.getItem("theme");
if (saved === "dark") {
  html.setAttribute("data-theme", "dark");
}

// 2. When the button is clicked, switch the theme
button.addEventListener("click", function () {
  if (html.getAttribute("data-theme") === "dark") {
    html.removeAttribute("data-theme");
    localStorage.setItem("theme", "light");
  } else {
    html.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  }
});
const header = document.getElementById("header");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

function updateActiveLink() {
  const line = header.offsetHeight + 120; // point below the header
  let current = sections[0].id;

  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= line) {
      current = section.id;
    }
  });

  // at the very bottom, always highlight the last section
  const page = document.documentElement;
  if (window.innerHeight + window.scrollY >= page.scrollHeight - 2) {
    current = sections[sections.length - 1].id;
  }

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

window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("resize", updateActiveLink);
window.addEventListener("load", updateActiveLink);
updateActiveLink();
