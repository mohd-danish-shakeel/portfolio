'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-b from-slate-900/95 to-slate-900/80 backdrop-blur-md border-b border-emerald-500/20">
      <nav className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="font-bold text-2xl bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent hover:from-emerald-300 hover:to-teal-300 transition">
          DANISH SHAKIL
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center">
          <Link href="/" className="text-slate-300 hover:text-emerald-400 transition font-medium">
            Home
          </Link>
          <Link href="/about" className="text-slate-300 hover:text-emerald-400 transition font-medium">
            About
          </Link>
          <Link href="/services" className="text-slate-300 hover:text-emerald-400 transition font-medium">
            Services
          </Link>
          <Link href="/projects" className="text-slate-300 hover:text-emerald-400 transition font-medium">
            Projects
          </Link>
          <Link href="/contact" className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg hover:from-emerald-400 hover:to-emerald-500 transition font-medium shadow-lg shadow-emerald-500/20">
            Free Consultation
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-emerald-400 hover:text-emerald-300 transition"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-emerald-500/20 bg-slate-900/95 backdrop-blur-md">
          <div className="px-6 py-4 space-y-4">
            <Link href="/" className="block text-slate-300 hover:text-emerald-400 transition font-medium" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/about" className="block text-slate-300 hover:text-emerald-400 transition font-medium" onClick={() => setIsOpen(false)}>
              About
            </Link>
            <Link href="/services" className="block text-slate-300 hover:text-emerald-400 transition font-medium" onClick={() => setIsOpen(false)}>
              Services
            </Link>
            <Link href="/projects" className="block text-slate-300 hover:text-emerald-400 transition font-medium" onClick={() => setIsOpen(false)}>
              Projects
            </Link>
            <Link href="/contact" className="block px-6 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg text-center hover:from-emerald-400 hover:to-emerald-500 transition font-medium" onClick={() => setIsOpen(false)}>
              Free Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}