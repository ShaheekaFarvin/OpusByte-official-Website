import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { contactEmail } from '../contact';
import './Header.css';

const links = [
  ['hero', 'Home'],
  ['about', 'About'],
  ['services', 'Services'],
  ['portfolio', 'Success Stories'],
  ['team', 'Meet the Team'],
  ['testimonials', 'Our Clients'],
  ['process', 'Methodology'],
  ['footer', 'Contact']
];

function useSectionNavigation(header) {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const bar = header.current;
    const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean);
    let navigating = false;
    let lastScrollY = window.scrollY;
    let observer;
    let timer;
    let line;

    // Use document position, since About and Services appear in a different menu order.
    const syncActive = () => {
      if (navigating) return;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      let current = 'hero';
      let nearest = -Infinity;
      for (const section of sections) {
        const top = section.getBoundingClientRect().top;
        if (top <= line && top > nearest) {
          current = section.id;
          nearest = top;
        }
      }
      setActive(atBottom ? 'footer' : current);
    };

    const observe = () => {
      observer?.disconnect();
      line = Math.round(Math.max(bar.offsetHeight + 16, window.innerHeight * 0.28));
      const bottom = Math.max(0, window.innerHeight - line);
      observer = new IntersectionObserver(syncActive, {
        rootMargin: `0px 0px -${bottom}px 0px`
      });
      sections.forEach(section => observer.observe(section));
      syncActive();
    };

    const finish = () => {
      clearTimeout(timer);
      navigating = false;
      syncActive();
    };
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      bar.toggleAttribute('data-compact', y > 50);
      // Ignore small trackpad movements so the bar doesn't flicker at rest.
      if (y <= 50 || navigating || bar.classList.contains('menu-open')) {
        bar.removeAttribute('data-hidden');
        lastScrollY = y;
      } else if (Math.abs(y - lastScrollY) >= 6) {
        bar.toggleAttribute('data-hidden', y > lastScrollY);
        lastScrollY = y;
      }
      clearTimeout(timer);
      timer = setTimeout(finish, 140);
    };

    // Hold the selected pill while a smooth jump passes intermediate sections.
    const moveTo = (section, instant = false) => {
      const styles = getComputedStyle(bar);
      const offset = parseFloat(styles.getPropertyValue('--nav-compact-top'))
        + parseFloat(styles.getPropertyValue('--nav-compact-height'));
      // Read layout coordinates so a section's entrance transform cannot shift its anchor.
      let top = 0;
      for (let node = section; node; node = node.offsetParent) top += node.offsetTop;
      navigating = true;
      setActive(section.id);
      window.scrollTo({
        top: section.id === 'hero' ? 0 : Math.max(0, top - offset),
        behavior: instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant' : 'smooth'
      });
      onScroll();
    };

    const followHash = () => {
      const section = sections.find(item => '#' + item.id === window.location.hash);
      if (section) moveTo(section, true);
      else finish();
    };
    const navigate = event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const section = sections.find(item => '#' + item.id === link.hash);
      if (!section) return;
      event.preventDefault();
      if (window.location.hash !== link.hash) history.pushState(null, '', link.hash);
      moveTo(section);
      if (event.detail === 0) {
        const hadTabIndex = section.hasAttribute('tabindex');
        if (!hadTabIndex) section.tabIndex = -1;
        section.focus({ preventScroll: true });
        if (!hadTabIndex) section.removeAttribute('tabindex');
      }
    };

    observe();
    onScroll();
    const frame = requestAnimationFrame(followHash);
    bar.addEventListener('click', navigate);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', observe);
    window.addEventListener('hashchange', followHash);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      observer.disconnect();
      bar.removeEventListener('click', navigate);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', observe);
      window.removeEventListener('hashchange', followHash);
    };
  }, [header]);

  return active;
}

export default function Header() {
  const header = useRef(null);
  const toggle = useRef(null);
  const menu = useRef(null);
  const [open, setOpen] = useState(false);
  const active = useSectionNavigation(header);
  const currentLink = !open && active === 'process' ? 'team' : active;

  useLayoutEffect(() => {
    const nav = menu.current;
    const current = nav.querySelector('[aria-current]');
    const placePill = () => {
      if (!current || !current.offsetWidth || toggle.current.offsetWidth) return;
      nav.style.setProperty('--pill-x', current.offsetLeft + 'px');
      nav.style.setProperty('--pill-width', current.offsetWidth + 'px');
    };
    placePill();
    const observer = new ResizeObserver(placePill);
    observer.observe(nav);
    nav.querySelectorAll('.nav-link').forEach(link => observer.observe(link));
    return () => observer.disconnect();
  }, [currentLink]);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const outside = event => {
      if (!header.current.contains(event.target)) close();
    };
    const escape = event => {
      if (event.key === 'Escape') {
        close();
        toggle.current.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1121px)');
    desktop.addEventListener('change', close);
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const contactButton = (
    <a className="nav-cta" href="#footer" onClick={closeMenu}>
      Get in Touch
      <span><ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" /></span>
    </a>
  );

  return (
    <header className={`main-header${open ? ' menu-open' : ''}`} ref={header}>
      <div className="nav-overlay" aria-hidden="true" onClick={closeMenu} />
      <div className="nav-bar">
        <a className="nav-brand" href="#hero" onClick={closeMenu} aria-label="OpusByte home">
          <span className="nav-mark">
            <img src={`${import.meta.env.BASE_URL}Logo.svg`} alt="" width="32" height="32" />
          </span>
          <span>
            OpusByte
            <span className="nav-tagline">Transform Ideas Into Impactful Digital Products</span>
          </span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          ref={toggle}
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(value => !value)}
        >
          <span /><span />
        </button>
        <nav className="primary-nav" id="primary-nav" aria-label="Main" ref={menu}>
          <span className="nav-pill" aria-hidden="true" />
          {links.map(([id, label], index) => (
            <a
              key={id}
              className={`nav-link${id === 'process' ? ' nav-mobile-only' : ''}`}
              href={`#${id}`}
              aria-current={currentLink === id ? 'location' : undefined}
              style={{ '--order': index }}
              onClick={closeMenu}
            >
              <span>{label}</span>
            </a>
          ))}
          {contactButton}
          <div className="nav-contacts nav-mobile-only">
            <a href="tel:18005550198" onClick={closeMenu}><Phone size={15} />+1 (800) 555-0198</a>
            <a href={`mailto:${contactEmail}`} onClick={closeMenu}><Mail size={15} />{contactEmail}</a>
          </div>
        </nav>
        {contactButton}
      </div>
    </header>
  );
}
