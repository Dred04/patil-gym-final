import React from 'react';
import { GYM_DETAILS } from '../data/gymData';
import { Phone, MessageCircle, Navigation, Send } from 'lucide-react';

interface MobileBottomBarProps {
  onOpenEnquiry: () => void;
  onOpenChat?: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ onOpenEnquiry }) => {
  return (
    <div 
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-neutral-950/95 backdrop-blur-xl border-t border-white/[0.08] px-3 py-2 shadow-2xl safe-area-pb"
      style={{ maxHeight: '64px' }}
      role="region"
      aria-label="Quick Mobile Actions"
    >
      <div className="grid grid-cols-4 gap-2 max-w-md mx-auto">
        
        {/* Call CTA */}
        <a
          href={`tel:${GYM_DETAILS.phoneRaw}`}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white active:bg-neutral-800 transition-colors"
          aria-label="Call Gym"
        >
          <Phone className="w-4 h-4 text-amber-400" />
          <span className="text-[10px] font-semibold mt-0.5">Call</span>
        </a>

        {/* WhatsApp CTA */}
        <a
          href={GYM_DETAILS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-emerald-950/70 border border-emerald-800/60 text-emerald-300 hover:text-white active:bg-emerald-900 transition-colors"
          aria-label="WhatsApp Gym"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400" />
          <span className="text-[10px] font-semibold mt-0.5">WhatsApp</span>
        </a>

        {/* Directions CTA */}
        <a
          href={GYM_DETAILS.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white active:bg-neutral-800 transition-colors"
          aria-label="Get Directions on Google Maps"
        >
          <Navigation className="w-4 h-4 text-neutral-300" />
          <span className="text-[10px] font-semibold mt-0.5">Directions</span>
        </a>

        {/* Enquiry Modal */}
        <button
          onClick={onOpenEnquiry}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-amber-500 text-neutral-950 font-bold active:bg-amber-400 shadow-sm transition-transform active:scale-95 cursor-pointer"
          aria-label="Open Membership Enquiry"
        >
          <Send className="w-4 h-4" />
          <span className="text-[10px] uppercase tracking-wider mt-0.5 font-black">Enquire</span>
        </button>

      </div>
    </div>
  );
};

