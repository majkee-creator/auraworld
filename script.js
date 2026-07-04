const header = document.querySelector('[data-header]');
const cursor = document.querySelector('.cursor-light');
const reveals = document.querySelectorAll('.reveal');

function updateHeader() {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 24);
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

if (cursor && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
    cursor.style.opacity = '1';
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    cursor.style.opacity = '0';
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

reveals.forEach((item) => observer.observe(item));

const typewriter = document.querySelector('[data-typewriter]');
if (typewriter && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const phrases = JSON.parse(typewriter.dataset.phrases || '["Hi.","I’m Aura."]');
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const phrase = phrases[phraseIndex];
    if (!deleting) {
      charIndex += 1;
      typewriter.textContent = phrase.slice(0, charIndex);
      if (charIndex === phrase.length) {
        deleting = phraseIndex < phrases.length - 1;
        setTimeout(tick, deleting ? 900 : 2600);
        return;
      }
    } else {
      charIndex -= 1;
      typewriter.textContent = phrase.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex += 1;
      }
    }
    setTimeout(tick, deleting ? 42 : 78);
  }

  setTimeout(tick, 500);
}
