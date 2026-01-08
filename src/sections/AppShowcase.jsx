import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Zap,
  Gift,
  ShoppingBag,
  MessageCircle,
  Play,
  Pause,
} from "lucide-react";

// --- ASSETS ---
import logoLifeIcon from "../assets/pclife-app-icon.png";
import logoLifeText from "../assets/pclife-text.png";
import heroPhone from "../assets/app_hero_mockup.png";
import coinBadge from "../assets/3d_coin_badge.png";
import speedGraph from "../assets/data_speed_ui.png";

// Missing assets handled via conditional rendering below

const AppShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const scrollContainerRef = useRef(null);

  // Card Data for the dots
  const cards = [
    { id: "hero" },
    { id: "rewards" },
    { id: "speed" },
    { id: "shop" },
    { id: "support" },
  ];

  // Handle Scroll Detection
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      // Simple calculation to find which card is mostly visible
      const index = Math.round(scrollLeft / (clientWidth * 0.5));
      // Clamp index to prevent out of bounds
      const safeIndex = Math.min(Math.max(index, 0), cards.length - 1);
      setActiveIndex(safeIndex);
    }
  };

  // Auto-play logic
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        if (scrollContainerRef.current) {
          const nextIndex = (activeIndex + 1) % cards.length;
          // We scroll based on card width roughly
          const cardWidth = scrollContainerRef.current.children[0].clientWidth;
          scrollContainerRef.current.scrollTo({
            left: nextIndex * cardWidth,
            behavior: "smooth",
          });
          setActiveIndex(nextIndex);
        }
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [activeIndex, isPlaying]);

  // --- STYLES ---
  // Updated dimensions for the "Apple Horizontal Scroll" look on Desktop
  const cardBaseClass =
    "min-w-[85vw] md:min-w-[400px] snap-center h-[500px] relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] shadow-lg flex flex-col transition-transform duration-300 hover:scale-[1.01]";
  const iconBaseClass =
    "w-12 h-12 rounded-full flex items-center justify-center mb-4";

  return (
    <section id="app" className="py-24 bg-brand-light relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12 relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold text-brand-navy tracking-tight mb-4">
            Power in your pocket.
          </h2>
          <p className="text-lg text-brand-gray max-w-2xl mx-auto">
            Manage your entire internet experience in one sleek interface.
          </p>
        </div>

        {/* --- HORIZONTAL SCROLL CONTAINER (Desktop & Mobile) --- */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          onTouchStart={() => setIsPlaying(false)}
          onMouseEnter={() => setIsPlaying(false)} // Pause on hover for desktop users
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-24 px-4 md:px-0"
          style={{ scrollBehavior: "smooth" }}
        >
          {/* 1. HERO CARD (Wider on Desktop) */}
          <div className={`${cardBaseClass} md:min-w-[800px] bg-brand-navy`}>
            <div className="flex flex-col md:flex-row h-full">
              {/* Content */}
              <div className="relative z-20 p-8 md:p-12 flex flex-col justify-center w-full md:w-1/2">
                <div className="flex items-center gap-3 mb-6">
                  {logoLifeIcon && (
                    <img
                      src={logoLifeIcon}
                      alt="Icon"
                      className="w-12 h-12 rounded-xl shadow-lg"
                    />
                  )}
                  {logoLifeText && (
                    <img
                      src={logoLifeText}
                      alt="PC Life+"
                      className="h-6 w-auto brightness-0 invert opacity-90"
                    />
                  )}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                  Total Control.
                </h3>
                <p className="text-brand-gray text-lg mb-8">
                  View balance, check speed, and load data instantly.
                </p>
                <button className="inline-flex items-center justify-center gap-2 bg-brand-teal text-white px-6 py-3 rounded-full font-semibold hover:bg-brand-sky hover:text-brand-navy transition-all w-full md:w-auto">
                  Download App <ArrowRight size={18} />
                </button>
              </div>
              {/* Image */}
              <div className="relative w-full md:w-1/2 h-full flex items-end justify-center md:justify-end mt-4 md:mt-0">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-brand-teal/30 blur-[80px] rounded-full pointer-events-none" />
                {heroPhone ? (
                  <img
                    src={heroPhone}
                    alt="App Dashboard"
                    className="relative z-10 w-[260px] md:w-[400px] max-w-none object-contain md:absolute md:bottom-[-40px] md:right-[-40px] drop-shadow-2xl"
                  />
                ) : (
                  <div className="relative z-10 w-[280px] h-[400px] bg-gray-800 rounded-t-3xl border-8 border-gray-700 flex items-center justify-center text-gray-500">
                    No Image
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 2. REWARDS CARD */}
          <div className={`${cardBaseClass} bg-white border border-gray-200`}>
            <div className="p-8 relative z-10 h-full flex flex-col">
              <div
                className={`${iconBaseClass} bg-brand-orange/10 text-brand-orange`}
              >
                <Gift size={24} />
              </div>
              <h4 className="text-2xl font-bold text-brand-navy mb-2">
                SurfCoins
              </h4>
              <p className="text-brand-gray">Earn points with every top-up.</p>
              <div className="mt-auto flex justify-center">
                {coinBadge && (
                  <img
                    src={coinBadge}
                    alt="Rewards"
                    className="w-48 h-48 object-contain drop-shadow-lg"
                  />
                )}
              </div>
            </div>
          </div>

          {/* 3. SPEED CARD */}
          <div className={`${cardBaseClass} bg-brand-navy`}>
            <div className="absolute inset-0 bg-gradient-to-br from-brand-navy to-black" />
            <div className="p-8 relative z-10 h-full flex flex-col text-white">
              <div
                className={`${iconBaseClass} bg-brand-teal/20 text-brand-teal`}
              >
                <Zap size={24} />
              </div>
              <h4 className="text-2xl font-bold mb-2">Real-time Stats</h4>
              <p className="text-gray-400">Monitor your internet speed.</p>
              <div className="mt-auto flex justify-center">
                {speedGraph && (
                  <img
                    src={speedGraph}
                    alt="Speed"
                    className="w-full h-40 object-contain opacity-80 object-bottom"
                  />
                )}
              </div>
            </div>
          </div>

          {/* 4. SHOP CARD */}
          <div className={`${cardBaseClass} bg-white border border-gray-200`}>
            <div className="p-8 relative z-10 h-full flex flex-col">
              <div
                className={`${iconBaseClass} bg-brand-navy/10 text-brand-navy`}
              >
                <ShoppingBag size={24} />
              </div>
              <h4 className="text-2xl font-bold text-brand-navy mb-2">
                Shop & Load
              </h4>
              <p className="text-brand-gray">
                Top up coins, Subscribe to plans, Shop PC Products
              </p>

              <div className="mt-auto relative h-40 w-full">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-8 right-12 w-28 h-28 bg-brand-red rounded-2xl shadow-xl flex items-center justify-center text-white font-bold text-sm z-10"
                >
                  Load
                </motion.div>
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 5,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  className="absolute bottom-4 left-12 w-28 h-28 bg-brand-teal rounded-2xl shadow-lg flex items-center justify-center text-white font-bold text-sm opacity-90"
                >
                  Promo
                </motion.div>
              </div>
            </div>
          </div>

          {/* 5. SUPPORT CARD */}
          <div className={`${cardBaseClass} bg-brand-navy overflow-hidden`}>
            <div className="absolute top-[-50%] right-[-50%] w-full h-full bg-brand-teal/10 rounded-full blur-3xl" />
            <div className="p-8 relative z-10 h-full flex flex-col text-white">
              <div className={`${iconBaseClass} bg-white/10 text-white`}>
                <MessageCircle size={24} />
              </div>
              <h4 className="text-2xl font-bold mb-2">24/7 Support</h4>
              <p className="text-gray-400">Chat with us anytime.</p>

              <div className="mt-auto flex flex-col items-center gap-4 mb-4">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl rounded-tl-none self-start max-w-[80%]">
                  <span className="text-sm text-gray-200">
                    My internet is slow...
                  </span>
                </div>
                <div className="bg-brand-teal p-4 rounded-2xl rounded-tr-none self-end max-w-[80%] shadow-lg">
                  <span className="text-sm font-medium text-white">
                    Let me fix that! 🚀
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- STICKY SCROLL BAR (Desktop & Mobile) --- */}
        {/* Positioned absolutely at bottom-10, centered */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4 z-30">
          <div className="bg-[#1d1d1f]/90 backdrop-blur-md px-4 py-3 rounded-full flex items-center gap-3 shadow-2xl border border-white/10">
            {cards.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsPlaying(false);
                  const cardWidth =
                    scrollContainerRef.current.children[0].clientWidth;
                  scrollContainerRef.current.scrollTo({
                    left: idx * cardWidth,
                    behavior: "smooth",
                  });
                }}
                className={`transition-all duration-500 ease-out rounded-full cursor-pointer ${
                  activeIndex === idx
                    ? "w-8 h-2 bg-white"
                    : "w-2 h-2 bg-gray-500 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 bg-[#1d1d1f]/90 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-2xl border border-white/10 hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause size={18} fill="currentColor" />
            ) : (
              <Play size={18} fill="currentColor" className="ml-1" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
