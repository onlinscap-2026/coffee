"use client";

import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, Brain, Sparkles, Smile, Coffee, ChevronRight, Zap, Info } from "lucide-react";

interface HeroProps {
  onShopClick: () => void;
  onQuizClick: () => void;
  onConsultantClick: () => void;
}

export default function Hero({ onShopClick, onQuizClick, onConsultantClick }: HeroProps) {
  const trustBadges = [
    { label: "Organic Ingredients", icon: ShieldCheck, desc: "Pristine, 100% certified" },
    { label: "Zero Crash or Jitters", icon: Zap, desc: "Clean cortisol curves" },
    { label: "Gut Friendly", icon: Smile, desc: "Highly alkaline & nourishing" },
    { label: "Functional Mushrooms", icon: Brain, desc: "1500mg therapeutic dose" },
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center bg-[#FDFBF7] pt-24 pb-16 overflow-hidden border-b border-[#F2EDE4]">
      {/* Decorative organic blob styles */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#F2EDE4]/30 blur-3xl -mr-32 -mt-32 -z-10 animate-pulse" style={{ animationDuration: "12s" }}></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#2A4331]/5 blur-3xl -ml-24 -mb-24 -z-10"></div>

      <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Content text */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#2A4331]/10 border border-[#2A4331]/15 rounded-full text-[#2A4331] text-xs font-semibold uppercase tracking-widest font-mono"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Releasing Acidity, Reintroducing Power
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl xl:text-6xl font-serif font-semibold text-[#2D241E] tracking-tight leading-[1.05]"
          >
            The Smarter Coffee for <br />
            <span className="text-[#2A4331] underline decoration-[#D4AF37] decoration-3 underline-offset-6">Energy, Focus & Wellness</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm md:text-base text-gray-600 max-w-2xl leading-relaxed font-sans"
          >
            Enjoy sustained, crash-free energy, sharper mental focus, immune support, and soothing digestive balance with every delicious roasted cup of XMushroom. Blended with 4 powerful adaptogenic mushrooms.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 pt-2"
          >
            <button
              onClick={onShopClick}
              id="hero-shop-btn"
              className="px-8 py-4 bg-[#2A4331] hover:bg-[#1E3524] text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-md shadow-[#2A4331]/15 hover:shadow-lg hover:transform hover:-translate-y-0.5 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Shop Our Blend <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={onQuizClick}
              id="hero-quiz-btn"
              className="px-8 py-4 bg-[#F2EDE4] hover:bg-[#E4DDD2] text-[#2D241E] border border-[#D4AF37] rounded-xl text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Take Wellness Quiz
            </button>
            <button
              onClick={onConsultantClick}
              id="hero-consultant-btn"
              className="px-6 py-4 border border-[#F2EDE4] hover:bg-white hover:border-[#2D241E] text-[#2D241E] rounded-xl text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Coffee className="w-4 h-4 text-[#2A4331]" /> Consult Advisor
            </button>
          </motion.div>

          {/* Trust badges row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-[#F2EDE4] pt-6 mt-6 shrink-0"
          >
            {trustBadges.map((it, i) => {
              const IconComp = it.icon;
              return (
                <div key={i} className="flex gap-2.5 items-start">
                  <div className="p-1 rounded-md bg-[#2A4331]/5 text-[#2A4331]">
                    <IconComp className="w-4 h-4 shrink-0" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-bold text-gray-900 leading-tight">{it.label}</h5>
                    <p className="text-[9px] text-gray-500 font-sans">{it.desc}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Product Image Area */}
        <div className="lg:col-span-5 relative flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
            className="relative w-full max-w-[400px] aspect-square rounded-2xl overflow-hidden border border-[#F2EDE4] bg-white p-6 shadow-[0_12px_44px_rgba(40,30,20,0.06)] group"
          >
            <div className="absolute inset-0 bg-[#2D241E]/5 scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700"></div>

            <img
              src="/images/xm_coffee_product.jpg"
              alt="XMushroom Coffee Bag"
              className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-103"
              referrerPolicy="no-referrer"
            />

            {/* Float badge */}
            <div className="absolute top-4 right-4 bg-[#2A4331] text-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full font-mono shadow-md">
              Original Blend • Organic
            </div>
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs border border-[#F2EDE4] px-3 py-2 rounded-xl shadow-md text-[10px] font-medium flex items-center gap-1.5 text-gray-600">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping shrink-0" />
              <span>Ships globally within 24 Hrs</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
