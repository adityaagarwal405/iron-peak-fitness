import React from 'react';
import { ArrowRight, Flame, Shield, Award, Users, Clock, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenTrialModal: () => void;
  onOpenJoinModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTrialModal, onOpenJoinModal }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-black">
      {/* Background Image with Dark Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2000&auto=format&fit=crop"
          alt="Iron Peak Fitness Arena"
          className="w-full h-full object-cover object-center scale-105 filter brightness-50 contrast-125"
        />
        {/* Dark radial glow and gradient mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-transparent to-black/90" />
        {/* Orange ambient light glow spheres */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-orange-600/20 blur-[140px] pointer-events-none rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-orange-500/30 text-xs sm:text-sm font-semibold tracking-wider text-orange-400 mb-6 uppercase shadow-lg animate-pulse">
          <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
          <span>The Gold Standard of Luxury Fitness</span>
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
        </div>

        {/* Hero Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white max-w-5xl leading-[0.95] drop-shadow-2xl">
          Transform Your Body.{' '}
          <span className="orange-gradient-text block mt-1">
            Transform Your Future.
          </span>
        </h1>

        {/* Hero Subheading */}
        <p className="mt-6 text-lg sm:text-xl md:text-2xl text-zinc-300 max-w-3xl font-light leading-relaxed">
          Step into a high-performance sanctuary engineered for excellence. State-of-the-art Hammer Strength equipment, Olympic trainers, sub-zero cold plunge spas, and bespoke biometric coaching.
        </p>

        {/* Call to Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenJoinModal}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-black font-extrabold text-base uppercase tracking-wider orange-glow hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>JOIN IRON PEAK NOW</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </button>

          <button
            onClick={onOpenTrialModal}
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass-card hover:bg-zinc-800/80 text-white font-bold text-base uppercase tracking-wider border-zinc-700 hover:border-orange-500/50 hover:text-orange-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-orange-400" />
            <span>CLAIM 3-DAY FREE TRIAL</span>
          </button>
        </div>

        {/* Trust Badges Bar */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 w-full max-w-4xl pt-8 border-t border-zinc-800/80">
          <div className="glass-card p-4 rounded-2xl flex flex-col items-center text-center">
            <Clock className="w-6 h-6 text-orange-500 mb-2" />
            <span className="font-display text-2xl font-bold text-white">24 / 7 / 365</span>
            <span className="text-xs text-zinc-400 uppercase tracking-wider">VIP Keycard Access</span>
          </div>

          <div className="glass-card p-4 rounded-2xl flex flex-col items-center text-center">
            <Users className="w-6 h-6 text-orange-500 mb-2" />
            <span className="font-display text-2xl font-bold text-white">5,000+</span>
            <span className="text-xs text-zinc-400 uppercase tracking-wider">Active Members</span>
          </div>

          <div className="glass-card p-4 rounded-2xl flex flex-col items-center text-center">
            <Award className="w-6 h-6 text-orange-500 mb-2" />
            <span className="font-display text-2xl font-bold text-white">15+ ELITE</span>
            <span className="text-xs text-zinc-400 uppercase tracking-wider">Master Coaches</span>
          </div>

          <div className="glass-card p-4 rounded-2xl flex flex-col items-center text-center">
            <Shield className="w-6 h-6 text-orange-500 mb-2" />
            <span className="font-display text-2xl font-bold text-white">99.4%</span>
            <span className="text-xs text-zinc-400 uppercase tracking-wider">Goal Success Rate</span>
          </div>
        </div>

      </div>
    </section>
  );
};
