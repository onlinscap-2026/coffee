"use client";

import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, Brain, Heart, Smile, Zap, Dumbbell, Sparkles } from "lucide-react";

export default function Benefits() {
  const benefitsList = [
    {
      title: "Energy Without Jitters",
      desc: "Clean organic energy channels without the cortisol-spiking caffeine shakes.",
      icon: Zap,
      detail: "Formulated to release caffeine slowly in the bloodstream using adaptogenic buffering."
    },
    {
      title: "Better Focus",
      desc: "Stimulate myelination and Nerve Growth Factor (NGF) for effortless executive work.",
      icon: Brain,
      detail: "Powered by scientific quality Lion's Mane fruiting bodies."
    },
    {
      title: "Immune Support",
      desc: "Raise antioxidants, superoxide dismutase (SOD), protecting cell layers daily.",
      icon: ShieldCheck,
      detail: "Packed with active beta-glucans from tree-harvested Siberian Chaga."
    },
    {
      title: "Gut Health",
      desc: "Soothes digestion, prevents the high stomach acidity of traditional coffee.",
      icon: Smile,
      detail: "Highly alkaline properties soothe mucosal lining systems."
    },
    {
      title: "Reduced Stress",
      desc: "Helps rebalance overstimulated adrenal systems under physical or mental tension.",
      icon: Heart,
      detail: "Red Reishi triterpenes quiet active racing adrenaline impulses."
    },
    {
      title: "Daily Wellness",
      desc: "Nourishes systemic cellular repair and helps maintain stable physical stamina.",
      icon: Dumbbell,
      detail: "Full spectrum Cordyceps maximizes oxygen uptake."
    }
  ];

  return (
    <section id="benefits-section" className="py-20 bg-[#FDFBF7] border-b border-[#F2EDE4]">
      <div className="w-full max-w-7xl mx-auto px-6 space-y-12 text-center">
        <div className="space-y-3 max-w-2xl mx-auto">
          <span className="text-[10px] bg-[#2A4331]/10 border border-[#2A4331]/15 text-[#2A4331] px-3.5 py-1 rounded-full uppercase tracking-widest font-mono font-bold inline-block animate-pulse">
            Sustained Healing
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[#2D241E] tracking-tight">
            How Your Body Transforms Every Morning
          </h2>
          <p className="text-xs text-gray-500 max-w-lg mx-auto">
            Swap ordinary single-source coffee for an adaptogenic super-shield that supports cognitive, endocrine, and digestive pathways.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefitsList.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-6 border border-[#F2EDE4] rounded-2xl bg-[#F9F7F2] hover:bg-white text-left shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between h-64 relative group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#2A4331]/3 rounded-full -mr-4 -mt-4 transition-all group-hover:scale-150"></div>
                
                <div className="space-y-4">
                  <div className="p-2.5 bg-[#F2EDE4] text-[#2A4331] rounded-xl inline-block group-hover:bg-[#2A4331] group-hover:text-[#FDFBF7] transition-colors shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#2D241E]">{benefit.title}</h4>
                    <p className="text-xs text-gray-500 mt-1 lines-clamp-3 leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>
                </div>

                <div className="text-[10px] text-[#D4AF37] font-mono uppercase tracking-wider font-semibold border-t border-gray-100/80 pt-3 mt-4">
                  {benefit.detail}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
