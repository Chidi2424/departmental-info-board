// Smooth scroll for in-page links with customizable duration
const scrollDuration = 300; // 2 seconds

document.addEventListener("click", e => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return; // ignore non-anchor clicks

  const target = document.querySelector(link.getAttribute("href"));
  if (!target) return; // ignore invalid links

  e.preventDefault();

  const startY = window.pageYOffset;
  const targetY = target.getBoundingClientRect().top + window.pageYOffset;
  const startTime = performance.now();

  const easeInOutQuad = t => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);

  const scroll = currentTime => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / scrollDuration, 1);
    const ease = easeInOutQuad(progress);

    window.scrollTo(0, startY + (targetY - startY) * ease);

    if (progress < 1) requestAnimationFrame(scroll);
  };

  requestAnimationFrame(scroll);
});



// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const menuIcon = menuToggle.querySelector("ion-icon");

// Listen for clicks on the menu icon
menuToggle.addEventListener("click", () => {
  // Toggle the open class to show/hide nav
  navLinks.classList.toggle("open");

  // Change the icon when menu opens or closes
  if (navLinks.classList.contains("open")) {
    menuIcon.setAttribute("name", "close-outline");
  } else {
    menuIcon.setAttribute("name", "menu-outline");
  }
});
