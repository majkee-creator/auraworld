const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.14 });
reveals.forEach(el => observer.observe(el));

const orb = document.getElementById('auraOrb');
if (orb && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('pointermove', event => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    orb.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
  }, { passive: true });
}
