'use client';

import { MapPin, Phone, Mail, Instagram, MessageCircle } from 'lucide-react';

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Rooms & Tariff', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Guest Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const roomTypes = [
  'Deluxe Double Bed AC',
  'Executive Deluxe AC',
  'Family Triple Bed AC',
  'Royal Family Four Bed AC',
  'Extra Person / Bed',
];

export default function Footer() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-maroon-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div>
            <h3
              className="text-2xl font-serif font-bold text-white mb-1"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Hotel Holiston
            </h3>
            <p
              className="text-gold-light text-xs tracking-[0.2em] uppercase mb-5"
              style={{ fontFamily: 'var(--font-jost)' }}
            >
              Dwarka, Gujarat
            </p>
            <p
              className="text-white/60 text-sm leading-relaxed mb-6"
              style={{ fontFamily: 'var(--font-jost)' }}
            >
              Your perfect retreat in the sacred city of Dwarka. Experience
              comfort, luxury, and warm hospitality at Hotel Holiston.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold-light hover:text-gold-light transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://wa.me/918238599999?text=Hello%20Hotel%20Holiston%2C%20I%20would%20like%20to%20enquire%20about%20room%20availability."
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold-light hover:text-gold-light transition-colors duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-lg font-serif font-bold text-white mb-5"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="text-white/60 text-sm hover:text-gold-light transition-colors duration-300"
                    style={{ fontFamily: 'var(--font-jost)' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Room Types */}
          <div>
            <h4
              className="text-lg font-serif font-bold text-white mb-5"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Room Types
            </h4>
            <ul className="space-y-3">
              {roomTypes.map((rt) => (
                <li key={rt}>
                  <button
                    onClick={() => handleClick('#rooms')}
                    className="text-white/60 text-sm hover:text-gold-light transition-colors duration-300"
                    style={{ fontFamily: 'var(--font-jost)' }}
                  >
                    {rt}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4
              className="text-lg font-serif font-bold text-white mb-5"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-gold-light flex-shrink-0 mt-0.5" size={18} />
                <span
                  className="text-white/60 text-sm"
                  style={{ fontFamily: 'var(--font-jost)' }}
                >
                  Near Dwarkadhish Temple, Dwarka, Gujarat 361335
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-gold-light flex-shrink-0 mt-0.5" size={18} />
                <div
                  className="text-white/60 text-sm"
                  style={{ fontFamily: 'var(--font-jost)' }}
                >
                  <a href="tel:+918238599999" className="hover:text-gold-light transition-colors">
                    +91 82385 99999
                  </a>
                  <br />
                  <a href="tel:+9102892296143" className="hover:text-gold-light transition-colors">
                    +91 02892-296143
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-gold-light flex-shrink-0 mt-0.5" size={18} />
                <a
                  href="mailto:hotelholiston@gmail.com"
                  className="text-white/60 text-sm hover:text-gold-light transition-colors"
                  style={{ fontFamily: 'var(--font-jost)' }}
                >
                  hotelholiston@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-white/40 text-sm"
            style={{ fontFamily: 'var(--font-jost)' }}
          >
            © 2025 Hotel Holiston, Dwarka. All rights reserved.
          </p>
          <p
            className="text-white/40 text-sm"
            style={{ fontFamily: 'var(--font-jost)' }}
          >
            Designed with ♥
          </p>
        </div>
      </div>
    </footer>
  );
}
