const menuToggle = document.querySelector("#menuToggle");
const sidebarMenu = document.querySelector("#sidebarMenu");
const themeToggle = document.querySelector("#themeToggle");
const backToTop = document.querySelector("#backToTop");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id], footer[id]");

menuToggle.addEventListener("click", () => {
  sidebarMenu.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    sidebarMenu.classList.remove("open");
  });
});

function setThemeIcon() {
  themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀" : "☾";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
  setThemeIcon();
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}
setThemeIcon();

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".fade-in").forEach((element) => {
  fadeObserver.observe(element);
});

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 160) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });

  backToTop.classList.toggle("show", window.scrollY > 600);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll(".local-image").forEach((image) => {
  image.addEventListener("error", () => {
    image.parentElement.classList.add("image-missing");
  });

  image.addEventListener("load", () => {
    image.parentElement.classList.remove("image-missing");
  });
});

const galleryGrid = document.querySelector("#galleryGrid");
const galleryImages = [
  { file: "gallery1.jpg", title: "Personal Photos" },
  { file: "gallery2.jpg", title: "School Activities" },
  { file: "gallery3.jpg", title: "Organizational Activities" },
  { file: "gallery4.jpg", title: "Community Involvement" },
  { file: "gallery5.jpg", title: "Gallery Photo" },
  { file: "gallery6.jpg", title: "Gallery Photo" }
];

galleryImages.forEach((item) => {
  const figure = document.createElement("figure");
  figure.className = "gallery-card fade-in";

  const img = document.createElement("img");
  img.src = item.file;
  img.alt = item.title;

  const caption = document.createElement("figcaption");
  caption.className = "gallery-caption";
  caption.textContent = item.title;

  const placeholder = document.createElement("div");
  placeholder.className = "gallery-placeholder";
  placeholder.textContent = "Add Gallery Photos Here";

  img.addEventListener("load", () => {
    placeholder.remove();
  });

  img.addEventListener("error", () => {
    img.remove();
    caption.remove();
    figure.appendChild(placeholder);
  });

  img.addEventListener("click", () => {
    openLightbox(img.src);
  });

  figure.appendChild(img);
  figure.appendChild(caption);
  galleryGrid.appendChild(figure);
  fadeObserver.observe(figure);
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxClose = document.querySelector("#lightboxClose");

function openLightbox(src) {
  lightboxImage.src = src;
  lightbox.classList.add("show");
}

function closeLightbox() {
  lightbox.classList.remove("show");
  lightboxImage.src = "";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const subject = document.querySelector("#subject").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (!name || !email || !subject || !message) {
    formStatus.textContent = "Please fill in all fields.";
    formStatus.style.color = "#d93025";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formStatus.textContent = "Please enter a valid email address.";
    formStatus.style.color = "#d93025";
    return;
  }

  formStatus.textContent = "Message ready to send. Connect EmailJS later to enable real email sending.";
  formStatus.style.color = "#176be6";
  contactForm.reset();
});