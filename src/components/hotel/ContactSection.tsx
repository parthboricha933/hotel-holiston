'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';

const roomTypes = [
  'Deluxe Double Bed AC',
  'Executive Deluxe Double Bed AC',
  'Family Triple Bed AC',
  'Royal Family Four Bed AC',
  'Extra Person / Bed',
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    checkIn: '',
    checkOut: '',
    roomType: '',
    message: '',
  });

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

    const elements = sectionRef.current?.querySelectorAll('.reveal-left, .reveal-right, .reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        checkIn: '',
        checkOut: '',
        roomType: '',
        message: '',
      });
    }, 3500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" ref={sectionRef} className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="section-label">Get In Touch</span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-text-dark font-serif font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Contact Us
          </h2>
          <div className="section-divider mb-5" />
          <p
            className="text-text-mid max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-jost)' }}
          >
            Have questions or ready to book? Reach out to us and we&apos;ll get back
            to you promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Contact Info + Map */}
          <div className="reveal-left space-y-6">
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-maroon/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="text-maroon" size={22} />
              </div>
              <div>
                <h4
                  className="text-text-dark font-semibold mb-1"
                  style={{ fontFamily: 'var(--font-jost)' }}
                >
                  Address
                </h4>
                <p
                  className="text-text-mid text-sm"
                  style={{ fontFamily: 'var(--font-jost)' }}
                >
                  Hotel Holiston, Near Dwarkadhish Temple,
                  <br />
                  Dwarka, Gujarat 361335, India
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-maroon/10 flex items-center justify-center flex-shrink-0">
                <Phone className="text-maroon" size={22} />
              </div>
              <div>
                <h4
                  className="text-text-dark font-semibold mb-1"
                  style={{ fontFamily: 'var(--font-jost)' }}
                >
                  Phone
                </h4>
                <p
                  className="text-text-mid text-sm"
                  style={{ fontFamily: 'var(--font-jost)' }}
                >
                  <a href="tel:+918238599999" className="hover:text-maroon transition-colors">
                    +91 82385 99999
                  </a>
                  <br />
                  <a href="tel:+9102892296143" className="hover:text-maroon transition-colors">
                    +91 02892-296143
                  </a>
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-maroon/10 flex items-center justify-center flex-shrink-0">
                <Mail className="text-maroon" size={22} />
              </div>
              <div>
                <h4
                  className="text-text-dark font-semibold mb-1"
                  style={{ fontFamily: 'var(--font-jost)' }}
                >
                  Email
                </h4>
                <a
                  href="mailto:hotelholiston@gmail.com"
                  className="text-text-mid text-sm hover:text-maroon transition-colors"
                  style={{ fontFamily: 'var(--font-jost)' }}
                >
                  hotelholiston@gmail.com
                </a>
              </div>
            </div>

            {/* Google Maps */}
            <div className="rounded-xl overflow-hidden shadow-md mt-4">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14824.697!2d68.9676!3d22.2394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39567d6a1df59cc3%3A0x91e3893f41a5fa67!2sDwarka%2C%20Gujarat%20361335!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Hotel Holiston Location"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="reveal-right">
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-md border border-cream-dark">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle className="text-green-500 mb-4" size={56} />
                  <h3
                    className="text-2xl font-serif font-bold text-text-dark mb-2"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    Thank You!
                  </h3>
                  <p
                    className="text-text-mid text-sm"
                    style={{ fontFamily: 'var(--font-jost)' }}
                  >
                    Your message has been sent successfully. We&apos;ll get back to you
                    shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3
                    className="text-2xl font-serif font-bold text-text-dark mb-6"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    Send Us a Message
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-text-dark text-sm font-medium mb-1.5"
                        style={{ fontFamily: 'var(--font-jost)' }}
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                        className="hotel-input"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-text-dark text-sm font-medium mb-1.5"
                        style={{ fontFamily: 'var(--font-jost)' }}
                      >
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className="hotel-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-text-dark text-sm font-medium mb-1.5"
                      style={{ fontFamily: 'var(--font-jost)' }}
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="hotel-input"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-text-dark text-sm font-medium mb-1.5"
                        style={{ fontFamily: 'var(--font-jost)' }}
                      >
                        Check-In Date
                      </label>
                      <input
                        type="date"
                        name="checkIn"
                        value={formData.checkIn}
                        onChange={handleChange}
                        className="hotel-input"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-text-dark text-sm font-medium mb-1.5"
                        style={{ fontFamily: 'var(--font-jost)' }}
                      >
                        Check-Out Date
                      </label>
                      <input
                        type="date"
                        name="checkOut"
                        value={formData.checkOut}
                        onChange={handleChange}
                        className="hotel-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-text-dark text-sm font-medium mb-1.5"
                      style={{ fontFamily: 'var(--font-jost)' }}
                    >
                      Room Type
                    </label>
                    <select
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      className="hotel-input"
                    >
                      <option value="">Select a room type</option>
                      {roomTypes.map((rt) => (
                        <option key={rt} value={rt}>
                          {rt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      className="block text-text-dark text-sm font-medium mb-1.5"
                      style={{ fontFamily: 'var(--font-jost)' }}
                    >
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Any special requests or questions..."
                      className="hotel-input resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full text-base font-semibold tracking-wide uppercase flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
                    style={{
                      fontFamily: 'var(--font-jost)',
                      background: 'linear-gradient(135deg, #C9A84C, #E4C56A)',
                      color: '#4A0E0E',
                    }}
                  >
                    <Send size={16} />
                    Send Message
                  </button>

                  <p
                    className="text-text-light text-xs text-center"
                    style={{ fontFamily: 'var(--font-jost)' }}
                  >
                    We&apos;ll respond within 2 hours
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
