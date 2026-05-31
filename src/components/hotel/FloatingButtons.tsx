'use client';

import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918238599999?text=Hello%20Hotel%20Holiston%2C%20I%20would%20like%20to%20enquire%20about%20room%20availability."
        target="_blank"
        rel="noopener noreferrer"
        className="float-btn flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={22} />
        <span
          className="hidden sm:inline text-sm font-medium"
          style={{ fontFamily: 'var(--font-jost)' }}
        >
          WhatsApp
        </span>
      </a>

      {/* Call Button */}
      <a
        href="tel:+918238599999"
        className="float-btn flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-white px-5 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105"
        aria-label="Call Hotel Holiston"
      >
        <Phone size={22} />
        <span
          className="hidden sm:inline text-sm font-medium"
          style={{ fontFamily: 'var(--font-jost)' }}
        >
          Call Now
        </span>
      </a>
    </div>
  );
}
