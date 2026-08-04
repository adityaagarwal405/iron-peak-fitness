import React, { useState } from 'react';
import { X, Sparkles, Flame, CheckCircle2, QrCode, ShieldCheck } from 'lucide-react';
import { Plan, Trainer } from '../types';

interface TrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan?: Plan | null;
  selectedTrainer?: Trainer | null;
  isAnnual?: boolean;
}

export const TrialModal: React.FC<TrialModalProps> = ({
  isOpen,
  onClose,
  selectedPlan,
  selectedTrainer,
  isAnnual = false
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    startDate: new Date().toISOString().split('T')[0],
  });

  const [submitted, setSubmitted] = useState(false);
  const [passId] = useState(() => 'IP-' + Math.floor(100000 + Math.random() * 900000));

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      
      <div className="relative max-w-lg w-full glass-card-orange rounded-3xl p-6 sm:p-8 border border-orange-500/40 shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 rounded-full hover:bg-zinc-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
              <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">
                {selectedPlan ? 'MEMBERSHIP REGISTRATION' : selectedTrainer ? '1-ON-1 COACH CONSULTATION' : 'VIP 3-DAY PASS CLAIM'}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
              {selectedPlan ? `Join ${selectedPlan.name}` : selectedTrainer ? `Book ${selectedTrainer.name}` : 'Claim Your 3-Day Free Trial'}
            </h3>

            <p className="text-xs text-zinc-300 mt-1">
              {selectedPlan
                ? `Billed at $${isAnnual ? selectedPlan.priceAnnual : selectedPlan.priceMonthly}/month (${isAnnual ? 'Annually' : 'Monthly'}) with instant access.`
                : 'Experience 72 hours of unrestricted VIP access to all strength zones and recovery spas.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Alexander Sterling"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="alexander@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">Phone Number (For Digital Keypass)</label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">Preferred Start Date</label>
                <input
                  type="date"
                  required
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-black font-extrabold text-sm uppercase tracking-wider hover:brightness-110 transition-all orange-glow cursor-pointer"
                >
                  Generate Digital Pass
                </button>
              </div>

              <p className="text-[10px] text-zinc-400 text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
                <span>No credit card required for 3-Day Free Pass. Instantly active.</span>
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center space-y-5 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-display text-2xl font-bold uppercase text-white">
              VIP Pass Generated!
            </h3>

            {/* Digital Pass Ticket Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-zinc-900 to-black border-2 border-orange-500 text-left relative overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3">
                <span className="font-display text-lg font-bold text-white tracking-wider">
                  IRON PEAK VIP ACCESS
                </span>
                <span className="text-xs font-mono text-orange-400 font-bold">
                  {passId}
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-bold text-white">{formData.name}</p>
                <p className="text-xs text-zinc-400">{formData.email}</p>
                <p className="text-xs text-orange-400 font-medium">
                  Valid for 72 Hours From: {formData.startDate}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-semibold text-zinc-400 uppercase">
                  <QrCode className="w-8 h-8 text-orange-500" />
                  <span>Scan at Front Desk or Mobile Key Scanner</span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-orange-500 text-black font-extrabold text-xs uppercase tracking-wider hover:bg-orange-400 transition-colors"
            >
              Done & Close
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
