"use client";

import React, { useState } from "react";
import { Star, ShieldCheck, ThumbsUp, Sparkles, CheckCircle2 } from "lucide-react";

export default function Reviews() {
  const [reviews, setReviews] = useState([
    {
      name: "Marcus V.",
      rating: 5,
      date: "2 days ago",
      title: "No more midday tremors!",
      comment: "Swapped my afternoon espressos for XMushroom Coffee. The difference is night and day. I don't feel that heavy nervous adrenaline surge and my focus remains incredibly constant until evening. My gut is also super relieved.",
      verified: true,
      category: "Focus & Productivity"
    },
    {
      name: "Sarah G.",
      rating: 5,
      date: "1 week ago",
      title: "Clarity on a whole other tier",
      comment: "I study complex systems coding and Lion's Mane is no joke. I feel like my brain state stays organized. No afternoon slumps and I sleep peacefully at night without the caffeine sleep disruption. Strongly recommend the subscription!",
      verified: true,
      category: "Sustained Stamina"
    },
    {
      name: "Dr. Evelyn T.",
      rating: 5,
      date: "2 weeks ago",
      title: "An exceptional prebiotic alternative",
      comment: "As a health consultant, I always research prebiotic integrity. The certified organic Siberian Chaga in this coffee keeps acidic gut bloating at bay. It's gentle, highly alkaline, and extremely palatable as a breakfast latte.",
      verified: true,
      category: "Gut Harmony"
    },
    {
      name: "Jordan K.",
      rating: 4,
      date: "3 weeks ago",
      title: "Remarkable stamina buffer",
      comment: "Love drinking a warm cup 30 minutes before my calisthenics routines. Cordyceps increases physical respiration and I can power through active sprints without a rapid drop in heart performance.",
      verified: true,
      category: "Sustained Stamina"
    }
  ]);

  // Form Inputs
  const [newName, setNewName] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newMsg, setNewMsg] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [newCat, setNewCat] = useState("Focus & Productivity");
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newMsg.trim() || !newTitle.trim()) return;

    const added = {
      name: newName,
      rating: newRating,
      date: "Just Now",
      title: newTitle,
      comment: newMsg,
      verified: true,
      category: newCat
    };

    setReviews([added, ...reviews]);
    setNewName("");
    setNewTitle("");
    setNewMsg("");
    setIsSubmitSuccess(true);
    setTimeout(() => setIsSubmitSuccess(false), 3000);
  };

  return (
    <section id="reviews-section" className="py-20 bg-white border-b border-[#ecd9c6]">
      <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column - UGC Statistics & Review Form */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="space-y-2">
            <span className="text-[10px] bg-[#1c352d]/10 border border-[#1c352d]/15 text-[#1c352d] px-3 py-1 rounded-full uppercase tracking-widest font-mono font-bold inline-block">
              UGC Social Proof
            </span>
            <h2 className="text-3xl font-extrabold text-[#2c221e] tracking-tight">
              Loved By Thousands Of Biohackers
            </h2>
            <div className="flex items-center gap-2 pt-1">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="text-xs font-bold font-mono text-gray-900">4.9 / 5.0 Rating</span>
            </div>
            <p className="text-xs text-gray-400">Based on 5,400+ verified customer records across North America.</p>
          </div>

          {/* Review submission Form */}
          <form onSubmit={handleSubmitReview} className="p-5 border border-[#ecd9c6] rounded-2xl bg-[#faf7f2] space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#4e3629]">Leave Your Coffee Review</h4>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Taylor S."
                  className="w-full p-2 bg-white border border-[#ecd9c6] rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Ritual category</label>
                <select
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value)}
                  className="w-full p-2 bg-white border border-[#ecd9c6] rounded-lg text-xs"
                >
                  <option>Focus & Productivity</option>
                  <option>Sustained Stamina</option>
                  <option>Gut Harmony</option>
                  <option>Stress Adaptor</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Short review Title</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Game changer cognitive energy"
                className="w-full p-2 bg-white border border-[#ecd9c6] rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Review Description</label>
              <textarea
                required
                rows={3}
                value={newMsg}
                onChange={(e) => setNewMsg(e.target.value)}
                placeholder="How has swapping caffeine jitters affected your morning workflow?"
                className="w-full p-2 bg-white border border-[#ecd9c6] rounded-lg text-xs"
              />
            </div>

            <div className="flex justify-between items-center">
              {/* Rating picker */}
              <div className="flex gap-1 items-center">
                <span className="text-[10px] text-gray-400 font-bold uppercase mr-1">Rating:</span>
                {[...Array(5)].map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setNewRating(i + 1)}
                    className="cursor-pointer"
                  >
                    <Star className={`w-4 h-4 ${i < newRating ? "text-amber-400 fill-current" : "text-gray-300"}`} />
                  </button>
                ))}
              </div>

              <button
                type="submit"
                className="py-2 px-4 bg-[#1c352d] text-white text-xs font-bold rounded-lg hover:bg-[#2c4e43] transition-all cursor-pointer"
              >
                Post Review
              </button>
            </div>

            {isSubmitSuccess && (
              <p className="text-[10px] text-emerald-700 font-mono font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Thank you! Your verified review is published.
              </p>
            )}
          </form>
        </div>

        {/* Right Column - Customer Review Grid List */}
        <div className="lg:col-span-7 space-y-4 overflow-y-auto max-h-[520px] pr-2">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-4 border border-[#ecd9c6] rounded-xl bg-white space-y-2 text-left shadow-2xs hover:border-[#4e3629]/40 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xs font-bold text-gray-900">{rev.name}</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="flex text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                    {rev.verified && (
                      <span className="text-[9px] text-[#1c352d] font-mono font-bold uppercase flex items-center gap-0.5 bg-emerald-50 border border-emerald-100 px-1 rounded">
                        <ShieldCheck className="w-2.5 h-2.5" /> Verified Purchase
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-[10px] text-gray-400 font-mono">{rev.date}</div>
              </div>

              <div className="space-y-1">
                <h5 className="text-xs font-bold text-[#c5a880]">{rev.title}</h5>
                <p className="text-xs text-gray-600 leading-relaxed font-sans">{rev.comment}</p>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-gray-100 text-[10px] text-gray-400">
                <span>Core Target: <span className="font-bold text-[#1c352d]">{rev.category}</span></span>
                <button className="flex items-center gap-1 hover:text-[#1c352d] cursor-pointer">
                  <ThumbsUp className="w-3 h-3" /> Helpful (20)
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
