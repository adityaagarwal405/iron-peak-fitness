import React from 'react';
import { TRAINERS } from '../data/gymData';
import { Instagram, Twitter, Linkedin, Award, Dumbbell, Calendar } from 'lucide-react';
import { Trainer } from '../types';

interface TrainersProps {
  onBookTrainer: (trainer: Trainer) => void;
}

export const Trainers: React.FC<TrainersProps> = ({ onBookTrainer }) => {
  return (
    <section id="trainers" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-orange-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-orange-500 block mb-3">
            THE PEAK STAFF
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            Meet Your Master Coaches
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            World champions, elite sport scientists, and dedicated mentors ready to refine your form, mindset, and performance.
          </p>
        </div>

        {/* 4 Trainer Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRAINERS.map((trainer) => (
            <div
              key={trainer.id}
              className="glass-card rounded-2xl overflow-hidden group hover:border-orange-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Trainer Image Container */}
                <div className="relative h-80 overflow-hidden bg-zinc-900">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 filter contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                  
                  {/* Experience Badge */}
                  <div className="absolute top-4 left-4 glass-card px-3 py-1 rounded-full text-[11px] font-bold text-orange-400 border-orange-500/30 flex items-center gap-1.5 shadow-md">
                    <Award className="w-3.5 h-3.5" />
                    <span>{trainer.experience}</span>
                  </div>

                  {/* Social Handles Overlay */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={trainer.socials.instagram}
                      className="w-8 h-8 rounded-full bg-black/80 hover:bg-orange-500 hover:text-black text-white flex items-center justify-center transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a
                      href={trainer.socials.twitter}
                      className="w-8 h-8 rounded-full bg-black/80 hover:bg-orange-500 hover:text-black text-white flex items-center justify-center transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a
                      href={trainer.socials.linkedin}
                      className="w-8 h-8 rounded-full bg-black/80 hover:bg-orange-500 hover:text-black text-white flex items-center justify-center transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Trainer Information */}
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold uppercase text-white tracking-wide group-hover:text-orange-400 transition-colors">
                    {trainer.name}
                  </h3>
                  <p className="text-xs font-semibold text-orange-500 uppercase tracking-wider mt-1">
                    {trainer.role}
                  </p>

                  <p className="mt-3 text-xs text-zinc-400 line-clamp-3 leading-relaxed">
                    {trainer.bio}
                  </p>

                  {/* Specialties Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {trainer.specialties.map((spec, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-semibold text-zinc-300"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Book 1-on-1 Consultation */}
              <div className="p-6 pt-0 mt-auto">
                <button
                  onClick={() => onBookTrainer(trainer)}
                  className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-orange-500 hover:text-black border border-zinc-800 hover:border-orange-500 text-zinc-200 text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book PT Consultation</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
