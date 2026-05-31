'use client';

import Loader from '@/components/hotel/Loader';
import Navbar from '@/components/hotel/Navbar';
import HeroSection from '@/components/hotel/HeroSection';
import AboutSection from '@/components/hotel/AboutSection';
import RoomsSection from '@/components/hotel/RoomsSection';
import AmenitiesSection from '@/components/hotel/AmenitiesSection';
import WhyChooseSection from '@/components/hotel/WhyChooseSection';
import GallerySection from '@/components/hotel/GallerySection';
import GuestInfoSection from '@/components/hotel/GuestInfoSection';
import TestimonialsSection from '@/components/hotel/TestimonialsSection';
import ContactSection from '@/components/hotel/ContactSection';
import Footer from '@/components/hotel/Footer';
import FloatingButtons from '@/components/hotel/FloatingButtons';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Loader />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <RoomsSection />
      <AmenitiesSection />
      <WhyChooseSection />
      <GallerySection />
      <GuestInfoSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
