"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem } from "@/lib/types";
import { Star, Check, Plus, Minus, ShoppingBag, ShieldCheck, HeartPulse, RefreshCw, Layers, Sparkles, Coffee, Award, ChevronDown, ChevronUp, Clock } from "lucide-react";

interface ProductDetailProps {
  onAddToCart: (item: CartItem) => void;
  onOpenCart: () => void;
}

export default function ProductDetail({ onAddToCart, onOpenCart }: ProductDetailProps) {
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [purchaseMode, setPurchaseMode] = useState<"onetime" | "subscribe">("subscribe");
  const [isNutritionOpen, setIsNutritionOpen] = useState(false);

  // Gallery thumbnails
  const galleryImages = [
    { src: "/images/xm_coffee_product.jpg", alt: "XMushroom Original Bag" },
    { src: "https://picsum.photos/seed/organic_latte/600/600", alt: "Steaming Mushroom Latte" },
    { src: "https://picsum.photos/seed/cocoa_mushroom_powder/600/600", alt: "Fine Adaptogen Roasted Powder" },
    { src: "/images/lions_mane.jpg", alt: "Lions Mane Harvest" },
  ];

  // Pricing based on mode
  const singlePrice = 39.00;
  const subscribePrice = 31.20; // 20% savings
  const activePrice = purchaseMode === "subscribe" ? subscribePrice : singlePrice;

  // Add accessories items directly to cart
  const accessoriesUpsell = [
    { id: "acc_scoop", name: "Premium Golden Measuring Spoon", price: 9.00, image: "https://picsum.photos/seed/gold_spoon/150/150" },
    { id: "acc_mug", name: "Thermostatic Travel Ceramic Mug", price: 19.00, image: "https://picsum.photos/seed/ceramic_mug/150/150" },
    { id: "acc_whisk", name: "Pro Bamboo Elixir Aerator Whisk", price: 12.00, image: "https://picsum.photos/seed/bamboo_whisk/150/150" },
  ];

  const handlePrimaryAddToCart = () => {
    onAddToCart({
      id: `xm_original_${purchaseMode}`,
      name: `XMushroom Coffee Original Blend ${purchaseMode === "subscribe" ? "(Subscription)" : "(One-Time)"}`,
      price: activePrice,
      quantity: qty,
      image: "/images/xm_coffee_product.jpg",
      isSubscription: purchaseMode === "subscribe",
    });
    onOpenCart();
  };

  const handleUpsellAddToCart = (acc: typeof accessoriesUpsell[0]) => {
    onAddToCart({
      id: acc.id,
      name: acc.name,
      price: acc.price,
      quantity: 1,
      image: acc.image,
    });
    onOpenCart();
  };

  return (
    <section id="product-detail-section" className="py-20 bg-[#faf7f2] border-b border-[#ecd9c6]">
      <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column - Product Photos Grid & Prep */}
        <div className="lg:col-span-6 space-y-6">
          <div className="border border-[#ecd9c6] rounded-2xl p-6 bg-white shadow-sm flex items-center justify-center relative overflow-hidden h-[400px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImg}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                src={galleryImages[activeImg].src}
                alt={galleryImages[activeImg].alt}
                className="max-h-full max-w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            <div className="absolute top-4 left-4 bg-[#4e3629]/5 border border-[#4e3629]/10 text-[#4e3629] text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded">
              Apothecary certified
            </div>
          </div>

          {/* Thumbnails Row */}
          <div className="flex gap-3 justify-center">
            {galleryImages.map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImg(index)}
                className={`w-18 h-18 rounded-xl border p-2 bg-white flex items-center justify-center overflow-hidden transition-all relative cursor-pointer ${
                  activeImg === index ? "border-[#2A4331] shadow-sm ring-1 ring-[#2A4331]" : "border-[#F2EDE4] hover:border-gray-400"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="object-cover w-full h-full rounded"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>

          {/* How to prepare visual guide */}
          <div className="p-5 border border-[#F2EDE4] rounded-2xl bg-white space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-gray-400">Perfect Prep directions</h4>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="space-y-1.5 flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-[#F2EDE4] text-[#2A4331] flex items-center justify-center text-xs font-bold font-mono border border-[#D4AF37]/30 shadow-xs">01</div>
                <h5 className="text-[11px] font-bold text-gray-800">Scoop Powder</h5>
                <p className="text-[10px] text-gray-400 leading-tight">1 tablespoon (6g) organic powder</p>
              </div>
              <div className="space-y-1.5 flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-[#F2EDE4] text-[#2A4331] flex items-center justify-center text-xs font-bold font-mono border border-[#D4AF37]/30 shadow-xs">02</div>
                <h5 className="text-[11px] font-bold text-gray-800">Pour & Mix</h5>
                <p className="text-[10px] text-gray-400 leading-tight">8oz steaming water or plant milk</p>
              </div>
              <div className="space-y-1.5 flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-[#F2EDE4] text-[#2A4331] flex items-center justify-center text-xs font-bold font-mono border border-[#D4AF37]/30 shadow-xs">03</div>
                <h5 className="text-[11px] font-bold text-gray-800">Stir & Elevate</h5>
                <p className="text-[10px] text-gray-400 leading-tight">Froth 10 seconds. Sip focus energy</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Purchase Summary & Checkout details */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3 text-left">
            <div className="flex gap-1.5 items-center">
              <div className="flex text-[#D4AF37]">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current shrink-0" />)}
              </div>
              <span className="text-xs font-mono font-bold text-gray-500">(5,420 Verified Reviews)</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-serif font-semibold text-[#2D241E] tracking-tight">
              XMushroom Coffee Original Blend
            </h1>

            <p className="text-xs text-gray-500 leading-relaxed font-sans">
              Primal, robust organic coffee powder blended with medical-grade extracts of **Lion&apos;s Mane, Cordyceps, Chaga, and Reishi**. Designed to optimize focus lines, cellular battery levels, and gut linings with zero crashes. Vegan, Non-GMO, and Gluten-Free.
            </p>

            {/* Core Features bullets */}
            <div className="grid grid-cols-2 gap-2 py-2 border-y border-[#F2EDE4] text-xs">
              <div className="flex items-center gap-1.5 text-gray-700 font-semibold">
                <Check className="w-4 h-4 text-[#2A4331]" /> 100% Certified USDA Organic
              </div>
              <div className="flex items-center gap-1.5 text-gray-700 font-semibold">
                <Check className="w-4 h-4 text-[#2A4331]" /> Gluten-Free / Vegan / Keto
              </div>
              <div className="flex items-center gap-1.5 text-gray-700 font-semibold">
                <Check className="w-4 h-4 text-[#2A4331]" /> No Artificial Sugar or Fillers
              </div>
              <div className="flex items-center gap-1.5 text-gray-700 font-semibold">
                <Check className="w-4 h-4 text-[#2A4331]" /> 30 Full Cups per pouch
              </div>
            </div>
          </div>

          {/* Subscription Offer box */}
          <div className="space-y-3">
            <div className="p-1.5 bg-[#2A4331]/5 rounded-xl border border-[#2A4331]/10 text-xs font-medium text-[#2A4331] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" /> Recommended: 20% off monthly subscriptions!
            </div>

            <div className="space-y-2">
              {/* Subscribe Row */}
              <button
                onClick={() => setPurchaseMode("subscribe")}
                className={`w-full p-4 border text-left rounded-xl transition-all flex items-center justify-between cursor-pointer ${
                  purchaseMode === "subscribe" 
                    ? "border-[#2A4331] bg-[#F9F7F2]/80 ring-1 ring-[#2A4331]" 
                    : "border-[#F2EDE4] hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${purchaseMode === "subscribe" ? "border-[#2A4331] bg-[#2A4331]" : "border-gray-400"}`}>
                    {purchaseMode === "subscribe" && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                  </div>
                  <div>
                    <h5 className="text-[13px] font-bold text-gray-800 flex items-center gap-1.5">
                      Subscribe & Save (20% Off) <span className="text-[10px] bg-[#2A4331] text-white px-1.5 py-0.5 rounded font-bold">Best Value</span>
                    </h5>
                    <p className="text-[10px] text-gray-500 mt-0.5">Free Shipping • Cancel anytime online • 30-day balance guarantee</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-[#2A4331] font-mono">${subscribePrice.toFixed(2)}</span>
                  <span className="text-[10px] text-gray-400 line-through font-mono block">${singlePrice.toFixed(2)}</span>
                </div>
              </button>

              {/* One Time Row */}
              <button
                onClick={() => setPurchaseMode("onetime")}
                className={`w-full p-4 border text-left rounded-xl transition-all flex items-center justify-between cursor-pointer ${
                  purchaseMode === "onetime" 
                    ? "border-[#2A4331] bg-[#F9F7F2]/80 ring-1 ring-[#2A4331]" 
                    : "border-[#F2EDE4] hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${purchaseMode === "onetime" ? "border-[#2A4331] bg-[#2A4331]" : "border-gray-400"}`}>
                    {purchaseMode === "onetime" && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                  </div>
                  <div>
                    <h5 className="text-[13px] font-bold text-gray-800">One-Time apothecary purchase</h5>
                    <p className="text-[10px] text-gray-500 mt-0.5">Standard single package, 30 servings of Original Blend</p>
                  </div>
                </div>
                <div>
                  <span className="text-sm font-bold text-gray-800 font-mono">${singlePrice.toFixed(2)}</span>
                </div>
              </button>
            </div>
          </div>

          {/* Add to Cart Area */}
          <div className="flex gap-3 items-center">
            {/* Qty Selector */}
            <div className="flex items-center border border-[#F2EDE4] rounded-xl bg-white w-32 justify-between">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-3 text-gray-400 hover:text-black cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold font-mono">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                 className="px-3 py-3 text-gray-400 hover:text-black cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handlePrimaryAddToCart}
              id="add-to-cart-action"
              className="flex-1 py-4 bg-[#2A4331] hover:bg-[#1E3524] text-white rounded-xl text-xs font-bold tracking-widest uppercase transition-all shadow-md shadow-[#2A4331]/10 hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" /> Add To Ritual Cart
            </button>
          </div>

          {/* Interactive Supplement Panel Accordion */}
          <div className="border border-[#F2EDE4] rounded-xl bg-white overflow-hidden text-left">
            <button
              onClick={() => setIsNutritionOpen(!isNutritionOpen)}
              id="nutrition-toggle-btn"
              className="w-full p-4 flex items-center justify-between text-xs font-bold text-gray-800 hover:bg-[#F9F7F2]/50 transition-colors"
            >
              <span className="flex items-center gap-1.5"><Layers className="w-4 h-4 text-[#2A4331]" /> View Supplement Nutrition Facts</span>
              {isNutritionOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            <AnimatePresence>
              {isNutritionOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-4 pb-4 border-t border-gray-100 font-mono text-[11px]"
                >
                  <div className="border-2 border-black p-3 space-y-2 mt-2">
                    <h5 className="text-sm font-bold tracking-tighter uppercase text-black border-b border-black pb-1">Supplement Facts</h5>
                    <p className="text-[10px]">Serving Size: 1 Scoop (6.0 grams)<br />Servings Per Container: 30</p>
                    
                    <div className="border-b-4 border-black text-xs font-bold flex justify-between py-1">
                      <span>Amount Per Serving</span>
                      <span>% Daily Value</span>
                    </div>

                    <div className="flex justify-between border-b border-gray-200 py-1 font-bold">
                      <span>Calories</span>
                      <span>15</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 py-1">
                      <span>Total Carbohydrate</span>
                      <span>3 g (1%*)</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 py-1">
                      <span>Dietary Fiber</span>
                      <span>2 g (7%*)</span>
                    </div>

                    <div className="border-b-4 border-black text-xs font-bold py-1">
                      Proprietary Adaptogen Blend (1,500 mg **)
                    </div>

                    <div className="flex justify-between border-b border-gray-200 pl-2 py-1 italic">
                      <span>Organic Lion&apos;s Mane Extract (Hericium erinaceus)</span>
                      <span>375 mg</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pl-2 py-1 italic">
                      <span>Organic Siberian Chaga Extract (Inonotus obliquus)</span>
                      <span>375 mg</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pl-2 py-1 italic">
                      <span>Organic Cordyceps militaris Extract</span>
                      <span>375 mg</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pl-2 py-1 italic">
                      <span>Organic Red Reishi Extract (Ganoderma lucidum)</span>
                      <span>375 mg</span>
                    </div>

                    <p className="text-[9px] pt-1.5 leading-tight">
                      * Percent Daily Values are based on a 2,000 calorie diet.<br />
                      ** Daily Value not established.<br />
                      **Other Ingredients:** Organic Fair-Trade Roasted Coffee Powder, Organic roasted chicory root, organic cocoa hulls powder.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Upsells Accessories Section */}
          <div className="p-5 border border-[#F2EDE4] rounded-2xl bg-white space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-gray-400">Complete Your Ritual (Special Upsells)</h4>
            <div className="space-y-3">
              {accessoriesUpsell.map((acc) => (
                <div key={acc.id} className="flex justify-between items-center text-xs border border-[#F2EDE4]/40 p-2 rounded-xl bg-[#F9F7F2]/50 hover:bg-white transition-all">
                  <div className="flex items-center gap-2.5">
                    <div className="w-12 h-12 bg-white rounded-lg border border-[#F2EDE4] overflow-hidden flex items-center justify-center shrink-0">
                      <img src={acc.image} alt={acc.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-left">
                      <h5 className="font-bold text-gray-800 leading-tight">{acc.name}</h5>
                      <span className="font-mono text-[10px] text-gray-500">${acc.price.toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleUpsellAddToCart(acc)}
                    className="py-1.5 px-3 bg-[#2A4331]/10 hover:bg-[#2A4331] text-[#2A4331] hover:text-white rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
