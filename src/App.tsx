import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyChooseUs } from './components/WhyChooseUs';
import { MembershipPlans } from './components/MembershipPlans';
import { Trainers } from './components/Trainers';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { ContactSection } from './components/ContactSection';
import { MapSection } from './components/MapSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import { TrialModal } from './components/TrialModal';
import { Footer } from './components/Footer';
import { Plan, Trainer } from './types';

export default function App() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [isAnnualPlan, setIsAnnualPlan] = useState(false);

  const handleOpenTrialModal = () => {
    setSelectedPlan(null);
    setSelectedTrainer(null);
    setTrialModalOpen(true);
  };

  const handleOpenJoinModal = () => {
    setSelectedPlan(null);
    setSelectedTrainer(null);
    setTrialModalOpen(true);
  };

  const handleSelectPlan = (plan: Plan, isAnnual: boolean) => {
    setSelectedPlan(plan);
    setSelectedTrainer(null);
    setIsAnnualPlan(isAnnual);
    setTrialModalOpen(true);
  };

  const handleBookTrainer = (trainer: Trainer) => {
    setSelectedTrainer(trainer);
    setSelectedPlan(null);
    setTrialModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100 font-sans selection:bg-orange-500 selection:text-black">
      {/* Navigation Bar */}
      <Navbar onOpenTrialModal={handleOpenTrialModal} />

      {/* 1. Hero Section */}
      <Hero
        onOpenTrialModal={handleOpenTrialModal}
        onOpenJoinModal={handleOpenJoinModal}
      />

      {/* 2. Why Choose Us */}
      <WhyChooseUs />

      {/* 3. Membership Plans */}
      <MembershipPlans onSelectPlan={handleSelectPlan} />

      {/* 4. Trainers */}
      <Trainers onBookTrainer={handleBookTrainer} />

      {/* 5. Gallery */}
      <Gallery />

      {/* 6. Testimonials */}
      <Testimonials />

      {/* 7. FAQ */}
      <FAQ />

      {/* 8. Contact Section */}
      <ContactSection />

      {/* 9. Google Maps Placeholder */}
      <MapSection />

      {/* 10. Floating WhatsApp Button */}
      <WhatsAppButton />

      {/* 11. Footer */}
      <Footer />

      {/* Modal for Trial / Join / Trainer Bookings */}
      <TrialModal
        isOpen={trialModalOpen}
        onClose={() => setTrialModalOpen(false)}
        selectedPlan={selectedPlan}
        selectedTrainer={selectedTrainer}
        isAnnual={isAnnualPlan}
      />
    </div>
  );
}
