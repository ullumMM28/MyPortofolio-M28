const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.classList.toggle("active");
});

const scrollUp = document.querySelector(".scroll-up");

window.onscroll = () => {
if (window.scrollY > 500) {
scrollUp.classList.add("scroll-active");
} else {
scrollUp.classList.remove("scroll-active");
}
}

const slides = document.getElementById("slides");
const images = slides.querySelectorAll("img");
const dotsContainer = document.getElementById("dots");

let index = 0;
let interval;
let startX = 0;

/* ======================
   BUAT DOTS
====================== */
images.forEach((_, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("active");

  dot.addEventListener("click", () => {
    index = i;
    updateSlide();
    resetAuto();
  });

  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll("span");

/* ======================
   UPDATE SLIDE
====================== */
function updateSlide() {
  images.forEach(img => img.classList.remove("active"));
  images[index].classList.add("active");

  const slideWidth = images[0].clientWidth + 20; // margin kiri-kanan
  const offset = (slides.parentElement.clientWidth - images[0].clientWidth) / 2;

  slides.style.transform =
    `translateX(${-index * slideWidth + offset}px)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

/* ======================
   AUTO SLIDE
====================== */
function startAuto() {
  interval = setInterval(() => {
    index = (index + 1) % images.length;
    updateSlide();
  }, 3000);
}

function resetAuto() {
  clearInterval(interval);
  startAuto();
}

updateSlide();
startAuto();

/* ======================
   SWIPE SUPPORT (HP)
====================== */
slides.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
  clearInterval(interval);
});

slides.addEventListener("touchend", e => {
  const endX = e.changedTouches[0].clientX;

  if (startX - endX > 50) index++;
  else if (endX - startX > 50) index--;

  index = (index + images.length) % images.length;
  updateSlide();
  startAuto();
});