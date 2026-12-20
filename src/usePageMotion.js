import { useEffect } from 'react';

// Keep continuous pointer input out of React's render cycle.
export default function usePageMotion() {
  useEffect(() => {
    const hero = document.getElementById('hero');
    const artwork = hero.querySelector('.hero-illustration');
    const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let pointer;

    const observer = new IntersectionObserver(([entry]) => {
      hero.classList.toggle('is-offscreen', !entry.isIntersecting);
    });
    observer.observe(hero);

    const paint = () => {
      frame = 0;
      const { target, clientX, clientY } = pointer;
      const button = target.closest('.thm-btn, .play-pulse-circle');
      const bounds = button?.getBoundingClientRect();
      const area = hero.contains(target) && hero.getBoundingClientRect();

      if (area) {
        const x = clientX - area.left;
        const y = clientY - area.top;
        artwork.style.setProperty('--pan-x', (2 * x / area.width - 1).toFixed(3));
        artwork.style.setProperty('--pan-y', (2 * y / area.height - 1).toFixed(3));
      }
      if (bounds) {
        const x = (clientX - bounds.left) / bounds.width - 0.5;
        const y = (clientY - bounds.top) / bounds.height - 0.5;
        button.style.setProperty('--pull-x', `${x * 12}px`);
        button.style.setProperty('--pull-y', `${y * 8}px`);
      }
    };

    const move = event => {
      if (event.pointerType === 'touch') return;
      pointer = event;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const stop = () => {
      document.removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const sync = () => {
      if (motion.matches) document.addEventListener('pointermove', move, { passive: true });
      else stop();
    };
    sync();
    motion.addEventListener('change', sync);
    return () => {
      stop();
      observer.disconnect();
      motion.removeEventListener('change', sync);
    };
  }, []);
}
