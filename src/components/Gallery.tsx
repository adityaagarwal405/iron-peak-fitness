import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/gymData';
import { GalleryItem } from '../types';
import { Maximize2, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Facilities', 'Strength Zone', 'Recovery Spa', 'Group Classes'];

  const filteredItems = activeTab === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  const handleNext = () => {
    if (!selectedItem) return;
    const currentIndex = GALLERY_ITEMS.findIndex((item) => item.id === selectedItem.id);
    const nextIndex = (currentIndex + 1) % GALLERY_ITEMS.length;
    setSelectedItem(GALLERY_ITEMS[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedItem) return;
    const currentIndex = GALLERY_ITEMS.findIndex((item) => item.id === selectedItem.id);
    const prevIndex = (currentIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    setSelectedItem(GALLERY_ITEMS[prevIndex]);
  };

  return (
    <section id="gallery" className="py-24 bg-[#0D0D0F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-orange-500 block mb-3">
            ATMOSPHERE & SANCTUARY
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            Inside Iron Peak Fitness
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Explore our architectural masterpiece engineered specifically for intense training, hyper-recovery, and supreme comfort.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === cat
                    ? 'bg-orange-500 text-black shadow-lg orange-glow-sm'
                    : 'glass-card text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="glass-card rounded-2xl overflow-hidden group cursor-pointer relative h-72 border border-zinc-800/80 hover:border-orange-500/50 transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Tag */}
              <div className="absolute top-4 left-4 glass-card px-3 py-1 rounded-full text-[10px] font-bold text-orange-400 uppercase tracking-widest">
                {item.category}
              </div>

              {/* View Overlay Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                <Maximize2 className="w-4 h-4 text-orange-400" />
              </div>

              {/* Title & Description */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <h3 className="font-display text-2xl font-bold uppercase text-white tracking-wide">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-300 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200">
          
          <button
            onClick={() => setSelectedItem(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full glass-card hover:bg-orange-500 hover:text-black text-white flex items-center justify-center transition-colors z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-card hover:bg-orange-500 hover:text-black text-white flex items-center justify-center transition-colors z-50"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-card hover:bg-orange-500 hover:text-black text-white flex items-center justify-center transition-colors z-50"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-5xl w-full flex flex-col items-center">
            <div className="relative rounded-2xl overflow-hidden max-h-[75vh] w-full flex items-center justify-center bg-zinc-950 border border-zinc-800">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            <div className="mt-6 text-center max-w-2xl">
              <span className="text-xs font-bold text-orange-400 uppercase tracking-widest block mb-1">
                {selectedItem.category}
              </span>
              <h3 className="font-display text-3xl font-bold uppercase text-white">
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-300">
                {selectedItem.description}
              </p>
            </div>
          </div>

        </div>
      )}
    </section>
  );
};
