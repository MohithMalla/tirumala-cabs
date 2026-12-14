import React from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function FloatingActions() {
  return (
    <>
      {/* Floating WhatsApp Button (All viewports) */}
      <a
        href={buildQuickWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with TIRUMALA TIRUPATI CABS"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white font-bold text-sm shadow-xl hover:shadow-2xl transition-all"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Booking</span>
      </a>

      {/* Floating Call Button (Mobile only) */}
      <a
        href={BUSINESS_INFO.telLink}
        aria-label="Call TIRUMALA TIRUPATI CABS"
        className="md:hidden fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-navy-900 hover:bg-royal-700 text-gold-400 font-bold text-sm shadow-xl border border-white/15 transition-all"
      >
        <Phone className="w-4 h-4" />
        <span>Call Now</span>
      </a>
    </>
  );
}
