const progressBar = document.querySelector("#reading-progress-bar");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const tocLinks = [...document.querySelectorAll(".toc a")];
const sections = [...document.querySelectorAll("main section[id]")];
const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector("#site-nav");

function updateReadingState() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

  if (progressBar) {
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }

  let currentId = sections[0]?.id;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 150) {
      currentId = section.id;
    }
  }

  [...navLinks, ...tocLinks].forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}

menuButton?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    siteNav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  }
});

window.addEventListener("scroll", updateReadingState, { passive: true });
window.addEventListener("resize", updateReadingState);
updateReadingState();
