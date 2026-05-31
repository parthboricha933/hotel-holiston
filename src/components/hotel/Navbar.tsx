'use client';

import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'navbar-solid' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex flex-col"
              >
                <span
                  className="text-2xl md:text-3xl text-white font-serif font-semibold tracking-wide"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Hotel Holiston
                </span>
                <span
                  className="text-gold-light text-[0.65rem] tracking-[0.25em] uppercase"
                  style={{ fontFamily: 'var(--font-jost)' }}
                >
                  Dwarka, Gujarat
                </span>
              </a>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="text-white/80 hover:text-gold-light text-sm font-medium tracking-wide uppercase transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-jost)' }}
                >
                  {link.label}
                </button>
              ))}
              <a
                href={`https://wa.me/918238599999?text=${encodeURIComponent('Hello Hotel Holiston! I would like to book a room. Please share availability. Thank you!')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
                style={{
                  fontFamily: 'var(--font-jost)',
                  background: 'linear-gradient(135deg, #25D366, #128C7E)',
                  color: '#FFFFFF',
                }}
              >
                <MessageCircle size={16} />
                Book Now
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${menuOpen ? 'active' : ''}`}>
        <button
          className="absolute top-6 right-6 text-white p-2"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <X size={32} />
        </button>
        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleLinkClick(link.href)}
              className="text-white text-2xl font-serif tracking-wide hover:text-gold-light transition-colors duration-300"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              {link.label}
            </button>
          ))}
          <a
            href={`https://wa.me/918238599999?text=${encodeURIComponent('Hello Hotel Holiston! I would like to book a room. Please share availability. Thank you!')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 mt-4 px-8 py-3 rounded-full text-base font-semibold tracking-wide uppercase transition-all duration-300"
            style={{
              fontFamily: 'var(--font-jost)',
              background: 'linear-gradient(135deg, #25D366, #128C7E)',
              color: '#FFFFFF',
            }}
          >
            <MessageCircle size={20} />
            Book Now
          </a>
        </div>
      </div>
    </>
  );
}
