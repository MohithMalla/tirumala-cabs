import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Wallet,
  Award,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Phone,
} from 'lucide-react';
import BookingForm from '../components/BookingForm';
import { BUSINESS_INFO } from '../data/business';

const TRUST_INDICATORS = [
  { icon: ShieldCheck, label: 'Comfortable Vehicles' },
  { icon: Wallet, label: 'Affordable Pricing' },
  { icon: Award, label: 'Professional Travel Service' },
  { icon: CheckCircle2, label: 'Easy Booking' },
];

export default function HeroSection({ onOpenBooking }) {
  const scrollToFleet = () => {
    const fleetEl = document.getElementById('vehicles');
    if (fleetEl) {
      fleetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative bg-navy-950">
      {/* Cinematic Background */}
      <div className="relative min-h-[calc(100svh-65px)] md:min-h-[calc(100svh-73px)] lg:min-h-[calc(100svh-101px)] flex flex-col justify-between lg:justify-center overflow-hidden">
        {/* Mobile & Tablet Portrait Background (no dark overlay filter) */}
        <img
          src="/images/hero-tirumala-deities-mobile.jpg"
          alt="Sri Venkateswara Swamy with Sridevi and Bhudevi in Tirumala hills"
          className="lg:hidden absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Desktop Widescreen Background: bg.png with 3 deities and open Tirumala hills on left */}
        <img
          src="/images/bg.png"
          alt="Sri Venkateswara Swamy with Sridevi and Bhudevi in Tirumala hills"
          className="hidden lg:block absolute inset-0 w-full h-full object-cover object-[15%_25%] xl:object-[10%_25%]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-10 sm:pt-9 sm:pb-12 lg:py-14 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:max-w-[460px] xl:max-w-[530px] flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-950/40 border border-gold-400/50 text-gold-400 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3.5 lg:mb-4 backdrop-blur-sm">
              <span>Tirupati • Tirumala • South India Travel</span>
            </div>

            <h1 className="font-display text-[22px] min-[360px]:text-[25px] min-[400px]:text-[27px] sm:text-[38px] lg:text-[34px] xl:text-[41px] font-extrabold text-white tracking-tight leading-[1.32] sm:leading-[1.3] lg:leading-[1.28] [text-shadow:0_2px_12px_rgba(6,17,36,0.75)]">
              <span className="whitespace-nowrap">Your Journey to Tirumala</span>
              <br />
              <span className="whitespace-nowrap">Begins with Comfort</span>
            </h1>

            <p className="mt-4 lg:mt-5 text-sm sm:text-base lg:text-[17px] text-white/95 leading-relaxed max-w-md lg:max-w-lg [text-shadow:0_2px_10px_rgba(6,17,36,0.75)]">
              Reliable, Affordable &amp; Comfortable Cab Services for Tirupati, Tirumala Darshan and Outstation Travel.
            </p>

            {/* Open vertical space on mobile & tablet so all 3 deities stay unobstructed in the center */}
            <div className="h-36 sm:h-48 md:h-56 lg:hidden" aria-hidden="true" />

            {/* Primary Hero CTAs */}
            <div className="w-full lg:w-auto mt-0 lg:mt-6 flex flex-col items-start lg:flex-row lg:flex-wrap lg:items-center gap-2.5 lg:gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all"
              >
                <span>Book Your Cab</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={scrollToFleet}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-950/40 hover:bg-navy-950/55 text-white border border-white/40 backdrop-blur-sm font-semibold text-sm sm:text-base shadow-md transition-all"
              >
                <span>Explore Our Fleet</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-royal-600 hover:bg-royal-500 text-white font-semibold text-sm sm:text-base shadow-lg transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Trust Indicators (2x2 grid keeps desktop content cleanly on left hills without overlapping deities) */}
            <div className="w-full mt-6 lg:mt-7 grid grid-cols-2 gap-2.5 sm:gap-3 max-w-md lg:max-w-[440px] xl:max-w-[470px] text-left">
              {TRUST_INDICATORS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-navy-900/80 border border-white/15 backdrop-blur-sm shadow-sm"
                  >
                    <Icon className="w-4 h-4 text-gold-400 shrink-0" />
                    <span className="text-xs font-medium text-slate-100 leading-tight">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Quick Cab Booking Enquiry Panel below full-viewport Hero */}
      <div className="relative z-20 bg-surface-50 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-white rounded-3xl shadow-card-hover border border-slate-200/90 p-5 sm:p-7"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-navy-900">
                  Quick Cab Booking Enquiry
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Enter your travel plan for instant fare confirmation on WhatsApp.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-700 bg-royal-50 px-3 py-1.5 rounded-full self-start sm:self-auto">
                Direct Dispatch: +91 {BUSINESS_INFO.phoneDisplay}
              </span>
            </div>

            <BookingForm compact />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
