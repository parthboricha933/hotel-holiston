'use client';

import { useEffect, useRef } from 'react';
import { MapPin, Users, Clock, Wifi, Maximize, Shield } from 'lucide-react';

const reasons = [
  {
    icon: MapPin,
    title: 'Prime Location',
    description: 'Located in the heart of Dwarka, just minutes from the sacred Dwarkadhish Temple and major attractions.',
  },
  {
    icon: Users,
    title: 'Family Friendly',
    description: 'Spacious family rooms and thoughtful amenities designed to accommodate guests of all ages comfortably.',
  },
  {
    icon: Clock,
    title: '24×7 Services',
    description: 'Round-the-clock room service, front desk, and travel assistance to cater to your every need.',
  },
  {
    icon: Wifi,
    title: 'Free High-Speed Wi-Fi',
    description: 'Stay connected with complimentary high-speed internet access throughout the hotel premises.',
  },
  {
    icon: Maximize,
    title: 'Spacious Rooms',
    description: 'Generously proportioned rooms with modern furnishings and ample space for a relaxing stay.',
  },
  {
    icon: Shield,
    title: 'Secure Parking',
    description: 'Safe and ample parking space for your vehicles with 24-hour security surveillance.',
  },
];

export default function WhyChooseSection() {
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
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="section-label">Why Us</span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-text-dark font-serif font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Why Choose Hotel Holiston
          </h2>
          <div className="section-divider mb-5" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="why-card bg-white rounded-2xl p-6 border border-cream-dark shadow-sm reveal"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-maroon/10 flex items-center justify-center mb-5">
                <reason.icon className="text-maroon" size={26} />
              </div>
              <h3
                className="text-xl font-serif font-bold text-text-dark mb-3"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                {reason.title}
              </h3>
              <p
                className="text-text-mid text-sm leading-relaxed"
                style={{ fontFamily: 'var(--font-jost)' }}
              >
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
