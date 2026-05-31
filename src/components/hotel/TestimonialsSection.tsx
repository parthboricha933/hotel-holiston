'use client';

import { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Patel',
    place: 'Ahmedabad',
    stars: 5,
    text: 'Our pilgrimage to Dwarka was made truly special by the warmth and comfort of Hotel Holiston. The staff went above and beyond to ensure our needs were met, and the proximity to the Dwarkadhish Temple was a blessing. Highly recommended for all pilgrims!',
    initial: 'R',
  },
  {
    name: 'Priya Sharma',
    place: 'Mumbai',
    stars: 5,
    text: 'We stayed in the family room and it was perfect for our group of five. Spacious, clean, and well-maintained. The kids loved it too! The 24/7 room service was a lifesaver. Will definitely return on our next visit to Dwarka.',
    initial: 'P',
  },
  {
    name: 'Amit Verma',
    place: 'Surat',
    stars: 4,
    text: 'Great value for money! The rooms are comfortable, the Wi-Fi works well, and the staff is courteous. The hotel is very well-maintained and the location is convenient. A solid choice for anyone visiting Dwarka.',
    initial: 'A',
  },
];

export default function TestimonialsSection() {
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
    <section id="testimonials" ref={sectionRef} className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="section-label">Guest Reviews</span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-text-dark font-serif font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            What Our Guests Say
          </h2>
          <div className="section-divider mb-5" />
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, index) => (
            <div
              key={t.name}
              className="testimonial-card bg-white rounded-2xl p-6 lg:p-8 border border-cream-dark shadow-sm reveal"
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              {/* Quote mark */}
              <Quote className="text-gold/30 mb-4" size={36} />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < t.stars ? 'text-gold fill-gold' : 'text-cream-dark'}
                  />
                ))}
              </div>

              {/* Text */}
              <p
                className="text-text-mid text-sm leading-relaxed italic mb-6"
                style={{ fontFamily: 'var(--font-jost)' }}
              >
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-maroon to-maroon-dark flex items-center justify-center">
                  <span
                    className="text-white font-serif font-bold text-lg"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    {t.initial}
                  </span>
                </div>
                <div>
                  <p
                    className="text-text-dark font-semibold text-sm"
                    style={{ fontFamily: 'var(--font-jost)' }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-text-light text-xs"
                    style={{ fontFamily: 'var(--font-jost)' }}
                  >
                    {t.place}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
