import React from 'react';
import { Flame, Instagram, Facebook, Youtube, Twitter, ArrowRight, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-zinc-400 border-t border-zinc-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-zinc-900">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 p-0.5">
                <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center">
                  <Flame className="w-5 h-5 text-orange-500" />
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

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              The premier dark luxury health club engineered for unstoppable physical performance, world-class coaching, and hyper-recovery.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-orange-500 hover:text-black text-zinc-300 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-orange-500 hover:text-black text-zinc-300 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-orange-500 hover:text-black text-zinc-300 flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-orange-500 hover:text-black text-zinc-300 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase text-white tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#why-us" className="hover:text-orange-400 transition-colors">Why Iron Peak</a></li>
              <li><a href="#plans" className="hover:text-orange-400 transition-colors">Membership Plans</a></li>
              <li><a href="#trainers" className="hover:text-orange-400 transition-colors">Master Coaches</a></li>
              <li><a href="#gallery" className="hover:text-orange-400 transition-colors">Facility Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-orange-400 transition-colors">Member Transformations</a></li>
              <li><a href="#faq" className="hover:text-orange-400 transition-colors">FAQ & Rules</a></li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase text-white tracking-wider">
              Club Hours
            </h4>
            <div className="space-y-2 text-xs text-zinc-400">
              <p><span className="text-white font-semibold">VIP Member Access:</span> 24 Hours / 7 Days</p>
              <p><span className="text-white font-semibold">Concierge & Front Desk:</span> 5:00 AM - 11:00 PM</p>
              <p><span className="text-white font-semibold">Infrared Spa & Cold Plunge:</span> 6:00 AM - 10:00 PM</p>
              <p><span className="text-white font-semibold">Custom Macro Bar:</span> 6:00 AM - 9:00 PM</p>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase text-white tracking-wider">
              Peak Insider Digest
            </h4>
            <p className="text-xs text-zinc-400">
              Subscribe for exclusive workout programming, nutrition protocols, and priority event passes.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2 pt-1">
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="px-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-extrabold transition-colors"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <p>© {new Date().getFullYear()} Iron Peak Fitness LLC. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Liability Waiver</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
