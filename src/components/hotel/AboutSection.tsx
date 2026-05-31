'use client';

import { useEffect, useRef } from 'react';
import { MapPin, Users, Heart, ShieldCheck } from 'lucide-react';

const features = [
  { icon: MapPin, label: 'Prime Location' },
  { icon: Users, label: 'Family Friendly' },
  { icon: Heart, label: 'Pilgrim Friendly' },
  { icon: ShieldCheck, label: 'Quality Assured' },
];

export default function AboutSection() {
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
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal-left, .reveal-right');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="reveal-left relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80"
                alt="Hotel Holiston Reception"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>
            {/* Badge overlay */}
            <div
              className="absolute -bottom-6 -right-4 md:right-8 bg-gradient-to-br from-maroon to-maroon-dark text-white px-6 py-4 rounded-2xl shadow-xl"
            >
              <div
                className="text-3xl font-serif font-bold text-gold-light"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                100%
              </div>
              <div
                className="text-xs tracking-wide uppercase text-white/80"
                style={{ fontFamily: 'var(--font-jost)' }}
              >
                Guest Satisfaction
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="reveal-right">
            <span className="section-label">Our Story</span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl text-text-dark font-serif font-bold mt-3 mb-4"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              A Sanctuary of Comfort in Sacred Dwarka
            </h2>
            <div className="section-divider !mx-0 mb-6" />

            <p
              className="text-text-mid leading-relaxed mb-4"
              style={{ fontFamily: 'var(--font-jost)' }}
            >
              Nestled in the heart of Dwarka, one of India&apos;s most sacred cities,
              Hotel Holiston offers a perfect blend of traditional hospitality and
              modern comfort. Our hotel stands as a beacon of warmth for pilgrims
              and travelers alike, providing a serene retreat after a day of
              spiritual exploration.
            </p>
            <p
              className="text-text-mid leading-relaxed mb-4"
              style={{ fontFamily: 'var(--font-jost)' }}
            >
              With meticulously designed rooms, round-the-clock services, and a team
              dedicated to your well-being, we ensure every moment of your stay is
              memorable. Whether you&apos;re here for the sacred Dwarkadhish Temple or
              the pristine beaches, we make you feel at home.
            </p>
            <p
              className="text-text-mid leading-relaxed mb-8"
              style={{ fontFamily: 'var(--font-jost)' }}
            >
              Our commitment to excellence has made us the preferred choice for
              families, couples, and solo travelers visiting Dwarka. Experience
              the difference that genuine care makes.
            </p>

            {/* Feature badges */}
            <div className="flex flex-wrap gap-3">
              {features.map((f) => (
                <div key={f.label} className="feature-badge">
                  <f.icon size={14} className="text-gold" />
                  {f.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
