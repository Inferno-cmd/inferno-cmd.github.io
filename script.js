const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const themeToggle = document.getElementById("themeToggle");


/* =========================
   MOBILE MENU
========================= */

menuBtn.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");

  menuBtn.setAttribute(
    "aria-label",
    isOpen ? "Close menu" : "Open menu"
  );

  menuBtn.textContent = isOpen ? "✕" : "☰";
});


document
  .querySelectorAll(".mobile-menu a")
  .forEach((link) => {

    link.addEventListener("click", () => {

      mobileMenu.classList.remove("open");

      menuBtn.setAttribute(
        "aria-label",
        "Open menu"
      );

      menuBtn.textContent = "☰";

    });

  });


/* =========================
   THEME
========================= */

const savedTheme =
  localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {

  document.body.classList.add("soft-mode");

  themeToggle.textContent = "☾";

} else {

  themeToggle.textContent = "☼";

}


themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("soft-mode");

  const isLight =
    document.body.classList.contains("soft-mode");

  themeToggle.textContent =
    isLight ? "☾" : "☼";

  localStorage.setItem(
    "portfolio-theme",
    isLight ? "light" : "dark"
  );

});


/* =========================
   SCROLL REVEAL
========================= */

const observer =
  new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add(
            "visible"
          );

        }

      });

    },
    {
      threshold: 0.12,
    }
  );


document
  .querySelectorAll(".reveal")
  .forEach((element) => {

    observer.observe(element);

  });


/* =========================
   ACTIVE NAVIGATION
========================= */

const navLinks =
  document.querySelectorAll(
    ".desktop-nav a"
  );

const sections =
  document.querySelectorAll(
    "main section[id]"
  );


function updateActiveNavigation() {

  let current = "home";

  sections.forEach((section) => {

    const sectionTop =
      section.offsetTop;

    if (
      window.scrollY >=
      sectionTop - 180
    ) {
      current = section.id;
    }

  });


  navLinks.forEach((link) => {

    link.classList.toggle(
      "active",
      link.getAttribute("href") ===
        `#${current}`
    );

  });

}


window.addEventListener(
  "scroll",
  updateActiveNavigation
);

updateActiveNavigation();


/* =========================
   OUTSIDE CLICK
========================= */

document.addEventListener(
  "click",
  (event) => {

    if (
      mobileMenu.classList.contains("open") &&
      !mobileMenu.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {

      mobileMenu.classList.remove("open");

      menuBtn.setAttribute(
        "aria-label",
        "Open menu"
      );

      menuBtn.textContent = "☰";

    }

  }
);


/* =========================
   ESCAPE KEY
========================= */

document.addEventListener(
  "keydown",
  (event) => {

    if (event.key === "Escape") {

      mobileMenu.classList.remove("open");

      menuBtn.setAttribute(
        "aria-label",
        "Open menu"
      );

      menuBtn.textContent = "☰";

    }

  }
);