import React, { useState, useEffect } from 'react';
import { Flame, Menu, X, ChevronRight, Phone, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenTrialModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTrialModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Why Us', href: '#why-us' },
    { name: 'Plans', href: '#plans' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 shadow-2xl shadow-black/80'
          : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 p-0.5 orange-glow-sm group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-black/90 rounded-[10px] flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-500 group-hover:text-amber-400 transition-colors" />
              </div>
            </div>
            <div>
              <span className="font-display text-2xl font-bold tracking-wider text-white block leading-none">
                IRON PEAK
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-[0.25em] text-orange-400 block mt-0.5">
                LUXURY FITNESS
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-300 hover:text-orange-400 transition-colors tracking-wide relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact"
              className="text-xs uppercase font-semibold tracking-wider text-zinc-300 hover:text-white px-3 py-2 flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-orange-500" />
              Location Info
            </a>
            <button
              onClick={onOpenTrialModal}
              className="relative group overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 px-5 py-2.5 text-sm font-bold text-black tracking-wide orange-glow hover:brightness-110 transition-all active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                FREE VIP TRIAL
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-white focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-nav border-b border-zinc-800/80 px-4 pt-4 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-zinc-200 hover:bg-orange-500/10 hover:text-orange-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-zinc-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrialModal();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 text-black font-bold text-center tracking-wide orange-glow"
            >
              CLAIM FREE 3-DAY TRIAL
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
