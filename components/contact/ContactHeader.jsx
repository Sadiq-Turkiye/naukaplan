'use client';

import Arrow from '@/components/Arrow';

import { useEffect, useRef, useState } from 'react';

/* Local routes only. Add an entry here as each page is built — pointing at
   naukaplan.com would send visitors off the new site mid-journey. */
const NAV = [
  ['Home', '/'],
  ['Services', '/services/'],
  ['About Us', '/about/'],
  ['Contact Us', '/contact/'],
];

export function Brand() {
  return <a className="brand" href="/" aria-label="Naukaplan home">naukaplan</a>;
}

/* `active` is the NAV label to mark as the current page. */
export default function ContactHeader({ active = 'Contact Us', showCta = false, ctaLabel = 'Contact Us', ctaHref = '/contact/' }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuRef.current?.focus();
    };
    const outside = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 981px)');
    const reset = () => setOpen(false);
    desktop.addEventListener('change', reset);
    return () => desktop.removeEventListener('change', reset);
  }, []);

  // The header only picks up its border and shadow once the page has moved.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header ref={headerRef} className={`site-header${scrolled ? ' scrolled' : ''}`}><div className="wrap header-inner"><Brand />
      <nav className={`primary-nav${open ? ' is-open' : ''}`} id="primary-nav" aria-label="Primary">{NAV.map(([label, href]) => <a href={href} key={label} className={label === active ? 'active' : undefined} aria-current={label === active ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a>)}</nav>
      {showCta && <a className="header-cta about-header-cta" href={ctaHref}>{ctaLabel} <span aria-hidden="true"><Arrow /></span></a>}
      <button ref={menuRef} className="menu-button" type="button" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((value) => !value)}><span /><span /></button>
    </div></header>
  );
}
