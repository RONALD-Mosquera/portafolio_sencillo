'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, site } from '@/lib/content';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[var(--background)]/80 backdrop-blur-md border-b border-white/5">
      <nav
        aria-label="Navegación principal"
        className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between"
      >
        <a href="#inicio" className="font-bold text-white tracking-tight">
          {site.shortName}
        </a>

        <ul className="hidden md:flex items-center gap-6 text-sm">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-gray-300 hover:text-[var(--accent)] transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="md:hidden min-h-11 min-w-11 flex items-center justify-center -mr-2 text-white cursor-pointer"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <ul className="md:hidden px-4 pb-4 space-y-1 bg-[var(--background)]/95 border-b border-white/5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-gray-300 hover:text-[var(--accent)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
