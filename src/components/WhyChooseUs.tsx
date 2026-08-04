import React from 'react';
import { Cpu, Dumbbell, Trophy, Snowflake, Key, Utensils, CheckCircle2 } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <Cpu className="w-8 h-8 text-orange-500" />,
      title: 'AI & Biometric Body Tracking',
      description: 'Continuous body composition scans with clinical accuracy. Track real-time skeletal muscle mass, body fat percentage, and metabolic progress.',
    },
    {
      icon: <Dumbbell className="w-8 h-8 text-orange-500" />,
      title: 'Hammer Strength & Eleiko Zones',
      description: 'No waiting lines. Equipped with competition powerlifting platforms, customized mechanical racks, and calibrated steel plates.',
    },
    {
      icon: <Trophy className="w-8 h-8 text-orange-500" />,
      title: 'World-Class Master Coaches',
      description: 'Train alongside IFBB Pros, former Olympic gymnasts, and kinesiology specialists committed to pushing your absolute limits safely.',
    },
    {
      icon: <Snowflake className="w-8 h-8 text-orange-500" />,
      title: 'Cryo & Infrared Recovery Spa',
      description: 'Accelerate muscle repair and eliminate inflammation in our 48°F sub-zero ice baths, full-spectrum infrared saunas, and Hyperice lounges.',
    },
    {
      icon: <Key className="w-8 h-8 text-orange-500" />,
      title: '24/7 Keyless VIP Access',
      description: 'Work out on your terms. Keyless mobile access 365 days a year with round-the-clock security and pristine sanitized facilities.',
    },
    {
      icon: <Utensils className="w-8 h-8 text-orange-500" />,
      title: 'Custom Fuel & Macro Bar',
      description: 'Refuel post-workout with cold-pressed organic juices, macro-calculated protein smoothies, and chef-curated nutrition preps.',
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-orange-500 block mb-3">
            UNMATCHED ADVANTAGES
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            Why Iron Peak Stands Above All Else
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            We tore up the traditional gym model to create an elite athletic environment where cutting-edge technology meets uncompromising luxury.
          </p>
        </div>

        {/* Grid of 6 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-2xl hover:border-orange-500/40 hover:scale-[1.02] transition-all duration-300 group relative flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-black transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold uppercase tracking-wide text-white mb-3 group-hover:text-orange-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/60 flex items-center gap-2 text-xs font-semibold text-orange-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>Included in Peak Access</span>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Highlight Banner */}
        <div className="mt-16 glass-card-orange rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 border border-orange-500/30">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">
              HYGIENE & PRIVACY GUARANTEE
            </span>
            <h3 className="text-2xl sm:text-3xl font-black uppercase text-white">
              Pristine Sanitize Standards & Executive Lockers
            </h3>
            <p className="text-zinc-300 text-sm max-w-2xl">
              Equipped with medical-grade HEPA air filtration, continuous UV sterilization, and spacious private rainfall shower suites stocked with premium organic grooming essentials.
            </p>
          </div>
          <a
            href="#contact"
            className="whitespace-nowrap px-8 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-extrabold uppercase tracking-wide transition-all orange-glow text-sm"
          >
            Schedule Private Tour
          </a>
        </div>

      </div>
    </section>
  );
};
