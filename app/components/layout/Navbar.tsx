'use client';

import { useState } from 'react';
import Link from 'next/link';

const navLinks = [
  { name: 'Our Portfolio', href: '#portfolio' },
  { name: 'InCORE', href: '#incore' },
  { name: 'INDsights', href: '#indsights' },
  { name: 'About us', href: '#about' },
  { name: 'Get in Touch', href: '#contact' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="absolute top-14 left-0 right-0 z-50 px-4 md:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <div className="relative flex h-14 items-center justify-between border-b border-white bg-white/30 px-4 backdrop-blur-lg md:rounded-xl md:border md:border-white md:px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <div className="bg-white rounded-full px-4 py-1">
              <span className="text-md font-bold text-[#01295C]">
                indi<span className="text-[#FF6B35]">fly</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-end flex-1 gap-6 ml-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[#01295C] hover:text-[#FF6B35] transition-colors text-sm whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}
            <button className="bg-[#FF6B35] hover:bg-[#e55a2b] text-white rounded-full p-2 transition-colors flex-shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#01295C]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 mx-4 bg-white/95 backdrop-blur rounded-2xl p-4 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block py-2 text-[#01295C] hover:text-[#FF6B35]"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
