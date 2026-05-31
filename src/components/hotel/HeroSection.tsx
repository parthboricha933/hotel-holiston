'use client';

import { ChevronDown, Users, BedDouble, Clock, MessageCircle } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&q=80')`,
        }}
      />
      {/* Dark Maroon Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-dark/90 via-maroon-dark/80 to-maroon-dark/95" />
      {/* SVG Texture Overlay */}
      <div className="absolute inset-0 hero-texture" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="animate-fadeUp">
          <span
            className="inline-block px-5 py-2 rounded-full border border-gold/30 text-gold-light text-xs tracking-[0.2em] uppercase mb-8"
            style={{ fontFamily: 'var(--font-jost)' }}
          >
            Premium Accommodation · Dwarka, Gujarat
          </span>
        </div>

        {/* Heading */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-serif font-bold leading-tight mb-6 animate-fadeUp-delay-1"
          style={{ fontFamily: 'var(--font-cormorant)' }}
        >
          Experience Comfort &amp; Luxury at{' '}
          <span className="text-gold-light">Hotel Holiston</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fadeUp-delay-2"
          style={{ fontFamily: 'var(--font-jost)' }}
        >
          Your perfect retreat in the sacred city of Dwarka — where tradition meets
          modern comfort and every guest is family.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeUp-delay-3">
          <a
            href={`https://wa.me/918238599999?text=${encodeURIComponent('Hello Hotel Holiston! I would like to book a room. Please share your availability. Thank you!')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold tracking-wide uppercase transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30 hover:scale-105"
            style={{
              fontFamily: 'var(--font-jost)',
              background: 'linear-gradient(135deg, #25D366, #128C7E)',
              color: '#FFFFFF',
            }}
          >
            <MessageCircle size={18} />
            Book Now
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 rounded-full text-base font-semibold tracking-wide uppercase border-2 border-white/30 text-white hover:border-gold-light hover:text-gold-light transition-all duration-300"
            style={{ fontFamily: 'var(--font-jost)' }}
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Scroll Indicator - Bottom Left */}
      <div className="absolute bottom-10 left-10 hidden md:flex flex-col items-center gap-3 animate-fadeUp-delay-4">
        <span
          className="text-white/50 text-xs tracking-widest uppercase"
          style={{ fontFamily: 'var(--font-jost)' }}
        >
          Scroll
        </span>
        <div className="w-px h-12 bg-white/20 relative overflow-hidden">
          <div className="w-full h-full bg-gold-light scroll-line" />
        </div>
        <ChevronDown className="text-white/40" size={16} />
      </div>

      {/* Stats - Bottom Right */}
      <div className="absolute bottom-10 right-10 hidden md:flex flex-col gap-4">
        {[
          { icon: Users, value: '500+', label: 'Happy Guests' },
          { icon: BedDouble, value: '5', label: 'Room Types' },
          { icon: Clock, value: '24/7', label: 'Service' },
        ].map((stat) => (
          <div key={stat.label} className="flex items-center gap-3">
            <stat.icon className="text-gold-light" size={18} />
            <div>
              <span
                className="text-white font-serif font-bold text-lg"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                {stat.value}
              </span>
              <span
                className="text-white/50 text-xs ml-2 tracking-wide uppercase"
                style={{ fontFamily: 'var(--font-jost)' }}
              >
                {stat.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
