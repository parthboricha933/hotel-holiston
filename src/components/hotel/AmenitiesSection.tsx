'use client';

import { useEffect, useRef } from 'react';
import {
  BellRing,
  UserCheck,
  Info,
  Car,
  CircleParking,
  Clock,
  MapPin,
  Zap,
  Wifi,
  Shirt,
  Thermometer,
  Tv,
  CarFront,
  Sparkles,
} from 'lucide-react';

const amenities = [
  { icon: BellRing, label: '24×7 Room Service' },
  { icon: UserCheck, label: 'Professional Staff' },
  { icon: Info, label: 'Concierge Desk' },
  { icon: Car, label: 'Valet Parking' },
  { icon: CircleParking, label: 'Ample Parking' },
  { icon: Clock, label: '24 Hours Front Desk' },
  { icon: MapPin, label: '24 Hours Travel Desk' },
  { icon: Zap, label: '24 Hours Power Backup' },
  { icon: Wifi, label: 'Free Wi-Fi' },
  { icon: Shirt, label: 'Laundry & Dry Cleaning' },
  { icon: Thermometer, label: 'Hot & Cold Water 24/7' },
  { icon: Tv, label: 'LED TV Multi-Channels' },
  { icon: CarFront, label: 'Taxi on Rent' },
  { icon: Sparkles, label: 'Quality Room Amenities' },
];

export default function AmenitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="amenities" ref={sectionRef} className="py-20 md:py-28 bg-maroon-dark relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full border border-gold/10" />
      <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full border border-gold/5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="section-label">What We Offer</span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-white font-serif font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Hotel Amenities
          </h2>
          <div className="section-divider mb-5" />
          <p
            className="text-white/60 max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-jost)' }}
          >
            We provide a comprehensive range of amenities to make your stay
            comfortable and hassle-free.
          </p>
        </div>

        {/* Amenity Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {amenities.map((amenity, index) => (
            <div
              key={amenity.label}
              className="glass-card rounded-xl p-4 text-center reveal"
              style={{ transitionDelay: `${index * 0.05}s` }}
            >
              <amenity.icon className="mx-auto text-gold-light mb-3" size={28} />
              <p
                className="text-white/80 text-xs leading-snug"
                style={{ fontFamily: 'var(--font-jost)' }}
              >
                {amenity.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
