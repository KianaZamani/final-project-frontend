// ========== همبرگری ==========
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navbar = document.getElementById("navbar");

  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
      navbar.classList.toggle("active");
    });
  }

  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }
});

// ========== کاروسل ==========
const track = document.querySelector(".carousel-track");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;

function moveCarousel() {
  if (!track) return;
  const slideWidth = track.children[0].offsetWidth + 40; // عرض + فاصله
  track.style.transform = translateX(${-index * slideWidth}px);
}

if (nextBtn && prevBtn && track) {
  nextBtn.addEventListener("click", () => {
    if (index < track.children.length - 3) {
      index++;
    } else {
      index = 0; // برگرده اول
    }
    moveCarousel();
  });

  prevBtn.addEventListener("click", () => {
    if (index > 0) {
      index--;
    } else {
      index = track.children.length - 3; // بره آخر
    }
    moveCarousel();
  });

  // حرکت خودکار هر 3 ثانیه
  setInterval(() => {
    if (index < track.children.length - 3) {
      index++;
    } else {
      index = 0;
    }
    moveCarousel();
  }, 3000);
}

document.querySelector("body > section.blog-container.row.g-4")