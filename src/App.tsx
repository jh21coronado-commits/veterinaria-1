/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutClinicSection } from './components/AboutClinicSection';
import { BookingSection } from './components/BookingSection';
import { EmergencyModal } from './components/EmergencyModal';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrustPillars } from './components/TrustPillars';
import { WaveDivider } from './components/WaveDivider';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { CLINIC_SERVICES } from './data/clinicData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(CLINIC_SERVICES[0].title);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);

  const handleSelectServiceForBooking = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const target = document.getElementById('agendar');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar onOpenEmergencyModal={() => setEmergencyModalOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <WaveDivider variant="surface-to-ice" />
        <TrustPillars />
        <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
        <WaveDivider variant="ice-to-surface-a" />
        <AboutClinicSection />
        <WaveDivider variant="surface-to-ice-b" />
        <GallerySection />
        <WaveDivider variant="ice-to-surface-b" />
        <BookingSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        <TestimonialsSection />
        <WaveDivider variant="ice-to-surface-a" />
        <LocationSection />
      </main>

      <Footer />
      <WhatsAppFloatingButton />
      <EmergencyModal
        isOpen={emergencyModalOpen}
        onClose={() => setEmergencyModalOpen(false)}
      />
    </div>
  );
}
