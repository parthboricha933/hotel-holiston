'use client';

import { useEffect, useRef } from 'react';
import { LogIn, Baby, Receipt } from 'lucide-react';

const infoBlocks = [
  {
    icon: LogIn,
    title: 'Check-In & Check-Out',
    items: [
      'Check-in time: 12:00 PM (Noon)',
      'Check-out time: 11:00 AM',
      'Early check-in subject to availability',
      'Late check-out may incur additional charges',
      'Valid photo ID required at check-in',
    ],
  },
  {
    icon: Baby,
    title: 'Child Policy',
    items: [
      'Children under 5 years stay free',
      'Extra bed for children available on request',
      'Cribs available upon request (subject to availability)',
      'Kids-friendly meals available on order',
      'Special arrangements for families with infants',
    ],
  },
  {
    icon: Receipt,
    title: 'Tariff & GST',
    items: [
      'All room rates are exclusive of GST',
      'GST applicable as per government norms',
      'Rates may vary during peak seasons & festivals',
      'Extra person charge: ₹800 per person per night',
      'Complimentary breakfast included with room tariff',
    ],
  },
];

export default function GuestInfoSection() {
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
    <section className="py-20 md:py-28 bg-maroon relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-maroon-light/10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="section-label">Important Info</span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-white font-serif font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Guest Information
          </h2>
          <div className="section-divider mb-5" />
        </div>

        {/* Info Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {infoBlocks.map((block, index) => (
            <div
              key={block.title}
              className="glass-card rounded-2xl p-6 lg:p-8 reveal"
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
                  <block.icon className="text-gold-light" size={22} />
                </div>
                <h3
                  className="text-xl font-serif font-bold text-white"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  {block.title}
                </h3>
              </div>
              <ul className="space-y-3">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="gold-diamond text-white/70 text-sm leading-relaxed"
                    style={{ fontFamily: 'var(--font-jost)' }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
