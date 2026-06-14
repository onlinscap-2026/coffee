"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Message, QuizData } from "@/lib/types";
import { MessageSquare, X, Send, Sparkles, Coffee, AlertCircle, Bot, CornerDownLeft } from "lucide-react";

interface AiBaristaProps {
  quizData?: QuizData;
  isOpen: boolean;
  onClose: () => void;
}

export default function AiBarista({ quizData, isOpen, onClose }: AiBaristaProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Suggested preset prompts based on premium biohacking topics
  const suggestedPrompts = [
    "Tell me about the 4 functional mushrooms.",
    "Will this help my afternoon work focus?",
    "How does Chaga compare to normal coffee?",
    "Can I drink this before sleeping?",
  ];

  useEffect(() => {
    // Add default aura custom welcome greeting on mount
    if (messages.length === 0) {
      let welcomeMsg = "Greetings! I am Aura, your elite functional coffee barista and wellness consultant here at XMushroom.";
      if (quizData && quizData.goal) {
        welcomeMsg += ` I noticed your primary wellness goal is **${quizData.goal}**. Based on your profile, I'm excited to help you optimize your sustainable daily energy ritual! How can I assist you with functional adaptogens or brewing tips today?`;
      } else {
        welcomeMsg += " I am here to help you upgrade your morning routine. Ask me about the science behind Lion's Mane, Chaga, Cordyceps, and Reishi, or how to craft the perfect crash-free cup!";
      }
      const timer = setTimeout(() => {
        setMessages([
          {
            role: "assistant",
            content: welcomeMsg,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          }
        ]);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [quizData, messages.length]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    setError(null);
    const userMsg: Message = {
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/barista", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
          quizData,
        }),
      });

      if (!response.ok) {
        throw new Error("Could not reach our coffee server.");
      }

      const data = await response.json();
      
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Aura is offline.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="ai-barista-drawer"
          initial={{ opacity: 0, x: 200, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.95 }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
          className="fixed bottom-6 right-6 z-50 w-full max-w-md h-[600px] bg-[#FDFBF7] border border-[#F2EDE4] rounded-2xl shadow-[0_16px_48px_rgba(40,30,20,0.15)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="p-4 bg-[#2A4331] text-[#FDFBF7] flex items-center justify-between border-b border-[#1E3524]/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F2EDE4] flex items-center justify-center text-[#2A4331] border border-[#D4AF37] relative">
                <Coffee className="w-5 h-5" />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#2A4331]"></span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-serif font-semibold text-sm tracking-wide">Aura</h4>
                  <span className="text-[10px] bg-[#1E3524] text-green-300 px-1.5 py-0.5 rounded font-mono">Wellness Expert</span>
                </div>
                <p className="text-[11px] text-[#F9F7F2] opacity-95">XMushroom Coffee Sommelier</p>
              </div>
            </div>
            <button
              onClick={onClose}
              id="close-aura-btn"
              className="p-1 rounded-full hover:bg-[#1E3524] transition-colors text-[#F9F7F2] hover:text-[#FDFBF7]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Quiz Flag */}
          {quizData && quizData.goal && (
            <div className="px-4 py-2 bg-[#F2EDE4] border-b border-[#F2EDE4] text-xs font-medium text-[#2D241E] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              Loaded Goal: <span className="font-bold underline">{quizData.goal}</span>, customized for you.
            </div>
          )}

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role !== "user" && (
                  <div className="w-8 h-8 rounded-full bg-[#2D241E] text-[#FDFBF7] flex items-center justify-center text-xs shrink-0 font-bold">
                    A
                  </div>
                )}
                <div className="max-w-[75%] space-y-1">
                  <div
                    className={`p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#2A4331] text-white rounded-tr-none"
                        : "bg-[#F2EDE4] text-[#2D241E] rounded-tl-none border border-[#F2EDE4]"
                    }`}
                  >
                    <p className="whitespace-pre-line">
                      {/* Highlight key terms beautifully */}
                      {msg.content}
                    </p>
                  </div>
                  <p className="text-[10px] text-gray-405 font-mono text-right">{msg.timestamp}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-[#2D241E] text-[#FDFBF7] flex items-center justify-center text-xs shrink-0 font-bold">
                  A
                </div>
                <div className="bg-[#F2EDE4] text-[#2D241E] p-3 rounded-2xl rounded-tl-none border border-[#F2EDE4] text-xs max-w-[75%] flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#2D241E] rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-2 h-2 bg-[#2D241E] rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-2 h-2 bg-[#2D241E] rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  <span className="text-[11px] text-gray-500 font-medium">Aura is consulting science journals...</span>
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs flex gap-2 items-start">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Barista Connection Interrupted</p>
                  <p className="opacity-90">{error}</p>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Suggested Prompts Grid */}
          {messages.length <= 1 && !isLoading && (
            <div className="px-4 pb-2">
              <p className="text-[11px] text-gray-400 uppercase tracking-widest font-bold mb-2">Suggested Topics</p>
              <div className="grid grid-cols-2 gap-2">
                {suggestedPrompts.map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(prompt)}
                    className="p-2 border border-[#F2EDE4] rounded-xl text-[11px] text-[#2D241E] bg-white hover:bg-[#F2EDE4] hover:border-[#D4AF37] text-left transition-all line-clamp-2"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Form Input */}
          <div className="p-3 bg-white border-t border-[#F2EDE4] flex gap-2 items-center">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSendMessage(inputMessage);
                }
              }}
              placeholder="Ask about focus, jittery energy, brewing..."
              className="flex-1 bg-[#FDFBF7] border border-[#F2EDE4] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#2A4331] focus:ring-1 focus:ring-[#2A4331]"
              id="aura-chat-input"
            />
            <button
              onClick={() => handleSendMessage(inputMessage)}
              disabled={!inputMessage.trim() || isLoading}
              id="aura-send-btn"
              className="p-2 bg-[#2A4331] hover:bg-[#1E3524] disabled:opacity-50 text-white rounded-xl transition-all shrink-0 cursor-pointer flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
