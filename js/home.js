// ── Hero Slider ──
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(n) {
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

dots.forEach((dot, idx) => {
  dot.addEventListener('click', () => showSlide(idx));
});

setInterval(() => showSlide(currentSlide + 1), 5000);

// ── Testimonial Carousel ──
const track = document.getElementById('testi-track');
const prevBtn = document.getElementById('testi-prev');
const nextBtn = document.getElementById('testi-next');
let testiIndex = 0;

function updateTestiCarousel() {
  const cardWidth = track.querySelector('.testi-card').offsetWidth;
  const gap = 24;
  const offset = testiIndex * (cardWidth + gap);
  track.style.transform = `translateX(-${offset}px)`;
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    testiIndex = Math.max(0, testiIndex - 1);
    updateTestiCarousel();
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    const maxIndex = track.children.length - Math.floor(track.offsetWidth / track.querySelector('.testi-card').offsetWidth);
    testiIndex = Math.min(maxIndex, testiIndex + 1);
    updateTestiCarousel();
  });
}

window.addEventListener('resize', updateTestiCarousel);
