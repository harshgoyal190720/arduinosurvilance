'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'System', href: '#system' },
  { label: 'Components', href: '#components' },
  { label: 'Live Demo', href: '#live-sim' },
  { label: 'Code', href: '#code' },
  { label: 'Team', href: '#team' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      const handleScroll = () => setMenuOpen(false);
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/90 backdrop-blur-xl border-b border-border/50 py-3' :'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <AppLogo
            size={32}
            iconName="CpuChipIcon"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />
          <span className="font-extrabold text-base tracking-tight text-foreground hidden sm:block">
            Arduino<span className="text-primary">Surveillance</span>
          </span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks?.map((link) => (
            <a
              key={link?.href}
              href={link?.href}
              className="text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              {link?.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <span className="text-xs font-mono text-neon-green">ONLINE</span>
          </div>
          <a
            href="#live-sim"
            className="px-5 py-2 rounded-lg border border-primary/40 text-primary text-xs font-bold uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            Live Demo
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>
      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-border/50">
          <nav className="flex flex-col px-6 py-4 gap-1">
            {navLinks?.map((link) => (
              <a
                key={link?.href}
                href={link?.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors border-b border-border/30 last:border-0"
              >
                {link?.label}
              </a>
            ))}
            <a
              href="#live-sim"
              onClick={() => setMenuOpen(false)}
              className="mt-3 py-3 text-center rounded-lg border border-primary/40 text-primary text-sm font-bold"
            >
              Live Demo
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}