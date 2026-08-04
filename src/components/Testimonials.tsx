import React from 'react';
import { TESTIMONIALS } from '../data/gymData';
import { Star, Quote, Award, CheckCircle } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-amber-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-orange-500 block mb-3">
            PROVEN RESULTS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            Transformed Lives & Unstoppable Athletes
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Hear from executive leaders, competitive athletes, and members who rewrote their physical capabilities at Iron Peak.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="glass-card rounded-2xl p-8 flex flex-col justify-between hover:border-orange-500/40 transition-all duration-300 relative group"
            >
              <div>
                {/* Quote Icon & Rating */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
                    <Quote className="w-5 h-5 fill-orange-500/20" />
                  </div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <p className="text-zinc-300 text-sm sm:text-base italic leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>

                {/* Achievement Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-500/10 border border-orange-500/30 text-xs font-bold text-orange-400 mb-6">
                  <Award className="w-4 h-4" />
                  <span>Result: {testimonial.achievement}</span>
                </div>
              </div>

              {/* Author Footer */}
              <div className="pt-6 border-t border-zinc-800/80 flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-orange-500/40"
                />
                <div>
                  <h3 className="font-display text-lg font-bold uppercase text-white tracking-wide">
                    {testimonial.name}
                  </h3>
                  <p className="text-xs text-zinc-400">{testimonial.role}</p>
                  <span className="text-[10px] text-orange-400 font-semibold uppercase tracking-wider block mt-0.5">
                    {testimonial.timeframe}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Trust Badges Bar */}
        <div className="mt-16 glass-card p-6 rounded-2xl flex flex-wrap items-center justify-around gap-6 text-center text-xs font-semibold text-zinc-400 uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-orange-500" />
            <span>Verified Member Reviews</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-orange-500" />
            <span>4.9 / 5.0 Rating Across 600+ Google Reviews</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-orange-500" />
            <span>100% InBody Certified Scans</span>
          </div>
        </div>

      </div>
    </section>
  );
};
