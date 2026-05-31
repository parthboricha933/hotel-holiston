'use client';

import { useEffect, useRef } from 'react';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80', label: 'Lobby' },
  { src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80', label: 'Deluxe Room' },
  { src: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&q=80', label: 'Premium Bathroom' },
  { src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80', label: 'Executive Room' },
  { src: 'https://images.unsplash.com/photo-1506059612708-99d6c258160e?w=600&q=80', label: 'Hotel Exterior' },
  { src: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=80', label: 'Reception' },
  { src: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=600&q=80', label: 'Family Room' },
  { src: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80', label: 'Royal Room' },
  { src: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80', label: 'Hotel View' },
];

const heights = ['h-64', 'h-80', 'h-56', 'h-72', 'h-64', 'h-80', 'h-56', 'h-72', 'h-64'];

export default function GallerySection() {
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
    <section id="gallery" ref={sectionRef} className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="section-label">Photo Tour</span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-text-dark font-serif font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Our Gallery
          </h2>
          <div className="section-divider mb-5" />
          <p
            className="text-text-mid max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-jost)' }}
          >
            Take a visual tour of our hotel and discover the spaces that await
            your arrival.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {galleryImages.map((img, index) => (
            <div
              key={img.label}
              className="gallery-item reveal"
              style={{ transitionDelay: `${index * 0.08}s` }}
            >
              <img
                src={img.src}
                alt={img.label}
                className={`w-full ${heights[index]} object-cover`}
              />
              <div className="gallery-overlay">
                <span
                  className="text-white font-serif text-lg tracking-wide"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
