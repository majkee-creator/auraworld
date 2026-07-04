const cursor = document.querySelector('.aura-cursor');
const orb = document.querySelector('.hero-orb');

window.addEventListener('pointermove', (event) => {
  if (cursor) {
    cursor.style.opacity = '1';
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  }

  if (orb && window.matchMedia('(hover: hover)').matches) {
    const x = (event.clientX / window.innerWidth - 0.5) * 12;
    const y = (event.clientY / window.innerHeight - 0.5) * 12;
    orb.style.setProperty('--orb-x', `${x}px`);
    orb.style.setProperty('--orb-y', `${y}px`);
  }
});

window.addEventListener('scroll', () => {
  if (!orb) return;
  const drift = Math.min(window.scrollY * 0.018, 18);
  orb.style.setProperty('--orb-y', `${drift}px`);
}, { passive: true });

const buttons = document.querySelectorAll('.app-store-button');
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    button.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(1.035)' },
      { transform: 'scale(1)' }
    ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
  });
});
