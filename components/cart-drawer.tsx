"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem } from "@/lib/types";
import { X, ShoppingBag, Plus, Minus, Trash, Tag, Lock, CreditCard, ChevronRight, CheckCircle2, Truck, Calendar, Sparkles, Shield, RefreshCw } from "lucide-react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState("");
  const [activeDiscount, setActiveDiscount] = useState<number>(0); // e.g. 0.20 for 20% off
  const [discountError, setDiscountError] = useState("");
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1); // 1 = Address, 2 = Payment, 3 = Confirmation

  // Checkout inputs
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    address: "",
    city: "",
    postal: "",
    cardNumber: "",
    cardExpiry: "",
    cardCVV: ""
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [ledgerNumber] = useState(() => Math.floor(100000 + Math.random() * 900000));

  const applyPromoCode = () => {
    setDiscountError("");
    if (promoCode.toUpperCase() === "XM20" || promoCode.toUpperCase() === "MUSHROOM20") {
      setActiveDiscount(0.20);
    } else {
      setDiscountError("Invalid coupon code. Try XM20.");
    }
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = subtotal * activeDiscount;
  const isSubscriptionIncluded = cartItems.some(i => i.isSubscription);
  const shipping = subtotal > 50 || isSubscriptionIncluded ? 0 : 5.95;
  const total = subtotal - discountAmount + shipping;

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (checkoutStep === 1) {
      if (!formData.email.includes("@")) errs.email = "Please input a valid email.";
      if (!formData.name) errs.name = "Full name is required.";
      if (!formData.address) errs.address = "Shipping address is required.";
      if (!formData.city) errs.city = "City is required.";
      if (!formData.postal) errs.postal = "Postal code is required.";
    } else if (checkoutStep === 2) {
      if (formData.cardNumber.replace(/\s/g, "").length < 16) errs.cardNumber = "Enter a valid 16-digit card number.";
      if (!formData.cardExpiry.includes("/")) errs.cardExpiry = "Expiry format MM/YY.";
      if (formData.cardCVV.length < 3) errs.cardCVV = "CVV must be 3 digits.";
    }
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (validateForm()) {
      if (checkoutStep < 3) {
        setCheckoutStep((s) => s + 1);
      }
    }
  };

  const completeOrder = () => {
    if (validateForm()) {
      setCheckoutStep(3); // Go to Order success page
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              id="shopping-cart-drawer"
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#FDFBF7] shadow-[0_0_50px_rgba(0,0,0,0.3)] flex flex-col justify-between"
            >
              {/* Cart Drawer Header */}
              <div className="p-5 border-b border-[#F2EDE4] bg-white flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#2A4331]" />
                  <h3 className="font-serif font-semibold text-[#2D241E] text-base">Your Ritual Cart</h3>
                  <span className="text-xs bg-[#2A4331] text-white px-2 py-0.5 rounded-full font-bold font-mono">
                    {cartItems.reduce((acc, it) => acc + it.quantity, 0)}
                  </span>
                </div>
                <button
                  onClick={onClose}
                  id="close-cart-btn"
                  className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500 hover:text-black" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-16 h-16 bg-[#F2EDE4] text-[#2D241E] rounded-full flex items-center justify-center mx-auto">
                      <ShoppingBag className="w-8 h-8 text-[#2A4331]" />
                    </div>
                    <div>
                      <h4 className="font-serif font-semibold text-[#2D241E] text-sm">Your Cart is Empty</h4>
                      <p className="text-xs text-gray-400 mt-1 max-w-xs mx-auto leading-relaxed">
                        Ready to swap acidic jitters for clean focus? Choose the Original Blend to start.
                      </p>
                    </div>
                    <button
                      onClick={onClose}
                      className="text-xs font-bold text-[#2A4331] underline hover:text-[#2D241E] transition-colors cursor-pointer"
                    >
                      Browse Our Collections
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 border border-[#F2EDE4] rounded-xl bg-white flex gap-3 shadow-xs relative"
                    >
                      <div className="w-16 h-16 rounded-lg bg-[#F9F7F2] border border-[#F2EDE4] overflow-hidden flex items-center justify-center shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="flex-1 space-y-1 pr-6">
                        <div className="flex items-start justify-between">
                          <h4 className="text-xs font-bold text-[#2D241E] line-clamp-1">{item.name}</h4>
                        </div>
                        {item.isSubscription && (
                          <span className="text-[9px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded border border-emerald-200 uppercase font-mono font-bold inline-block">
                            Monthly Refill - Save 20%
                          </span>
                        )}
                        <p className="text-xs font-bold text-[#2A4331]">${item.price.toFixed(2)}</p>

                        {/* Quantity Counter */}
                        <div className="flex items-center gap-2 mt-2 w-28 border border-[#F2EDE4] rounded-lg overflow-hidden bg-[#F9F7F2]">
                          <button
                            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                            className="px-2 py-1 text-gray-400 hover:text-black cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="flex-1 text-center text-xs font-semibold font-mono">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                            className="px-2 py-1 text-gray-400 hover:text-black cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="absolute top-3 right-3 text-gray-300 hover:text-red-500 transition-colors cursor-pointer"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}

                {/* Free Delivery Boost Metric */}
                {cartItems.length > 0 && subtotal < 50 && !isSubscriptionIncluded && (
                  <div className="p-3 bg-[#F2EDE4]/40 border border-[#F2EDE4] rounded-xl text-xs flex justify-between items-center gap-3">
                    <p className="text-gray-600">
                      Add <span className="font-bold text-[#2A4331]">${(50 - subtotal).toFixed(2)}</span> more for **FREE shipping**!
                    </p>
                    <div className="w-16 bg-[#F2EDE4] rounded-full h-1.5">
                      <div className="h-full bg-[#2A4331]" style={{ width: `${(subtotal / 50) * 100}%` }}></div>
                    </div>
                  </div>
                )}
                {cartItems.length > 0 && (subtotal >= 50 || isSubscriptionIncluded) && (
                  <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-xs flex items-center gap-2 text-emerald-800">
                    <Truck className="w-4 h-4" />
                    <span>Congrats! You unlocked **Free Worldwide Shipping**!</span>
                  </div>
                )}
              </div>

              {/* Cart Drawer Footer */}
              {cartItems.length > 0 && (
                <div className="p-5 bg-white border-t border-[#F2EDE4] space-y-4 shadow-[0_-4px_20px_rgba(40,30,20,0.03)]">
                  {/* Promo Input */}
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Coupon: XM20"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="w-full bg-[#FDFBF7] border border-[#F2EDE4] rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-[#2A4331]"
                      />
                    </div>
                    <button
                      onClick={applyPromoCode}
                      className="px-4 py-2 border border-[#2A4331] hover:bg-[#2A4331] hover:text-white rounded-xl text-xs font-semibold text-[#2A4331] transition-all cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {discountError && <p className="text-[10px] text-red-500 font-medium font-mono pl-1">{discountError}</p>}
                  {activeDiscount > 0 && (
                    <p className="text-[11px] text-emerald-700 font-mono font-semibold pl-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Coupon Applied: XM20 (20% Off subtotal!)
                    </p>
                  )}

                  {/* Pricing Overview */}
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-gray-500">
                      <span>Subtotal</span>
                      <span className="font-mono">${subtotal.toFixed(2)}</span>
                    </div>
                    {activeDiscount > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>Coupon Savings</span>
                        <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-gray-500">
                      <span>Shipping</span>
                      <span className="font-mono">
                        {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-gray-900 border-t border-[#F2EDE4] pt-2 text-sm">
                      <span>Grand Total</span>
                      <span className="font-mono text-[#2A4331]">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <button
                    onClick={() => setIsCheckoutOpen(true)}
                    id="trigger-checkout-btn"
                    className="w-full py-3.5 bg-[#2A4331] hover:bg-[#1E3524] text-white rounded-xl text-xs font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-[#2A4331]/10 transition-all"
                  >
                    Proceed to Secure Checkout <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SECURE CHECKOUT EXPERIMENTAL SCREEN */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-3xl bg-[#FDFBF7] border border-[#F2EDE4] rounded-2xl shadow-[0_24px_64px_rgba(40,30,20,0.15)] flex flex-col md:flex-row overflow-hidden max-h-[90vh]"
            >
              <button
                onClick={() => {
                  setIsCheckoutOpen(false);
                  setCheckoutStep(1);
                }}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white hover:bg-gray-100 transition-all z-20"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>

              {/* Checkout Form Content */}
              {checkoutStep !== 3 ? (
                <>
                  <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                    {/* Multi step timeline */}
                    <div className="flex justify-around items-center border-b border-[#F2EDE4] pb-4">
                      <div className="flex items-center gap-2">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${checkoutStep >= 1 ? "bg-[#2A4331] text-white" : "bg-gray-200 text-gray-500"}`}>1</span>
                        <span className={`text-[11px] font-bold ${checkoutStep >= 1 ? "text-black" : "text-gray-400"}`}>Shipping</span>
                      </div>
                      <div className="w-12 h-px bg-gray-300"></div>
                      <div className="flex items-center gap-2">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${checkoutStep >= 2 ? "bg-[#2A4331] text-white" : "bg-gray-200 text-gray-500"}`}>2</span>
                        <span className={`text-[11px] font-bold ${checkoutStep >= 2 ? "text-black" : "text-gray-400"}`}>Secure Payment</span>
                      </div>
                    </div>

                    <h3 className="text-base font-serif font-semibold text-[#2D241E]">
                      {checkoutStep === 1 ? "Shipping Destination" : "Secure Payment Gateway"}
                    </h3>

                    {checkoutStep === 1 && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] uppercase tracking-wider font-bold text-gray-400 mb-1">Email for updates</label>
                            <input
                              type="email"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              placeholder="you@domain.com"
                              className="w-full p-2.5 bg-white border border-[#F2EDE4] rounded-xl text-xs focus:outline-none focus:border-[#2A4331]"
                            />
                            {formErrors.email && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.email}</p>}
                          </div>
                          <div>
                            <label className="block text-[11px] uppercase tracking-wider font-bold text-gray-400 mb-1">Full Delivery Name</label>
                            <input
                              type="text"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              placeholder="John Doc"
                              className="w-full p-2.5 bg-white border border-[#F2EDE4] rounded-xl text-xs focus:outline-none focus:border-[#2A4331]"
                            />
                            {formErrors.name && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.name}</p>}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] uppercase tracking-wider font-bold text-gray-400 mb-1">Address Line 1</label>
                          <input
                            type="text"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            placeholder="128 Rainforest Ridge Rd"
                            className="w-full p-2.5 bg-white border border-[#F2EDE4] rounded-xl text-xs focus:outline-none focus:border-[#2A4331]"
                          />
                          {formErrors.address && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.address}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] uppercase tracking-wider font-bold text-gray-400 mb-1">Town / City</label>
                            <input
                              type="text"
                              value={formData.city}
                              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                              placeholder="Boulder"
                              className="w-full p-2.5 bg-white border border-[#F2EDE4] rounded-xl text-xs focus:outline-none focus:border-[#2A4331]"
                            />
                            {formErrors.city && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.city}</p>}
                          </div>
                          <div>
                            <label className="block text-[11px] uppercase tracking-wider font-bold text-gray-400 mb-1">Postal / Zip</label>
                            <input
                              type="text"
                              value={formData.postal}
                              onChange={(e) => setFormData({ ...formData, postal: e.target.value })}
                              placeholder="80301"
                              className="w-full p-2.5 bg-white border border-[#F2EDE4] rounded-xl text-xs focus:outline-none focus:border-[#2A4331]"
                            />
                            {formErrors.postal && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.postal}</p>}
                          </div>
                        </div>

                        <button
                          onClick={handleNextStep}
                          id="checkout-step1-btn"
                          className="w-full py-3 bg-[#2A4331] text-white text-xs font-bold tracking-wider rounded-xl uppercase hover:bg-[#1E3524] cursor-pointer transition-all mt-4"
                        >
                          Continue to Payment details
                        </button>
                      </div>
                    )}

                    {checkoutStep === 2 && (
                      <div className="space-y-4">
                        <div className="p-3 bg-white border border-[#F2EDE4] rounded-xl flex items-center justify-between text-xs">
                          <span className="flex items-center gap-1.5 text-gray-600"><Lock className="w-3.5 h-3.5 text-emerald-600" /> Fully Encrypted Gateway</span>
                          <span className="text-gray-400 font-mono">PCI-DSS Level 1</span>
                        </div>

                        <div>
                          <label className="block text-[11px] uppercase tracking-wider font-bold text-gray-400 mb-1">Cardholder Name</label>
                          <input
                            type="text"
                            defaultValue={formData.name}
                            className="w-full p-2.5 bg-white border border-[#F2EDE4] rounded-xl text-xs focus:outline-none focus:border-[#2A4331]"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] uppercase tracking-wider font-bold text-gray-400 mb-1">Virtual Card Number</label>
                          <div className="relative">
                            <CreditCard className="w-4 h-4 absolute left-3 top-3.5 text-gray-400" />
                            <input
                              type="text"
                              value={formData.cardNumber}
                              onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                              placeholder="4242 4242 4242 4242"
                              maxLength={19}
                              className="w-full p-2.5 pl-10 bg-white border border-[#F2EDE4] rounded-xl text-xs focus:outline-none focus:border-[#2A4331] font-mono"
                            />
                          </div>
                          {formErrors.cardNumber && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.cardNumber}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] uppercase tracking-wider font-bold text-gray-400 mb-1">Expiry Date</label>
                            <input
                              type="text"
                              value={formData.cardExpiry}
                              onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                              placeholder="MM/YY"
                              maxLength={5}
                              className="w-full p-2.5 bg-white border border-[#F2EDE4] rounded-xl text-xs focus:outline-none focus:border-[#2A4331] font-mono"
                            />
                            {formErrors.cardExpiry && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.cardExpiry}</p>}
                          </div>
                          <div>
                            <label className="block text-[11px] uppercase tracking-wider font-bold text-gray-400 mb-1">Security Code (CVV)</label>
                            <input
                              type="password"
                              value={formData.cardCVV}
                              onChange={(e) => setFormData({ ...formData, cardCVV: e.target.value })}
                              placeholder="3-digits"
                              maxLength={3}
                              className="w-full p-2.5 bg-white border border-[#F2EDE4] rounded-xl text-xs focus:outline-none focus:border-[#2A4331] font-mono"
                            />
                            {formErrors.cardCVV && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.cardCVV}</p>}
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => setCheckoutStep(1)}
                            className="px-4 py-3 border border-gray-300 text-gray-600 font-bold rounded-xl text-xs uppercase hover:bg-gray-100"
                          >
                            Back
                          </button>
                          <button
                            onClick={completeOrder}
                            id="complete-order-btn"
                            className="flex-1 py-3 bg-[#2A4331] text-white text-xs font-bold tracking-wider rounded-xl uppercase hover:bg-[#1E3524] cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-[#2A4331]/10"
                          >
                            <Lock className="w-3.5 h-3.5" /> Transact & Place Order: ${total.toFixed(2)}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Pricing and Cart overview - Right column */}
                  <div className="w-full md:w-80 bg-[#F2EDE4]/30 border-t md:border-t-0 md:border-l border-[#F2EDE4] p-6 space-y-4 overflow-y-auto">
                    <h4 className="text-xs uppercase tracking-widest font-bold text-[#2D241E]">Order Checklist</h4>
                    <div className="space-y-3">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-2 items-center text-xs justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-gray-650 font-mono">{item.quantity}x</span>
                            <span className="truncate max-w-[130px] font-medium">{item.name}</span>
                          </div>
                          <span className="font-mono text-gray-650">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-[#F2EDE4] pt-3 space-y-1.5 text-xs text-gray-600">
                      <div className="flex justify-between">
                        <span>Items subtotal</span>
                        <span className="font-mono">${subtotal.toFixed(2)}</span>
                      </div>
                      {activeDiscount > 0 && (
                        <div className="flex justify-between text-emerald-850 font-medium">
                          <span>Discount (XM20)</span>
                          <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>Priority shipping</span>
                        <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                      </div>
                      <div className="flex justify-between font-bold text-black border-t border-[#F2EDE4] pt-2 text-sm">
                        <span>Total Due</span>
                        <span className="font-mono text-[#2A4331]">${total.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-[#F2EDE4] rounded-xl text-[10px] text-gray-500 space-y-2">
                      <div className="flex items-center gap-1.5 text-[#2A4331] font-bold">
                        <Shield className="w-3.5 h-3.5 text-[#D4AF37]" /> Guarantee Seal
                      </div>
                      <p>
                        Every purchase is protected by our triple adaptogen promise: pristine purity, scientific concentrations, and absolute taste fulfillment.
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                // SUCCESS SCREEN - CONFIRMATION
                <div className="flex-1 p-8 text-center space-y-6 flex flex-col justify-center items-center">
                  <motion.div
                    initial={{ scale: 0.5, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="w-16 h-16 bg-[#2A4331] text-white rounded-full flex items-center justify-center shadow-lg"
                  >
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>

                  <div className="space-y-2">
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 px-3 py-1 font-mono uppercase rounded-full font-bold">
                      WooCommerce Transaction Success
                    </span>
                    <h2 className="text-xl font-serif font-semibold text-[#2D241E] tracking-tight">Your Coffee Ritual is Initiated!</h2>
                    <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
                      Thank you for ordering, **{formData.name}**! A confirmation email has been dispatched to **{formData.email}**. Your digital coffee ledger number is **XM-{ledgerNumber}**.
                    </p>
                  </div>

                  {/* Delivery Timeline info */}
                  <div className="w-full max-w-md bg-white border border-[#F2EDE4] p-4 rounded-xl text-left space-y-3 text-xs shadow-xs">
                    <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                      <Truck className="w-4 h-4 text-[#2A4331]" />
                      <span className="font-bold">Shipping Priority: Ground Elixir Refill</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-0.5">
                        <span className="text-[10px] uppercase text-gray-400 font-bold">Packaged & Blended</span>
                        <p className="font-semibold text-gray-800 flex items-center gap-1">Today <Calendar className="w-3 h-3" /></p>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[10px] uppercase text-gray-400 font-bold">Estimated Arrival</span>
                        <p className="font-semibold text-[#2A4331]">3-5 Business Days</p>
                      </div>
                    </div>
                    <p className="text-[10px] text-gray-400 leading-relaxed pt-1.5 border-t border-gray-100">
                      **Standard Shipping Address:** {formData.address}, {formData.city}, {formData.postal}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        onClearCart();
                        setIsCheckoutOpen(false);
                        onClose();
                        setCheckoutStep(1);
                      }}
                      id="continue-shopping-success-btn"
                      className="py-3 px-6 bg-[#2A4331] text-white text-xs font-bold tracking-wider rounded-xl uppercase hover:bg-[#1E3524] shadow-md transition-all cursor-pointer"
                    >
                      Return to Storefront
                    </button>
                    <button
                      onClick={() => {
                        onClearCart();
                        setIsCheckoutOpen(false);
                        onClose();
                        setCheckoutStep(1);
                        window.open("https://ai.studio/build", "_blank");
                      }}
                      className="py-3 px-4 border border-[#2A4331] text-[#2A4331] hover:bg-gray-50 text-xs font-bold tracking-wider rounded-xl uppercase transition-all cursor-pointer"
                    >
                      Export Store Ledger
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
