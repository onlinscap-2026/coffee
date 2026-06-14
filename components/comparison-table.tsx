"use client";

import React from "react";
import { Check, X, Shield, Sparkles, HelpCircle } from "lucide-react";

export default function ComparisonTable() {
  const comparisonData = [
    {
      feature: "Crash-Free, Jitter-Free Energy",
      xMushroom: { status: true, text: "Sustained, slow release (L-Theanine & beta-glucan buffer)" },
      traditional: { status: false, text: "Vascular spikes, immediate crash, adrenal drain" },
    },
    {
      feature: "Mental Focus & Study Clarity",
      xMushroom: { status: true, text: "High (Contains neurotrophic Lion's Mane)" },
      traditional: { status: false, text: "Short spike followed by heavy afternoon brain-fog" },
    },
    {
      feature: "Gastric System & Gut Comfort",
      xMushroom: { status: true, text: "Alkaline, prebiotic (Prebiotic Chaga cell nourishment)" },
      traditional: { status: false, text: "Highly acidic, irritates empty stomach lining" },
    },
    {
      feature: "Immunological Defense",
      xMushroom: { status: true, text: "1500mg adaptogens, SOD, melanin antioxidants" },
      traditional: { status: false, text: "None. Can stress immunocytes if taken in excess" },
    },
    {
      feature: "Active Adaptogens",
      xMushroom: { status: true, text: "Yes (Lion's Mane, Chaga, Cordyceps, Reishi)" },
      traditional: { status: false, text: "None (zero hormone-balancing properties)" },
    },
    {
      feature: "Late Afternoon & Sleep Safety",
      xMushroom: { status: true, text: "Perfect (Low caffeine, Reishi calms cortisols)" },
      traditional: { status: false, text: "No (Dehydrates and blocks melatonin receptors)" },
    }
  ];

  return (
    <section id="comparison-table" className="py-20 bg-[#FDFBF7] border-b border-[#F2EDE4]">
      <div className="w-full max-w-5xl mx-auto px-6 space-y-12 text-center">
        <div className="space-y-3 max-w-2xl mx-auto">
          <span className="text-[10px] bg-[#2A4331]/10 border border-[#2A4331]/15 text-[#2A4331] px-3.5 py-1 rounded-full uppercase tracking-widest font-mono font-bold inline-block">
            Proven Upgrade
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[#2D241E] tracking-tight">
            XMushroom Coffee vs Traditional Coffee
          </h2>
          <p className="text-xs text-gray-500 max-w-lg mx-auto">
            Traditional mass-produced coffee takes a loan on your future energy. XMushroom deposits raw biological compound power back into your reserve tank.
          </p>
        </div>

        {/* Responsive Table Wrapper */}
        <div className="overflow-x-auto rounded-2xl border border-[#F2EDE4] shadow-[0_4px_24px_rgba(40,30,20,0.02)]">
          <table className="w-full text-left border-collapse bg-[#F9F7F2]">
            <thead>
              <tr className="border-b border-[#F2EDE4] bg-[#F2EDE4]/30">
                <th className="p-4 md:p-6 text-xs uppercase tracking-widest font-bold text-gray-400 w-1/3">Core Metrics</th>
                <th className="p-4 md:p-6 text-xs uppercase tracking-widest font-bold text-[#2A4331] w-1/3 bg-[#2A4331]/5 font-serif">
                  <span className="flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> XMushroom Coffee</span>
                </th>
                <th className="p-4 md:p-6 text-xs uppercase tracking-widest font-bold text-gray-500 w-1/3">Traditional Roast</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EDE4]/60 text-xs font-medium">
              {comparisonData.map((row, idx) => (
                <tr key={idx} className="hover:bg-white transition-all">
                  <td className="p-4 md:p-6 text-[#2D241E] font-bold">{row.feature}</td>
                  
                  {/* XMushroom cell */}
                  <td className="p-4 md:p-6 bg-[#2A4331]/5 text-[#2A4331]">
                    <div className="flex gap-2.5 items-start">
                      <div className="p-0.5 rounded-full bg-emerald-600 text-white shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="leading-tight font-semibold">{row.xMushroom.text}</span>
                    </div>
                  </td>

                  {/* Traditional coffee cell */}
                  <td className="p-4 md:p-6 text-gray-500">
                    <div className="flex gap-2.5 items-start">
                      <div className="p-0.5 rounded-full bg-red-400 text-white shrink-0 mt-0.5">
                        <X className="w-3 h-3" />
                      </div>
                      <span className="leading-tight font-sans text-[11px]">{row.traditional.text}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Small Table footer */}
        <p className="text-[10px] text-gray-400 font-medium font-mono flex items-center justify-center gap-1.5 md:max-w-md mx-auto">
          <Shield className="w-3.5 h-3.5 text-emerald-650" /> Grounded in cellular health trials & nutritional science assays.
        </p>
      </div>
    </section>
  );
}
