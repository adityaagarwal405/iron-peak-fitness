import React, { useState } from 'react';
import { MapPin, Navigation, Compass, Layers, ExternalLink } from 'lucide-react';

export const MapSection: React.FC = () => {
  const [mapType, setMapType] = useState<'dark' | 'satellite' | 'terrain'>('dark');

  return (
    <section className="py-16 bg-[#0D0D0F] relative overflow-hidden border-t border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-orange-500 block mb-2">
              LOCATION & DIRECTIONS
            </span>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
              Find Iron Peak Fitness
            </h2>
          </div>

          {/* Map Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMapType('dark')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                mapType === 'dark' ? 'bg-orange-500 text-black' : 'bg-zinc-900 text-zinc-400 hover:text-white'
              }`}
            >
              Dark Map
            </button>
            <button
              onClick={() => setMapType('satellite')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                mapType === 'satellite' ? 'bg-orange-500 text-black' : 'bg-zinc-900 text-zinc-400 hover:text-white'
              }`}
            >
              Satellite
            </button>
            <button
              onClick={() => setMapType('terrain')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                mapType === 'terrain' ? 'bg-orange-500 text-black' : 'bg-zinc-900 text-zinc-400 hover:text-white'
              }`}
            >
              Terrain
            </button>
          </div>
        </div>

        {/* Map Canvas Placeholder */}
        <div className="relative w-full h-[450px] rounded-3xl overflow-hidden border border-zinc-800 group shadow-2xl">
          
          {/* Simulated Dark Map Background */}
          <div className={`absolute inset-0 transition-all duration-500 ${
            mapType === 'satellite' 
              ? 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-900 to-black contrast-125' 
              : mapType === 'terrain'
              ? 'bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950'
              : 'bg-[#0F1218]'
          }`}>
            
            {/* Grid Vector Roads Mock */}
            <svg className="w-full h-full opacity-20 stroke-zinc-600" width="100%" height="100%">
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" strokeWidth="1" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
              {/* Simulated Main Highway Lines */}
              <line x1="0" y1="200" x2="100%" y2="220" stroke="#f97316" strokeWidth="3" opacity="0.6" />
              <line x1="300" y1="0" x2="350" y2="100%" stroke="#eab308" strokeWidth="2.5" opacity="0.4" />
            </svg>
          </div>

          {/* Interactive Map Pin Marker */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer">
            <div className="relative">
              <div className="w-14 h-14 rounded-full bg-orange-500/20 animate-ping absolute inset-0" />
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 border-2 border-white flex items-center justify-center text-black font-black shadow-2xl orange-glow">
                <MapPin className="w-7 h-7 fill-black" />
              </div>
            </div>
            
            <div className="mt-3 glass-card-orange px-4 py-2 rounded-xl text-center border border-orange-500/40 shadow-2xl">
              <span className="font-display text-sm font-bold uppercase text-white block">
                IRON PEAK FITNESS HQ
              </span>
              <span className="text-[10px] text-orange-400 font-semibold tracking-wider block">
                742 Grand Peak Blvd, Suite 100
              </span>
            </div>
          </div>

          {/* Floating Overlay Info Card */}
          <div className="absolute bottom-6 left-6 max-w-sm glass-card p-5 rounded-2xl border border-zinc-700 hidden sm:block shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3">
              <span className="text-xs font-bold text-orange-400 uppercase tracking-widest flex items-center gap-1.5">
                <Compass className="w-4 h-4" />
                Live GPS Coordinates
              </span>
              <span className="text-[10px] text-zinc-400">40.7128° N, 74.0060° W</span>
            </div>
            <p className="text-xs text-zinc-300">
              Conveniently located 2 minutes off Downtown Highway Exit 14B. Adjacent to Wall Street Financial Center.
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
