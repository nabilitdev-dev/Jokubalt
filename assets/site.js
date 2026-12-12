"use strict";

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");
function toggleMenu(open) {
  navigation.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}
menuButton.addEventListener("click", () => toggleMenu(!navigation.classList.contains("open")));
navigation.addEventListener("click", () => toggleMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    toggleMenu(false);
    menuButton.focus();
  }
});
window.matchMedia("(min-width:801px)").addEventListener("change", () => toggleMenu(false));

const slides = [...document.querySelectorAll(".slide")];
let currentSlide = 0;
document.querySelectorAll("[data-step]").forEach((button) => {
  button.addEventListener("click", () => {
    slides[currentSlide].hidden = true;
    currentSlide = (currentSlide + Number(button.dataset.step) + slides.length) % slides.length;
    slides[currentSlide].hidden = false;
    document.querySelector("#slide-status").textContent =
      slides[currentSlide].querySelector("figcaption").textContent;
  });
});

const filters = [...document.querySelectorAll("[data-filter]")];
const projects = [...document.querySelectorAll("[data-category]")];
const select = document.querySelector("#leistung");
const inquiry = document.querySelector("#gallery-inquiry");
function applyFilter() {
  const hash = location.hash.slice(1);
  const active = filters.find((link) => link.dataset.filter === hash) || filters[0];
  const category = active.dataset.filter;
  select.value = category;
  inquiry.querySelector("span").textContent = active.dataset.inquiry;
  const subject = category === "alle" ? "Projektanfrage" : "Projektanfrage – " + active.textContent.trim();
  inquiry.search = "?subject=" + encodeURIComponent(subject);
  projects.forEach((project) => {
    project.hidden = category !== "alle" && project.dataset.category !== category;
  });
  filters.forEach((link) => {
    if (link.dataset.filter === category) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  const count = projects.filter((project) => !project.hidden).length;
  document.querySelector("#filter-status").textContent =
    count + (count === 1 ? " Eintrag sichtbar." : " Einträge sichtbar.");
}
if (filters.length) {
  for (const link of filters) select.add(new Option(link.textContent.trim(), link.dataset.filter));
  select.closest(".mobile-filter").hidden = false;
  select.addEventListener("change", () => {
    location.hash = select.value;
  });
  window.addEventListener("hashchange", applyFilter);
  applyFilter();
}

const lightbox = document.querySelector("#lightbox");
if (lightbox && typeof lightbox.showModal === "function") {
  const image = document.querySelector("#light-image");
  const caption = document.querySelector("#light-caption");
  const closeButton = lightbox.querySelector(".dismiss");
  let visibleLinks = [];
  let index = 0;
  let opener;
  function showImage(next) {
    index = (next + visibleLinks.length) % visibleLinks.length;
    const link = visibleLinks[index];
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    caption.textContent = image.alt;
  }
  document.querySelectorAll(".enlarge").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      visibleLinks = [...document.querySelectorAll(".project:not([hidden]) .enlarge")];
      showImage(visibleLinks.indexOf(link));
      lightbox.showModal();
      closeButton.focus();
    });
  });
  lightbox.querySelectorAll("[data-light]").forEach((button) => {
    button.addEventListener("click", () => showImage(index + Number(button.dataset.light)));
  });
  closeButton.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showImage(index + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  lightbox.addEventListener("close", () => opener?.focus());
}
