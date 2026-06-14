"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { QuizData } from "@/lib/types";
import { Check, ArrowRight, ArrowLeft, Award, Sparkles, MessageSquare, ShieldCheck, HeartPulse, Brain, Zap, RefreshCw, Smile } from "lucide-react";

interface WellnessQuizProps {
  onQuizComplete: (data: QuizData) => void;
  onOpenConsultant: () => void;
  onClose: () => void;
}

export default function WellnessQuiz({ onQuizComplete, onOpenConsultant, onClose }: WellnessQuizProps) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<QuizData>({});

  const questions = [
    {
      id: "goal",
      title: "What is your primary wellness goal?",
      subtitle: "Adaptogens work synergistically to support specific pathways in your body.",
      options: [
        { label: "Focus & Razor Sharp Clarity", value: "Razor Focus", icon: Brain, desc: "Stimulate Nerve Growth Factor with Lion's Mane" },
        { label: "Calm, Sustained Battery Stamina", value: "Sustained Stamina", icon: Zap, desc: "Oxygenate cells and raise ATP with Cordyceps" },
        { label: "Stress Adaptation & Zen Calmness", value: "Stress Relief", icon: HeartPulse, desc: "Calm your cortisol levels with Reishi adaptogens" },
        { label: "Optimal Digestion & Gut Harmony", value: "Gut Comfort", icon: Smile, desc: "Nourish the gut microbiome with organic Chaga" },
      ],
    },
    {
      id: "consumption",
      title: "What is your current caffeine or coffee consumption?",
      subtitle: "Understanding your current baseline helps us calibrate your replacement protocol.",
      options: [
        { label: "3+ Cups Daily (Coffee Dependent)", value: "High Caffeine dependency", desc: "Prone to heavy adrenal tax, dehydration, and crashes." },
        { label: "1-2 Cups Daily (Routine habit)", value: "Moderate Caffeine", desc: "Looking for an upgraded replacement without the rapid drop." },
        { label: "Extremely Sensitive / No Caffeine", value: "Caffeine Sensitive", desc: "Experience immediate shakes, racing heart, or anxiety." },
        { label: "Mainly Tea or Herbal Infusions", value: "Tea drinker", desc: "Eager to add deep clean adaptogens to current flow." },
      ],
    },
    {
      id: "energy",
      title: "How would you rate your natural daily energy rhythm?",
      subtitle: "Let's identify when your body experiencing standard drops.",
      options: [
        { label: "Strong morning, heavy afternoon slump", value: "Afternoon slump", desc: "Typical cortisol dip. Needs bio-active boost around 2 PM." },
        { label: "Wake up exhausted, need hours to clear", value: "Morning fog", desc: "Requires quick, clean neural trigger without cortisol spikes." },
        { label: "High volatility, mood & stamina swings", value: "Energy rollercoaster", desc: "Requires deep adaptogenic homeostasis to balance hormones." },
        { label: "Pretty stable but want optimized clarity", value: "Seeking peak state", desc: "Perfect candidate for biohacking cognitive ceilings." },
      ],
    },
    {
      id: "struggle",
      title: "What is your primary daily performance struggle?",
      subtitle: "Functional mushrooms contain specific polysaccharides for targeted relief.",
      options: [
        { label: "Brain fog & trouble staying on tasks", value: "Brain fog", icon: Brain, desc: "Lion's Mane stimulates brain cell synthesis directly." },
        { label: "Indigestion, acidity, or bloated stomach", value: "Gut inflammation", icon: Smile, desc: "Chaga is extremely alkaline and protects digestive linings." },
        { label: "Overwhelmed, stress & mental pressure", value: "Cortisol spikes", icon: HeartPulse, desc: "Reishi helps soothe the overstimulated nervous system." },
        { label: "Lack of physical stamina or breath power", value: "Stamina fatigue", icon: Zap, desc: "Cordyceps optimizes oxygen intake for cardio endurance." },
      ],
    },
    {
      id: "preference",
      title: "How do you prefer to take your wellness elixir?",
      subtitle: "Our pristine stone-ground powder mixes effortlessly into any medium.",
      options: [
        { label: "Straight in hot water (Deep & Bold)", value: "Water black", desc: "Pure roasted earthy cocoa experience (like traditional dark brew)." },
        { label: "With cozy warm oat, almond, or dairy milk", value: "Milk Latte Style", desc: "Rich and creamy mushroom latte with no grittiness." },
        { label: "Blended in my daily morning green smoothie", value: "Smoothie Boost", desc: "Add robust polyphenols and adaptogens to nutrition shakes." },
        { label: "Cold/Iced for a refreshing midday tonic", value: "Iced Elixir", desc: "Shaken with ice, maple sweetener, and cold foaming." },
      ],
    },
  ];

  const handleSelectOption = (field: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    if (step < questions.length) {
      setStep((curr) => curr + 1);
    } else {
      // Completed last questions
      setStep(questions.length + 1);
    }
  };

  const completedQuizData: QuizData = answers;

  const triggerComplete = () => {
    onQuizComplete(completedQuizData);
  };

  const getCustomProtocolTitle = (goal: string | undefined) => {
    if (!goal) return "Adaptogenic Homeostasis Routine";
    if (goal.includes("Focus")) return "Cognitive Genesis Protocol";
    if (goal.includes("Stamina")) return "ATP Aerobic Cell Activator";
    if (goal.includes("Stress")) return "Cortisol Adaptable Balance";
    return "Microbiome Restorative Shield";
  };

  return (
    <div className="w-full max-w-2xl bg-[#FDFBF7] border border-[#F2EDE4] rounded-2xl shadow-[0_12px_40px_rgba(40,30,20,0.05)] overflow-hidden">
      {/* Quiz Progress Header */}
      <div className="p-5 bg-[#F9F7F2] border-b border-[#F2EDE4] flex justify-between items-center">
        <div>
          <span className="text-[10px] bg-[#2A4331] text-white px-2 py-0.5 rounded-full font-mono uppercase tracking-wider font-semibold">
            {step <= questions.length ? `Step ${step} of ${questions.length}` : "Your Custom Prescription"}
          </span>
          <h3 className="text-sm font-serif font-semibold text-[#2D241E] mt-1">Apothecary Wellness Profiler</h3>
        </div>
        {step > 1 && (
          <button
            onClick={() => setStep((curr) => curr - 1)}
            className="text-xs text-gray-500 hover:text-[#2A4331] transition-colors flex items-center gap-1 font-medium cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[#F2EDE4] h-1.5 overflow-hidden">
        <div
          className="bg-[#2A4331] h-full transition-all duration-300"
          style={{ width: `${Math.min(100, (step / (questions.length + 1)) * 100)}%` }}
        ></div>
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          {step <= questions.length ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div>
                <h4 className="text-lg font-bold text-[#2c221e] tracking-tight">
                  {questions[step - 1].title}
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  {questions[step - 1].subtitle}
                </p>
              </div>

              {/* Grid Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {questions[step - 1].options.map((opt, idx) => {
                  const Icon = (opt as any).icon;
                  const isSelected = answers[questions[step - 1].id as keyof QuizData] === opt.value;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(questions[step - 1].id, opt.value)}
                      className={`p-4 border text-left rounded-xl transition-all relative flex flex-col justify-between h-32 group cursor-pointer ${
                        isSelected
                          ? "border-[#2A4331] bg-[#F9F7F2] shadow-sm transform -translate-y-0.5"
                          : "border-[#F2EDE4] hover:border-[#2A4331] hover:bg-[#FDFBF7] hover:shadow-xs"
                      }`}
                    >
                      <div className="flex justify-between items-start w-full">
                        <div className="p-1.5 rounded-lg bg-[#F2EDE4] text-[#2A4331] group-hover:bg-[#2A4331] group-hover:text-white transition-colors shrink-0">
                          {Icon ? <Icon className="w-4 h-4" /> : <div className="w-4 h-4 font-bold text-[10px] flex items-center justify-center font-mono">{idx + 1}</div>}
                        </div>
                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-[#2A4331] text-white flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </div>

                      <div className="mt-3">
                        <p className="text-xs font-bold text-[#2D241E] group-hover:text-[#2A4331] transition-colors">
                          {opt.label}
                        </p>
                        <p className="text-[10px] text-gray-500 mt-0.5 line-clamp-2">
                          {opt.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            // Results Panel
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", damping: 20 }}
              className="space-y-6"
            >
              <div className="text-center space-y-2 p-4 bg-[#F9F7F2] rounded-xl border border-[#F2EDE4] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#2A4331]/5 rounded-full -mr-8 -mt-8"></div>
                <div className="w-12 h-12 bg-[#2A4331] text-[#F9F7F2] rounded-full flex items-center justify-center mx-auto shadow-md">
                  <Award className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h4 className="text-base font-serif font-semibold text-[#2A4331] tracking-wide uppercase">
                  {getCustomProtocolTitle(answers.goal)}
                </h4>
                <p className="text-xs text-gray-650 max-w-md mx-auto">
                  Based on your wellness habits, current stimulants tax, and afternoon dips, we have calibrated your adaptogenic ratio.
                </p>
              </div>

              {/* Diagnosis Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-[#F2EDE4] rounded-xl bg-white space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#F2EDE4] text-[#2D241E] text-xs flex items-center justify-center font-bold">1</div>
                    <h5 className="text-[11px] uppercase tracking-wider font-bold text-[#2D241E]">Primary Adaptogen</h5>
                  </div>
                  <div>
                    <h6 className="text-xs font-bold text-gray-900">
                      {answers.goal?.includes("Focus") || answers.struggle?.includes("fog")
                        ? "Lion's Mane (Hericium erinaceus)"
                        : answers.goal?.includes("Stamina") || answers.struggle?.includes("Stamina")
                        ? "Cordyceps militaris"
                        : answers.goal?.includes("Stress") || answers.struggle?.includes("Cortisol")
                        ? "Reishi (Ganoderma lucidum)"
                        : "Chaga (Inonotus obliquus)"}
                    </h6>
                    <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">
                      This powerhouse organic extract stimulates neurotrophic factor, repairing mitochondria under mental or physical fatigue. Taken daily, it increases blood oxygen absorption by 15%.
                    </p>
                  </div>
                </div>

                <div className="p-4 border border-[#F2EDE4] rounded-xl bg-white space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#F2EDE4] text-[#2D241E] text-xs flex items-center justify-center font-bold">2</div>
                    <h5 className="text-[11px] uppercase tracking-wider font-bold text-[#2D241E]">Caffeine Decoupling</h5>
                  </div>
                  <div>
                    <h6 className="text-xs font-bold text-gray-900">
                      {answers.consumption?.includes("High") ? "Adrenal Recovery Phase" : "Clean Transition Protocol"}
                    </h6>
                    <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">
                      {answers.consumption?.includes("High")
                        ? "Replace your second cup with XMushroom Coffee, reducing daily toxic xanthine alkaloids by 50% without morning headaches."
                        : "Maintain stable blood flow and prevent jitters. Organic L-Theanine equivalents naturally align electrical brain waves."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Banner */}
              <div className="p-4 bg-[#2A4331]/5 border border-[#2A4331]/25 rounded-xl flex flex-col md:flex-row gap-4 items-center justify-between">
                <div>
                  <h6 className="text-xs font-bold text-[#2A4331] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    Ready to Consult your Wellness Barista?
                  </h6>
                  <p className="text-[10px] text-gray-600 mt-0.5">
                    Send your customized profile to **Aura**, our server-side AI medical adaptogen model, for a deeper live analysis.
                  </p>
                </div>
                <div className="flex gap-2 w-full md:w-auto shrink-0">
                  <button
                    onClick={() => {
                      triggerComplete();
                      onOpenConsultant();
                    }}
                    id="quiz-consult-btn"
                    className="flex-1 md:flex-none py-2 px-3 bg-[#2A4331] hover:bg-[#1E3524] text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 shadow-sm cursor-pointer transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Speak to Aura
                  </button>
                  <button
                    onClick={() => {
                      triggerComplete();
                      onClose();
                    }}
                    id="quiz-save-btn"
                    className="flex-1 md:flex-none py-2 px-3 border border-[#2A4331] text-[#2A4331] hover:bg-gray-50 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer"
                  >
                    Apply & Shop
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
