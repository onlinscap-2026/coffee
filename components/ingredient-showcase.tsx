"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Brain, Heart, Sparkles, Shield, Orbit, Eye, RefreshCw } from "lucide-react";

export default function IngredientShowcase() {
  const [activeTab, setActiveTab] = useState(0);

  const keyIngredients = [
    {
      name: "Lion's Mane",
      scientific: "Hericium erinaceus",
      image: "/images/lions_mane.jpg",
      focusIcon: Brain,
      benefitShort: "Pristine focus, task endurance, and cellular brain protection.",
      scienceText: "Contains hericenones and erinacines, bioactive compounds that cross the blood-brain barrier which stimulate Nerve Growth Factor (NGF) synthesis. This supports myelin sheath building and aids neuroplasticity for rapid study and problem-solving.",
      prosList: ["Stimulate NGF release", "Clears afternoon brain fog", "Shields neural connections"],
      color: "border-[#ece0d1] bg-amber-50"
    },
    {
      name: "Organic Chaga",
      scientific: "Inonotus obliquus",
      image: "/images/chaga.jpg",
      focusIcon: Shield,
      benefitShort: "Cell longevity, highly alkaline gut lining nourishment.",
      scienceText: "Revered as the 'King of Mushrooms' and loaded with melanin, superoxide dismutase (SOD), and beta-glucans. It acts as a shield, neutralizing free-radicals, reducing gut acidity, and reinforcing the gastrointestinal lining.",
      prosList: ["Rich in SOD antioxidants", "Balances gastro pH", "Regulates immunological cells"],
      color: "border-[#e0ceb8] bg-orange-50"
    },
    {
      name: "Cordyceps",
      scientific: "Cordyceps militaris",
      image: "/images/cordyceps.jpg",
      focusIcon: Orbit,
      benefitShort: "Sustained physical energy, cardiorespiratory respiration levels.",
      scienceText: "Promotes the production of adenosine triphosphate (ATP) in cells, which is the primary source of cellular energy. Extends aerobic threshold, improves oxygen metabolism efficiency, and speeds recovery times for athletes or thinkers.",
      prosList: ["Accelerates cellular ATP", "Enhances VO2 max capacity", "No vascular narrowing / crashes"],
      color: "border-[#ecd9c6] bg-yellow-50"
    },
    {
      name: "Reishi",
      scientific: "Ganoderma lucidum",
      image: "/images/reishi.jpg",
      focusIcon: Heart,
      benefitShort: "Nervous calm, cortisol balancing, and deep sleep cycles.",
      scienceText: "Termed the 'Mushroom of Immortality' containing triterpenes that model nervous response. It works as an adaptogen to soothe overactive adrenal glands, lower heavy stress, and gently steady heart rate and blood pressure.",
      prosList: ["Balances high cortisol levels", "Soothes central motor nerves", "Stimulates restorative sleep stage"],
      color: "border-[#ece0d1] bg-rose-50"
    },
  ];

  return (
    <section id="ingredients-showcase" className="py-20 bg-[#F9F7F2] border-b border-[#F2EDE4]">
      <div className="w-full max-w-7xl mx-auto px-6 text-center space-y-12">
        <div className="space-y-3 max-w-2xl mx-auto">
          <span className="text-[10px] bg-[#2A4331]/10 border border-[#2A4331]/15 text-[#2A4331] px-3.5 py-1 rounded-full uppercase tracking-widest font-mono font-bold inline-block">
            Science & Purity
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[#2D241E] tracking-tight">
            Four Mastermind Adaptogens
          </h2>
          <p className="text-xs text-gray-500 max-w-lg mx-auto">
            Each single serving contains 1,500mg of highly-concentrated, organic, hot-water extracted mushroom fruiting bodies.
          </p>
        </div>

        {/* Tab Header Selector */}
        <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto border-b border-[#F2EDE4]/60 pb-4">
          {keyIngredients.map((item, id) => {
            const Selected = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all relative cursor-pointer ${
                  Selected
                    ? "bg-[#2A4331] text-white shadow-md shadow-[#2A4331]/10"
                    : "text-[#2D241E] border border-[#F2EDE4] hover:bg-white"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Active Ingredient Content */}
        <div className="max-w-4xl mx-auto bg-white border border-[#F2EDE4] rounded-2xl p-6 md:p-10 shadow-[0_4px_30px_rgba(40,30,20,0.03)] text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
            >
              {/* Product illustration */}
              <div className="relative group flex justify-center">
                <div className="relative w-72 h-72 rounded-xl overflow-hidden border border-[#F2EDE4] bg-[#FDFBF7] shadow-inner">
                  <img
                    src={keyIngredients[activeTab].image}
                    alt={keyIngredients[activeTab].name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 p-2 bg-white/90 backdrop-blur-xs rounded-full border border-[#F2EDE4]/50">
                    {React.createElement(keyIngredients[activeTab].focusIcon, { className: "w-5 h-5 text-[#2A4331]" })}
                  </div>
                </div>
              </div>

              {/* Descriptions & Specs */}
              <div className="space-y-5">
                <div>
                  <span className="text-[10px] font-mono text-[#D4AF37] font-bold uppercase tracking-widest block">
                    {keyIngredients[activeTab].scientific}
                  </span>
                  <h3 className="text-2xl font-serif font-semibold text-[#2D241E] mt-1">
                    {keyIngredients[activeTab].name}
                  </h3>
                  <p className="text-xs text-gray-700 font-medium font-sans mt-2 italic leading-relaxed">
                    &ldquo;{keyIngredients[activeTab].benefitShort}&rdquo;
                  </p>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed font-sans">
                  {keyIngredients[activeTab].scienceText}
                </p>

                {/* Benefits Bullet points */}
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <h5 className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Clinical Outcomes</h5>
                  <div className="space-y-1.5">
                    {keyIngredients[activeTab].prosList.map((pro, index) => (
                      <div key={index} className="flex gap-2 items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2A4331]" />
                        <span className="text-xs font-semibold text-gray-800">{pro}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
