import React, { useState } from 'react';
import { MEMBERSHIP_PLANS } from '../data/gymData';
import { Check, Sparkles, Shield, Flame } from 'lucide-react';
import { Plan } from '../types';

interface MembershipPlansProps {
  onSelectPlan: (plan: Plan, isAnnual: boolean) => void;
}

export const MembershipPlans: React.FC<MembershipPlansProps> = ({ onSelectPlan }) => {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="plans" className="py-24 bg-[#0D0D0F] relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-orange-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-orange-500 block mb-3">
            MEMBERSHIP TIERS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            Invest In Your Transformation
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Choose the membership level tailored to your fitness vision. No hidden fees, cancel anytime transparency.
          </p>

          {/* Monthly / Annual Toggle Switch */}
          <div className="mt-8 inline-flex items-center gap-3 p-1.5 rounded-full bg-zinc-900 border border-zinc-800">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                !isAnnual
                  ? 'bg-orange-500 text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                isAnnual
                  ? 'bg-orange-500 text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="bg-black/80 text-orange-400 text-[10px] px-2 py-0.5 rounded-full font-extrabold">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Membership Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const price = isAnnual ? plan.priceAnnual : plan.priceMonthly;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'glass-card-orange border-2 border-orange-500 orange-glow scale-105 z-20'
                    : 'glass-card border border-zinc-800 hover:border-zinc-700 z-10'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-black text-xs font-black uppercase tracking-widest flex items-center gap-1.5 shadow-lg">
                    <Sparkles className="w-3.5 h-3.5 fill-black" />
                    <span>MOST POPULAR CHOICE</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-bold uppercase text-white tracking-wider">
                      {plan.name}
                    </h3>
                    {plan.popular && <Flame className="w-6 h-6 text-orange-500 fill-orange-500" />}
                  </div>

                  <p className="mt-2 text-xs text-zinc-400 min-h-[36px]">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mt-6 flex items-baseline gap-1 border-b border-zinc-800 pb-6">
                    <span className="text-2xl font-bold text-orange-500">$</span>
                    <span className="text-5xl font-extrabold text-white font-display">
                      {price}
                    </span>
                    <span className="text-xs text-zinc-400 font-medium">/ month</span>
                    {isAnnual && (
                      <span className="ml-auto text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-2 py-1 rounded-md">
                        Billed Annually
                      </span>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="mt-6 space-y-3.5">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300">
                        <div className="w-5 h-5 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-orange-400" />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="mt-8 pt-6 border-t border-zinc-800/60">
                  <button
                    onClick={() => onSelectPlan(plan, isAnnual)}
                    className={`w-full py-4 rounded-xl font-extrabold text-sm uppercase tracking-wider transition-all cursor-pointer ${
                      plan.popular
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-black hover:brightness-110 orange-glow'
                        : 'bg-zinc-800 hover:bg-orange-500 text-white hover:text-black border border-zinc-700 hover:border-orange-500'
                    }`}
                  >
                    {plan.ctaText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 text-center flex items-center justify-center gap-2 text-xs text-zinc-400">
          <Shield className="w-4 h-4 text-orange-500" />
          <span>All plans backed by our 100% Satisfaction Guarantee. No long-term lock-in required.</span>
        </div>

      </div>
    </section>
  );
};
