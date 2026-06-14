"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle, FileQuestion, Sparkles } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What does XMushroom Coffee actually taste like?",
      a: "Remarkably delicious! It does NOT taste like raw mushrooms. It tastes like a premium, dark, full-bodied medium-roast coffee with a rich roasted cocoa hint and delicate organic chicory notes. It mixes cleanly and leaves zero mud or grit in the cup.",
    },
    {
      q: "Do the mushrooms lose their health benefits in boiling water?",
      a: "Absolutely not. In fact, our mushrooms undergo a pressurized scientific hot-water and alcohol double-extraction process first. This breaks open the indigestible chitin cell walls, pre-activating the bioactive beta-glucans and triterpenes so they are fully heat-resistant and bioavailable.",
    },
    {
      q: "How much caffeine is in a serving of XMushroom?",
      a: "Each scoop contains approximately 45mg of caffeine from organic fair-trade coffee beans, which is about half the caffeine of a regular cup of coffee. The adaptogens act as a buffer to soothe nerve pacing, preventing spikes, crashes, and adrenal fatigue.",
    },
    {
      q: "How fast does shipping take, and where are you based?",
      a: "We fulfill all orders within 24 hours from our certified organic warehouse of apothecary blenders. Standard US and European shipping takes 3-5 business days. Subscriptions enjoy FREE express worldwide shipping.",
    },
    {
      q: "Is it safe to consume if I have a sensitive stomach or acid reflux?",
      a: "Highly safe! One of the primary reasons we include Siberian Chaga and chicory is due to their exceptional alkaline profiles. They neutralize the standard, corrosive high-acidity of standard beans, protecting sensitive stomach linings from heartburn and bloating.",
    }
  ];

  return (
    <section id="faq-section" className="py-20 bg-[#faf7f2] border-b border-[#ecd9c6]">
      <div className="w-full max-w-4xl mx-auto px-6 space-y-12 text-left">
        <div className="space-y-3 text-center max-w-2xl mx-auto">
          <span className="text-[10px] bg-[#1c352d]/10 border border-[#1c352d]/15 text-[#1c352d] px-3.5 py-1 rounded-full uppercase tracking-widest font-mono font-bold inline-block">
            Clear Answers
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#2c221e] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-gray-500 max-w-lg mx-auto">
            Got questions about organic adaptogens, brewing procedures, or subscription management? We have science-backed answers.
          </p>
        </div>

        {/* Collapsible Accordion Grid */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const IsOpen = openIndex === i;
            return (
              <div
                key={i}
                className="border border-[#ecd9c6] rounded-xl bg-white overflow-hidden transition-all shadow-2xs"
              >
                <button
                  onClick={() => setOpenIndex(IsOpen ? null : i)}
                  className="w-full p-5 flex items-center justify-between text-left text-xs font-bold font-sans text-gray-900 hover:bg-[#faf7f2]/40 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <FileQuestion className="w-4 h-4 text-[#1c352d]" />
                    {faq.q}
                  </span>
                  {IsOpen ? <ChevronUp className="w-4.5 h-4.5 text-gray-400" /> : <ChevronDown className="w-4.5 h-4.5 text-gray-400" />}
                </button>

                {IsOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-gray-100 text-xs text-gray-600 leading-relaxed font-sans">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Floating consult link */}
        <p className="text-[11px] text-gray-500 text-center font-medium font-sans">
          Still curious? Click the floating **Aura AI Barista icon** in the bottom-corner to ask scientific biohacking questions in real-time!
        </p>
      </div>
    </section>
  );
}
