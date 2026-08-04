import React, { useState } from 'react';
import { FAQS } from '../data/gymData';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#0D0D0F] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-orange-500 block mb-3">
            EVERYTHING YOU NEED TO KNOW
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Have questions about memberships, free trials, amenities, or operating hours? We have answers.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`glass-card rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen ? 'border-orange-500/50 bg-zinc-900/80 shadow-lg' : 'border-zinc-800/80 hover:border-zinc-700'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="font-display text-lg sm:text-xl font-bold uppercase text-white tracking-wide flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${isOpen ? 'text-orange-500' : 'text-zinc-500'}`} />
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-orange-500 text-black rotate-180' : 'bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-zinc-300 leading-relaxed border-t border-zinc-800/60 animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Unanswered Questions CTA */}
        <div className="mt-12 glass-card p-8 rounded-2xl text-center flex flex-col sm:flex-row items-center justify-between gap-6 border-orange-500/20">
          <div className="text-left">
            <h3 className="font-display text-2xl font-bold uppercase text-white">
              Still Have Questions?
            </h3>
            <p className="text-sm text-zinc-400 mt-1">
              Speak directly with our VIP concierge team or schedule a phone consultation.
            </p>
          </div>
          <a
            href="#contact"
            className="whitespace-nowrap px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-extrabold text-xs uppercase tracking-wider transition-all orange-glow flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Contact Support</span>
          </a>
        </div>

      </div>
    </section>
  );
};
