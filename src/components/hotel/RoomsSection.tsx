'use client';

import { useEffect, useRef } from 'react';
import { Snowflake, BedDouble, Wifi, Tv, Droplets, Crown, Maximize, Sparkles, UserPlus, MessageCircle } from 'lucide-react';

const rooms = [
  {
    name: 'Deluxe Double Bed AC',
    price: '₹2,500',
    per: 'per night + GST',
    badge: 'Most Popular',
    badgeColor: 'bg-gold text-maroon-dark',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
    features: [
      { icon: Snowflake, label: 'AC' },
      { icon: BedDouble, label: 'Double Bed' },
      { icon: Wifi, label: 'Free Wi-Fi' },
      { icon: Tv, label: 'LED TV' },
      { icon: Droplets, label: 'Hot Water' },
    ],
  },
  {
    name: 'Executive Deluxe Double Bed AC',
    price: '₹3,000',
    per: 'per night + GST',
    badge: 'Premium',
    badgeColor: 'bg-maroon text-white',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
    features: [
      { icon: Snowflake, label: 'AC' },
      { icon: Crown, label: 'Executive Bed' },
      { icon: Wifi, label: 'Free Wi-Fi' },
      { icon: Tv, label: 'LED TV' },
      { icon: Sparkles, label: 'Premium Linen' },
    ],
  },
  {
    name: 'Family Triple Bed AC',
    price: '₹3,500',
    per: 'per night + GST',
    badge: 'Family Choice',
    badgeColor: 'bg-maroon-light text-white',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=600&q=80',
    features: [
      { icon: Snowflake, label: 'AC' },
      { icon: BedDouble, label: '3 Beds' },
      { icon: Wifi, label: 'Free Wi-Fi' },
      { icon: Maximize, label: 'Spacious' },
      { icon: Tv, label: 'LED TV' },
    ],
  },
  {
    name: 'Royal Family Four Bed AC',
    price: '₹4,500',
    per: 'per night + GST',
    badge: 'Royal Suite',
    badgeColor: 'bg-gradient-to-r from-gold to-gold-light text-maroon-dark',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80',
    features: [
      { icon: Snowflake, label: 'AC' },
      { icon: BedDouble, label: '4 Beds' },
      { icon: Wifi, label: 'Free Wi-Fi' },
      { icon: Crown, label: 'Premium' },
      { icon: Maximize, label: 'Large Space' },
    ],
  },
  {
    name: 'Extra Person / Bed',
    price: '₹800',
    per: 'per person + GST',
    badge: 'Add-on',
    badgeColor: 'bg-text-mid text-white',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
    features: [
      { icon: UserPlus, label: 'Extra Mattress' },
      { icon: BedDouble, label: 'Bedding' },
      { icon: Sparkles, label: 'Pillow' },
    ],
  },
];

export default function RoomsSection() {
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
    <section id="rooms" ref={sectionRef} className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="section-label">Accommodation</span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-text-dark font-serif font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Rooms &amp; Tariff
          </h2>
          <div className="section-divider mb-5" />
          <p
            className="text-text-mid max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-jost)' }}
          >
            Choose from our carefully curated selection of rooms, each designed
            for your comfort and convenience.
          </p>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {rooms.map((room, index) => (
            <div
              key={room.name}
              className="room-card bg-white rounded-2xl overflow-hidden shadow-md reveal"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-56">
                <img
                  src={room.image}
                  alt={room.name}
                  className="room-img w-full h-full object-cover"
                />
                {/* Badge */}
                <span
                  className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase ${room.badgeColor}`}
                  style={{ fontFamily: 'var(--font-jost)' }}
                >
                  {room.badge}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="text-xl font-serif font-bold text-text-dark mb-2"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  {room.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span
                    className="text-2xl font-bold text-maroon"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    {room.price}
                  </span>
                  <span
                    className="text-text-light text-sm"
                    style={{ fontFamily: 'var(--font-jost)' }}
                  >
                    {room.per}
                  </span>
                </div>

                {/* Feature pills */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {room.features.map((f) => (
                    <span
                      key={f.label}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream text-text-mid text-xs"
                      style={{ fontFamily: 'var(--font-jost)' }}
                    >
                      <f.icon size={12} className="text-gold" />
                      {f.label}
                    </span>
                  ))}
                </div>

                {/* CTA - WhatsApp Booking */}
                <a
                  href={`https://wa.me/918238599999?text=${encodeURIComponent(`Hello Hotel Holiston!\n\nI would like to book a room:\n\n🏨 Room: ${room.name}\n💰 Price: ${room.price} ${room.per}\n\nPlease share your availability and confirm the booking. Thank you!`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full text-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                  style={{
                    fontFamily: 'var(--font-jost)',
                    background: 'linear-gradient(135deg, #25D366, #128C7E)',
                    color: '#FFFFFF',
                  }}
                >
                  <MessageCircle size={16} />
                  Book via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* GST Note */}
        <div
          className="mt-10 p-4 rounded-xl bg-gold-pale/60 border border-gold/20 text-center"
          style={{ fontFamily: 'var(--font-jost)' }}
        >
          <p className="text-text-mid text-sm">
            <span className="font-semibold text-maroon">Note:</span> All tariffs
            are subject to applicable GST. Prices may vary during peak seasons
            and festivals.
          </p>
        </div>
      </div>
    </section>
  );
}
