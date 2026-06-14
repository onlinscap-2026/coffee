"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem, QuizData } from "@/lib/types";

// Modular Sub-components
import Hero from "@/components/hero";
import IngredientShowcase from "@/components/ingredient-showcase";
import Benefits from "@/components/benefits";
import ComparisonTable from "@/components/comparison-table";
import ProductDetail from "@/components/product-detail";
import Reviews from "@/components/reviews";
import FAQ from "@/components/faq";
import Footer from "@/components/footer";
import AiBarista from "@/components/ai-barista";
import WellnessQuiz from "@/components/wellness-quiz";
import CartDrawer from "@/components/cart-drawer";
import WordpressThemeHub from "@/components/wordpress-theme-hub";

// Lucide Icons
import { Coffee, ShoppingBag, Brain, HelpCircle, BarChart3, Clock, Sparkles, MessageSquare, ChevronRight, X, ArrowLeft, HeartPulse, ShieldAlert } from "lucide-react";

export default function Home() {
  const [activeView, setActiveView] = useState<"home" | "product" | "wordpress-hub">("home");
  const [cartOpen, setCartOpen] = useState(false);
  const [baristaOpen, setBaristaOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<QuizData | undefined>(undefined);
  const [stickyAtcVisible, setStickyAtcVisible] = useState(false);

  // Sync state with URL view parameter safely in browser
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const viewParam = params.get("view");
      const timer = setTimeout(() => {
        if (viewParam === "product") {
          setActiveView("product");
        } else if (viewParam === "wordpress-hub") {
          setActiveView("wordpress-hub");
        } else {
          setActiveView("home");
        }
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const navigateTo = (view: "home" | "product" | "wordpress-hub") => {
    setActiveView(view);
    if (typeof window !== "undefined") {
      const newUrl = `${window.location.pathname}?view=${view}`;
      window.history.pushState({ path: newUrl }, "", newUrl);
    }
    // Scroll to top cleanly
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Sticky Add-To-Cart bar display trigger
  useEffect(() => {
    const handleScroll = () => {
      if (activeView === "product") {
        const atcElement = document.getElementById("add-to-cart-action");
        if (atcElement) {
          const rect = atcElement.getBoundingClientRect();
          // Show sticky bar once user scrolls past the primary ATC button
          setStickyAtcVisible(rect.bottom < 0);
        }
      } else {
        setStickyAtcVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeView]);

  // Cart operations
  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((i) => i.id === newItem.id);
      if (existing) {
        return prevItems.map((i) =>
          i.id === newItem.id ? { ...i, quantity: i.quantity + newItem.quantity } : i
        );
      }
      return [...prevItems, newItem];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item)));
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, current) => acc + current.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D241E] flex flex-col font-sans relative">
      
      {/* 20% DISCOUNT SITE-WIDE PROMO BAR */}
      <div className="bg-[#2A4331] text-[#FDFBF7] text-[11px] font-bold py-2 px-4 text-center border-b border-[#1E3524] uppercase tracking-widest font-mono shrink-0 flex items-center justify-center gap-1.5 z-40 relative">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
        <span>Upgrade your morning ritual today. Save 20% + Enjoy free shipping instantly using: </span>
        <span className="bg-[#F2EDE4] text-[#2A4331] px-1.5 py-0.5 rounded font-bold font-sans">XM20</span>
      </div>

      {/* HEADER / NAVIGATION BAR */}
      <header className="sticky top-0 left-0 right-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#F2EDE4] shadow-xs shrink-0">
        <div className="w-full max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          
          {/* Logo element */}
          <div
            onClick={() => navigateTo("home")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-full bg-[#2A4331] text-[#FDFBF7] flex items-center justify-center font-bold relative border border-[#D4AF37] transition-transform group-hover:rotate-12 duration-300">
              <Coffee className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-sm tracking-widest uppercase text-[#2D241E]">XMushroom</span>
          </div>

          {/* Desktop Nav menu items */}
          <nav className="hidden md:flex items-center gap-6 text-[11px] uppercase tracking-wider font-bold text-gray-600">
            <span
              onClick={() => navigateTo("home")}
              className={`hover:text-[#2A4331] cursor-pointer transition-colors ${activeView === "home" ? "text-[#2A4331] underline underline-offset-4" : ""}`}
            >
              Home
            </span>
            <span
              onClick={() => navigateTo("product")}
              className={`hover:text-[#2A4331] cursor-pointer transition-colors ${activeView === "product" ? "text-[#2A4331] underline underline-offset-4" : ""}`}
            >
              Special Blend (Shop)
            </span>
            <span
              onClick={() => navigateTo("wordpress-hub")}
              className={`text-[#D4AF37] hover:text-[#2A4331] cursor-pointer transition-all flex items-center gap-1 ${activeView === "wordpress-hub" ? "text-[#2A4331] underline underline-offset-4" : ""}`}
            >
              ★ WP Theme Exporter
            </span>
            <a href="#ingredients-showcase" className="hover:text-[#2A4331] transition-colors">Adaptogens</a>
            <a href="#benefits-section" className="hover:text-[#2A4331] transition-colors">Benefits</a>
            <span
              onClick={() => setQuizOpen(true)}
              className="text-gray-600 hover:text-[#2A4331] cursor-pointer flex items-center gap-1.5 font-bold"
            >
              <Brain className="w-3.5 h-3.5" /> Wellness Quiz
            </span>
          </nav>

          {/* Action Hub - Cart and AI Sommelier triggers */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setBaristaOpen(true)}
              id="header-barista-trigger"
              className="px-3.5 py-2 border border-[#F2EDE4] hover:border-[#2A4331] rounded-xl text-xs font-bold text-gray-700 hover:text-black flex items-center gap-1.5 cursor-pointer bg-white"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#2A4331]" />
              <span className="hidden sm:inline">Aura AI Advisor</span>
            </button>

            {/* Shopping Cart Trigger */}
            <button
              onClick={() => setCartOpen(true)}
              id="header-cart-trigger"
              className="w-10 h-10 rounded-xl bg-[#2A4331] text-white hover:bg-[#1E3524] flex items-center justify-center relative cursor-pointer shadow-md shadow-[#2A4331]/10 transition-colors"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {totalCartCount > 0 && (
                <div className="absolute -top-1.5 -right-1.5 bg-[#D4AF37] text-white font-mono font-bold text-[9px] w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {totalCartCount}
                </div>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* CORE VIEW MULTIPLEXER */}
      <main className="flex-1">
        {activeView === "home" ? (
          /* HOMEPAGE VIEW STATE */
          <div className="w-full">
            <Hero
              onShopClick={() => navigateTo("product")}
              onQuizClick={() => setQuizOpen(true)}
              onConsultantClick={() => setBaristaOpen(true)}
            />

            {/* Micro Rating section - Social proof highlight */}
            <div className="bg-[#F2EDE4]/30 py-6 border-b border-[#F2EDE4] text-center">
              <p className="text-xs text-gray-600 font-bold flex items-center justify-center gap-2 flex-wrap">
                <span className="text-[#D4AF37]">★★★★★</span>
                <span className="font-serif italic">&ldquo;XMushroom Coffee is my morning bio-reboot. Clean neural energy with ZERO caffeine tremors.&rdquo;</span>
                <span className="text-[10px] text-gray-400 font-mono font-normal">-- Marcus V. (Coding Architect)</span>
              </p>
            </div>

            <Benefits />
            
            <IngredientShowcase />

            {/* Premium 3 Step Process: How It Works */}
            <section className="py-20 bg-[#FDFBF7] border-b border-[#F2EDE4] text-center">
              <div className="w-full max-w-7xl mx-auto px-6 space-y-12">
                <div className="space-y-3 max-w-2xl mx-auto">
                  <span className="text-[10px] bg-[#2A4331]/10 border border-[#2A4331]/15 text-[#2A4331] px-3.5 py-1 rounded-full uppercase tracking-widest font-mono font-bold inline-block">
                    Easy Ritual
                  </span>
                  <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[#2D241E] tracking-tight">
                    Upgrade Your Mug In 3 Simple Steps
                  </h2>
                  <p className="text-xs text-gray-500">
                    Sip functional mushrooms immediately. Replaces tedious brewing times with pristine soluble powder.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                  <div className="space-y-3 p-4">
                    <div className="w-16 h-16 rounded-full bg-[#2A4331] text-white flex items-center justify-center text-lg font-bold font-mono mx-auto shadow-md">01</div>
                    <h4 className="font-bold text-sm text-gray-800">Scoop One Tablespoon</h4>
                    <p className="text-xs text-gray-500 font-medium">Add exactly one scoop (6g) into your favorite morning mug.</p>
                  </div>
                  <div className="space-y-3 p-4">
                    <div className="w-16 h-16 rounded-full bg-[#2A4331] text-white flex items-center justify-center text-lg font-bold font-mono mx-auto shadow-md">02</div>
                    <h4 className="font-bold text-sm text-gray-800">Pour 8oz Liquidity</h4>
                    <p className="text-xs text-gray-500 font-medium">Add boiling hot water, oat milk, or shake directly inside cold smoothies.</p>
                  </div>
                  <div className="space-y-3 p-4">
                    <div className="w-16 h-16 rounded-full bg-[#2A4331] text-white flex items-center justify-center text-lg font-bold font-mono mx-auto shadow-md">03</div>
                    <h4 className="font-bold text-sm text-gray-800">Froth & Biohack</h4>
                    <p className="text-xs text-gray-500 font-medium">Stir well for 10 seconds. Inhale warm cocoa-roast notes and enjoy!</p>
                  </div>
                </div>
              </div>
            </section>

            <ComparisonTable />

            {/* Featured Product Promo block before FAQ */}
            <section className="py-20 bg-[#F9F7F2] border-b border-[#F2EDE4] text-center">
              <div className="w-full max-w-4xl mx-auto px-6 space-y-6">
                <div className="w-48 h-48 bg-white border border-[#F2EDE4] rounded-2xl mx-auto flex items-center justify-center overflow-hidden shadow-sm hover:rotate-1 transition-all duration-500">
                  <img src="/images/xm_coffee_product.jpg" alt="Bag" className="h-44 w-auto object-contain" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-serif font-semibold text-[#2D241E]">XMushroom Coffee Original Blend</h3>
                  <p className="text-xs text-gray-500 max-w-lg mx-auto">
                    Replace jitters with premium Lion&apos;s Mane, Chaga, Reishi & Cordyceps. Start your certified daily ritual and save 20%.
                  </p>
                </div>
                <button
                  onClick={() => navigateTo("product")}
                  id="featured-view-product-btn"
                  className="px-8 py-3 bg-[#2A4331] hover:bg-[#1E3524] text-white text-xs font-bold tracking-wider rounded-xl uppercase transition-all shadow-md inline-flex items-center gap-2 cursor-pointer animate-pulse"
                >
                  View Product Details <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            <Reviews />
            <FAQ />
            <Footer />
          </div>
        ) : activeView === "wordpress-hub" ? (
          /* WORDPRESS THEME INTEGRATION HUB */
          <div className="w-full">
            <WordpressThemeHub />
            <Footer />
          </div>
        ) : (
          /* IMMERSIVE WooCommerce PRODUCT VIEW STATE */
          <div className="w-full">
            {/* Quick Back Nav header */}
            <div className="bg-[#F9F7F2] border-b border-[#F2EDE4] py-3.5 px-6">
              <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
                <button
                  onClick={() => navigateTo("home")}
                  className="text-xs text-[#2A4331] font-bold flex items-center gap-1 cursor-pointer hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" /> Return to Homepage Overview
                </button>
                <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-gray-400">Headless WooCommerce Core</span>
              </div>
            </div>

            <ProductDetail
              onAddToCart={handleAddToCart}
              onOpenCart={() => setCartOpen(true)}
            />
            
            <Reviews />
            <FAQ />
            <Footer />
          </div>
        )}
      </main>

      {/* APOTHECARY QUIZ OVERLAY MODAL */}
      <AnimatePresence>
        {quizOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D241E]/40 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-[0_24px_50px_rgba(40,30,20,0.15)] border border-[#F2EDE4]"
            >
              <button
                onClick={() => setQuizOpen(false)}
                id="close-quiz-btn"
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white hover:bg-gray-100 transition-all z-20 cursor-pointer shadow-xs border border-gray-100"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>

              <WellnessQuiz
                onQuizComplete={(data) => {
                  setQuizAnswers(data);
                }}
                onOpenConsultant={() => {
                  setQuizOpen(false);
                  setBaristaOpen(true);
                }}
                onClose={() => setQuizOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PERSISTENT CART SLIDE DRAWER CONTAINER */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* FLOATING CHAT / BARISTA CONSULTANT DRAWER */}
      <AiBarista
        isOpen={baristaOpen}
        onClose={() => setBaristaOpen(false)}
        quizData={quizAnswers}
      />

      {/* FLOATING LAUNCH ICON BARISTA ACCELERATOR BUTTON */}
      {!baristaOpen && (
        <motion.button
          onClick={() => setBaristaOpen(true)}
          id="barista-bubble-trigger"
          whileHover={{ scale: 1.05 }}
          className="fixed bottom-6 right-6 z-40 bg-[#2A4331] text-[#FDFBF7] border border-[#D4AF37] w-14 h-14 rounded-full flex items-center justify-center shadow-xl shadow-[#2A4331]/25 cursor-pointer group"
        >
          <div className="absolute inset-0 rounded-full border border-green-400 scale-100 group-hover:scale-130 opacity-70 group-hover:opacity-0 transition-all duration-700"></div>
          <MessageSquare className="w-6 h-6" />
          <span className="absolute -top-2 -left-6 bg-[#D4AF37] text-white font-mono font-bold text-[8px] uppercase tracking-wider py-0.5 px-1.5 rounded-full shadow-md animate-pulse whitespace-nowrap">
            AURA AI
          </span>
        </motion.button>
      )}

      {/* CONVERSION OPTIMIZED STICKY ADD-TO-CART BOTTOM STRIP (Product View Only) */}
      <AnimatePresence>
        {stickyAtcVisible && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-30 bg-[#FDFBF7] border-t border-[#F2EDE4] shadow-[0_-4px_24px_rgba(40,30,20,0.06)] py-3 px-6 shrink-0"
          >
            <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white border border-[#F2EDE4] rounded-lg p-1 overflow-hidden hidden sm:flex items-center justify-center shrink-0">
                  <img src="/images/xm_coffee_product.jpg" alt="Sticky Atc" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="text-left leading-tight">
                  <h4 className="text-xs font-bold text-gray-900 leading-tight">XMushroom Coffee Original</h4>
                  <p className="text-[10px] text-[#2A4331] font-mono font-bold mt-0.5">30 Servings • ${activeView === "product" ? "31.20" : "39.00"}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-red-100 text-red-800 pr-1 px-1.5 py-0.5 font-bold uppercase rounded font-mono hidden md:inline animate-pulse">Running low on launch inventory!</span>
                <button
                  onClick={() => {
                    handleAddToCart({
                      id: "xm_original_subscribe",
                      name: "XMushroom Coffee Original Blend (Subscription)",
                      price: 31.20,
                      quantity: 1,
                      image: "/images/xm_coffee_product.jpg",
                      isSubscription: true
                    });
                  }}
                  id="sticky-atc-action-btn"
                  className="py-2.5 px-5 bg-[#2A4331] hover:bg-[#1E3524] text-white text-[10px] font-extrabold tracking-widest uppercase rounded-lg shadow-sm transition-all cursor-pointer whitespace-nowrap"
                >
                  Quick Add
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
