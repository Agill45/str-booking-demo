'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/properties', label: 'Properties' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-light/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* ── Replace with your logo ── */}
        <Link href="/" onClick={() => setOpen(false)} className="font-heading text-xl tracking-tight text-charcoal">
          <span className="font-bold">Your</span>
          <span className="font-medium">Brand</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-7">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-xs font-heading font-medium uppercase tracking-widest hover:text-accent transition-colors"
              style={{ color: 'rgba(45,55,72,0.5)' }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/properties"
            className="btn-primary text-xs px-5 py-2.5"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-charcoal"
          aria-label="Menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-light border-t border-warm px-6 py-5 space-y-1">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block font-sans font-medium py-3 border-b border-warm/50 hover:text-accent transition-colors"
              style={{ color: 'rgba(45,55,72,0.75)' }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/properties"
            onClick={() => setOpen(false)}
            className="btn-primary block text-center mt-2"
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
}
