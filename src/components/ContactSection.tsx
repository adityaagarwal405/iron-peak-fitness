import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ShieldCheck } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    goal: 'Muscle Building & Hypertrophy',
    preferredTime: 'Morning (6 AM - 12 PM)',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-orange-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-orange-500 block mb-3">
            GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            Start Your Journey Today
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Have a question or ready to book your private tour? Reach out to our concierge or visit us in person.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Contact Info & Address */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card-orange p-8 rounded-3xl space-y-6 border border-orange-500/30">
              <h3 className="font-display text-2xl font-bold uppercase text-white tracking-wide border-b border-orange-500/20 pb-4">
                Iron Peak Fitness HQ
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center shrink-0 text-orange-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-extrabold text-orange-400 tracking-wider">Physical Address</h4>
                    <p className="text-sm text-zinc-200 mt-0.5 font-medium">
                      742 Grand Peak Boulevard, Suite 100<br />
                      Downtown Financial District, NY 10005
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center shrink-0 text-orange-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-extrabold text-orange-400 tracking-wider">Phone & WhatsApp</h4>
                    <p className="text-sm text-zinc-200 mt-0.5 font-medium">
                      +1 (800) 555-PEAK / +1 (212) 555-0199
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center shrink-0 text-orange-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-extrabold text-orange-400 tracking-wider">Concierge Email</h4>
                    <p className="text-sm text-zinc-200 mt-0.5 font-medium">
                      vip@ironpeakfitness.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center shrink-0 text-orange-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-extrabold text-orange-400 tracking-wider">Operating Hours</h4>
                    <p className="text-sm text-zinc-200 mt-0.5 font-medium">
                      Facility: 24/7/365 Keycard Access<br />
                      Staff & Spa: 5:00 AM - 11:00 PM Daily
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Parking & Valet Box */}
            <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
              <ShieldCheck className="w-8 h-8 text-orange-500 shrink-0" />
              <div>
                <h4 className="text-sm font-bold uppercase text-white">Complimentary Valet & EV Charging</h4>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Members enjoy 3 hours of covered parking with Tesla Superchargers.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Contact / Booking Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-zinc-800">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-display text-3xl font-bold uppercase text-white">
                    Inquiry Received!
                  </h3>
                  <p className="text-zinc-300 max-w-md mx-auto text-sm leading-relaxed">
                    Thank you, <span className="text-orange-400 font-bold">{formData.name}</span>. One of our VIP Fitness Concierges will contact you via phone/WhatsApp within 30 minutes to confirm your private tour.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        goal: 'Muscle Building & Hypertrophy',
                        preferredTime: 'Morning (6 AM - 12 PM)',
                        message: ''
                      });
                    }}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase text-white tracking-wide">
                      Send Us a Message
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      Fill out your details to schedule a trial or ask any question.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase text-zinc-300 mb-2">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-zinc-300 mb-2">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase text-zinc-300 mb-2">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-zinc-300 mb-2">Primary Fitness Goal</label>
                      <select
                        value={formData.goal}
                        onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-sm focus:outline-none focus:border-orange-500 transition-colors"
                      >
                        <option>Muscle Building & Hypertrophy</option>
                        <option>Fat Loss & Recomposition</option>
                        <option>Athletic Performance & Power</option>
                        <option>Recovery & Rehabilitation</option>
                        <option>General Executive Fitness</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-300 mb-2">Message or Tour Requests</label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your fitness targets or preferred tour time..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-black font-extrabold text-sm uppercase tracking-wider hover:brightness-110 transition-all orange-glow flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Sending Inquiry...</span>
                    ) : (
                      <>
                        <span>Submit VIP Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
