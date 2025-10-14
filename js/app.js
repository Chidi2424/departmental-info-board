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


// Filter Functionality for Archives
const filterButtons = document.querySelectorAll(".filter-btn");
const archiveCards = document.querySelectorAll(".archive-card");
const dateInput = document.getElementById("filter-date-input");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Activate current button
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const type = btn.dataset.type;
    archiveCards.forEach((card) => {
      const matchType = type === "all" || card.dataset.type === type;
      card.style.display = matchType ? "block" : "none";
    });
  });
});

dateInput.addEventListener("change", (e) => {
  const selectedDate = e.target.value;
  archiveCards.forEach((card) => {
    const cardDate = card.dataset.date;
    card.style.display = !selectedDate || cardDate === selectedDate ? "block" : "none";
  });
});



// === ARCHIVE TOGGLE FUNCTIONALITY ===
const archiveToggle = document.querySelector(".archive-toggle");
const archivesSection = document.getElementById("archives");

archiveToggle.addEventListener("click", () => {
  const isVisible = archivesSection.classList.toggle("show");
  archivesSection.classList.toggle("hidden", !isVisible);

  archiveToggle.querySelector("p").textContent = isVisible
    ? "Hide Archives"
    : "View Archives";
});
