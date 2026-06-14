"use client";

import React, { useState } from "react";
import { Coffee, Send, Scale, ShieldCheck, Cpu, Sliders, Check, Terminal, ExternalLink } from "lucide-react";

export default function Footer() {
  const [newsEmail, setNewsEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const [devPanelOpen, setDevPanelOpen] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim().includes("@")) return;
    setSuccess(true);
    setNewsEmail("");
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <footer className="bg-[#1c352d] text-[#faf7f2] pt-16 pb-8 border-t border-[#2c4e43] relative overflow-hidden">
      {/* Organic dark graphic backing props */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#ece0d1]/3 blur-3xl -mr-16 -mb-16"></div>

      <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-[#2c4e43] pb-12">
        {/* Brand identity block */}
        <div className="md:col-span-4 space-y-4 text-left">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#ece0d1] text-[#1c352d] flex items-center justify-center font-bold relative border border-[#c5a880]">
              <Coffee className="w-4.5 h-4.5" />
            </div>
            <span className="font-extrabold text-base tracking-widest uppercase">XMushroom</span>
          </div>
          <p className="text-xs text-[#ece0d1] opacity-80 leading-relaxed font-sans max-w-sm">
            Crafting premium functional adaptogen elixirs. Swapping toxic chemical spikes for steady biological stamina, focus, and gut-level homeostasis.
          </p>
          <div className="flex gap-4 text-xs font-semibold text-[#ece0d1] pt-2">
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#c5a880]" /> USDA Organic</span>
            <span className="flex items-center gap-1"><Scale className="w-4 h-4 text-[#c5a880]" /> FDA Audited Facility</span>
          </div>
        </div>

        {/* Categories / Navigation links */}
        <div className="md:col-span-4 grid grid-cols-2 gap-4 text-left text-xs font-semibold">
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Discover Collections</h4>
            <div className="space-y-2 text-[#ece0d1]/90 font-sans">
              <p><a href="#product-detail-section" className="hover:text-white hover:underline transition-all">Original Blend pouch</a></p>
              <p><a href="#ingredients-showcase" className="hover:text-white hover:underline transition-all">Four Mushroom science</a></p>
              <p><a href="#benefits-section" className="hover:text-white hover:underline transition-all">Daily biohacking benefits</a></p>
              <p><a href="#comparison-table" className="hover:text-white hover:underline transition-all font-bold text-amber-100">XMushroom vs Traditional</a></p>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Company Integrity</h4>
            <div className="space-y-2 text-[#ece0d1]/90 font-sans">
              <p><a href="#faq-section" className="hover:text-white hover:underline transition-all">Common FAQs</a></p>
              <p><a href="#reviews-section" className="hover:text-white hover:underline transition-all">UGC Reviews</a></p>
              <p><span className="opacity-50 cursor-not-allowed">Science papers (PDF)</span></p>
              <p><span onClick={() => setDevPanelOpen(!devPanelOpen)} className="text-[#c5a880] cursor-pointer hover:underline flex items-center gap-1 font-bold">Elementor Customizer HUD</span></p>
            </div>
          </div>
        </div>

        {/* Newsletter box column */}
        <div className="md:col-span-4 space-y-4 text-left">
          <h4 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Elevate Your Mailbox Routine</h4>
          <p className="text-xs text-[#ece0d1] opacity-75 leading-relaxed font-sans">
            Signup to receive our biological adaptation recipes, clinical assay releases, and special 20% discount codes.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              required
              value={newsEmail}
              onChange={(e) => setNewsEmail(e.target.value)}
              placeholder="biohacker@domains.com"
              className="flex-1 bg-[#2c4e43] border border-[#3e6a5b] text-white text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#c5a880]"
            />
            <button
              type="submit"
              className="py-2.5 px-4 bg-[#ece0d1] text-[#1c352d] font-bold text-xs rounded-xl hover:bg-[#ebdcc9] transition-all cursor-pointer flex items-center"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
          {success && (
            <p className="text-[10px] text-green-300 font-mono font-bold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Ritual Newsletter Activated!
            </p>
          )}
        </div>
      </div>

      {/* ELEMENTOR STYLING & WOOCOMMERCE SYSTEM HUD ACCORDION PANEL */}
      {devPanelOpen && (
        <div className="w-full max-w-7xl mx-auto px-6 py-6 bg-[#162722] border border-[#2c4e43] rounded-2xl mt-8 text-left space-y-4 shadow-inner">
          <div className="flex justify-between items-center border-b border-[#2c4e43] pb-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#c5a880]" />
              <h3 className="text-xs font-bold font-mono tracking-wider text-[#ece0d1]">WooCommerce Ready & Elementor Pro Theme Blueprint</h3>
            </div>
            <button
              onClick={() => setDevPanelOpen(false)}
              className="text-[10px] font-mono font-bold uppercase py-1 px-2.5 bg-red-950/40 text-red-300 rounded border border-red-900 border-opacity-40"
            >
              Hide Blueprint
            </button>
          </div>

          <p className="text-[11px] text-[#ece0d1] opacity-80 leading-relaxed font-sans max-w-4xl">
            This React e-commerce application is architected to mirror an advanced headless **WooCommerce Next.js integration**. All templates match modern **Elementor Pro container styles** with modular class mappings, permitting instant deployment on headless WordPress stacks using GraphQL or REST hooks.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[11px] font-mono">
            <div className="space-y-2 p-3 bg-black/30 rounded border border-[#2c4e43]/40">
              <div className="flex items-center gap-1.5 text-amber-100 font-bold"><Terminal className="w-3.5 h-3.5" /> WooCommerce Webhook Mappings</div>
              <ul className="space-y-1 text-gray-400 text-[10px]">
                <li><span className="text-emerald-400">POST</span> `/api/checkout` → Replicates Woo `wc-api/v3/orders` payload</li>
                <li><span className="text-[#c5a880]">QUERY</span> `GET` `/products/xm_original` → Fully configured stock sku bindings</li>
                <li><span className="text-blue-400">WEBHOOK</span> `order.created` → Decoples dynamic digital checkout items</li>
                <li><span className="text-purple-400">DISCOUNT</span> `MUSHROOM20` → Synchronizes Woo Coupons dynamically</li>
              </ul>
            </div>

            <div className="space-y-2 p-3 bg-black/30 rounded border border-[#2c4e43]/40">
              <div className="flex items-center gap-1.5 text-amber-100 font-bold"><Sliders className="w-3.5 h-3.5" /> Elementor Container Class Targets</div>
              <ul className="space-y-1 text-gray-400 text-[10px]">
                <li><span className="text-emerald-400">Hero Section:</span> `.elementor-widget-container .xm-hero`</li>
                <li><span className="text-[#c5a880]">ATC Button:</span> `.elementor-button .xm-add-to-cart-action`</li>
                <li><span className="text-blue-400">Comparison Grid:</span> `.xm-comparison-table-classic`</li>
                <li><span className="text-purple-400">Supplement Facts:</span> `.xm-nutrition-facts-accordion`</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Copy footer */}
      <div className="w-full max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-gray-400 font-medium">
        <p>© 2026 XMushroom Coffee Co. Certified adaptogen blends. All rights reserved.</p>
        <div className="flex gap-4 mt-4 sm:mt-0 font-sans">
          <span className="opacity-75">Terms of Adaptation</span>
          <span className="opacity-75">Bio-Privacy Ledger</span>
          <span className="opacity-75">FDA Assays</span>
        </div>
      </div>
    </footer>
  );
}
