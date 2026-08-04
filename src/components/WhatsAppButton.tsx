import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleWhatsAppClick = () => {
    const phoneNumber = "18005557325";
    const message = encodeURIComponent("Hello Iron Peak Team! I would like to learn more about membership plans and free trial options.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Popover Card */}
      {showTooltip && (
        <div className="mb-3 max-w-xs glass-card-orange p-4 rounded-2xl border border-orange-500/40 shadow-2xl animate-in slide-in-from-bottom-4 duration-300 relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-zinc-400 hover:text-white p-1"
            aria-label="Close message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-bold uppercase text-orange-400 tracking-wider">
              Concierge Online
            </span>
          </div>
          <p className="text-xs text-zinc-200 font-medium leading-relaxed">
            Hey there! 👋 Have questions about joining Iron Peak or booking a free trial? Chat live with us now.
          </p>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={handleWhatsAppClick}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer border-2 border-white/20"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-white/20 group-hover:rotate-12 transition-transform" />
      </button>

    </div>
  );
};
