import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Sparkles, Zap } from "lucide-react";
import Button from "../components/Button";
import logoSpeedyWithBg from "../assets/speedy-logo-with-background.png";

// MOVED OUTSIDE
const TypingIndicator = () => (
  <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none w-fit border border-white/5 flex gap-1 items-center h-12">
    {[0, 1, 2].map((dot) => (
      <motion.div
        key={dot}
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          delay: dot * 0.2,
          ease: "easeInOut",
        }}
        className="w-2 h-2 bg-brand-teal rounded-full"
      />
    ))}
  </div>
);

const SpeedyAI = () => {
  // 0 = Greeting Only
  // 1 = User Replies
  // 2 = AI Thinking (Dots)
  // 3 = AI Final Answer
  const [chatStep, setChatStep] = useState(0);

  useEffect(() => {
    // Start the animation sequence when component mounts
    const sequence = [
      setTimeout(() => setChatStep(1), 1500), // 1.5s: User replies
      setTimeout(() => setChatStep(2), 3000), // 3.0s: AI starts thinking
      setTimeout(() => setChatStep(3), 5000), // 5.0s: AI answers
    ];

    return () => sequence.forEach(clearTimeout);
  }, []);

  return (
    <section className="py-16 md:py-24 px-4 md:px-12 bg-brand-navy relative overflow-hidden min-h-[80vh] flex items-center">
      {/* Dynamic Background */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-brand-teal/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center relative z-10">
        {/* --- LEFT COLUMN: CHAT UI --- */}
        <div className="order-2 md:order-1 perspective-1000">
          <motion.div
            initial={{ opacity: 0, rotateY: 15, x: -50 }}
            whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring" }}
            className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-6 shadow-[0_0_50px_-10px_rgba(0,0,0,0.5)] relative"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

            {/* Header */}
            <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-4">
              <div className="relative">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl overflow-hidden shadow-lg border border-white/10 relative z-10">
                  <img
                    src={logoSpeedyWithBg}
                    alt="Speedy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-brand-teal blur-xl opacity-50 animate-pulse z-0" />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-brand-navy rounded-full z-20"></div>
              </div>

              <div>
                <div className="font-bold text-lg md:text-xl text-white flex items-center gap-2">
                  Speedy <Sparkles size={14} className="text-yellow-400" />
                </div>
                <div className="text-xs text-brand-gray font-medium">
                  AI Assistant • Online
                </div>
              </div>
            </div>

            {/* Chat Area */}
            <div className="space-y-6 text-sm md:text-base font-medium min-h-[280px] flex flex-col justify-end">
              {/* 1. AI Greeting (Always Visible) */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3"
              >
                <div className="bg-white/10 text-white p-4 rounded-2xl rounded-tl-sm max-w-[85%] leading-relaxed shadow-sm border border-white/5">
                  Hello! 👋 I noticed your data load is expiring in 24 hours.
                </div>
              </motion.div>

              {/* 2. User Reply (Appears at Step 1) */}
              <AnimatePresence>
                {chatStep >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="flex justify-end"
                  >
                    <div className="bg-brand-teal text-white p-4 rounded-2xl rounded-tr-sm max-w-[80%] shadow-lg shadow-brand-teal/20">
                      Can you renew my usual Fiber 1500 plan?
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 3. Typing Indicator (Appears at Step 2, Disappears at Step 3) */}
              <AnimatePresence mode="wait">
                {chatStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{
                      opacity: 0,
                      scale: 0.5,
                      transition: { duration: 0.2 },
                    }}
                  >
                    <TypingIndicator />
                  </motion.div>
                )}

                {/* 4. Final Reply (Appears at Step 3) */}
                {chatStep >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="flex gap-3"
                  >
                    <div className="bg-white/10 text-white p-4 rounded-2xl rounded-tl-sm max-w-[90%] leading-relaxed border border-white/5">
                      <div className="flex items-center gap-2 mb-2 text-brand-teal font-bold text-xs uppercase tracking-wider">
                        <Zap size={12} fill="currentColor" /> Processed
                        instantly
                      </div>
                      Done! 🚀 You're connected for another 30 days. Receipt
                      sent.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Input Simulation */}
            <div className="mt-6 pt-4 border-t border-white/5 flex gap-3 opacity-40">
              <div className="h-10 md:h-12 bg-black/20 rounded-full flex-grow border border-white/5" />
              <div className="h-10 md:h-12 w-10 md:w-12 bg-brand-teal/20 rounded-full" />
            </div>
          </motion.div>
        </div>

        {/* --- RIGHT COLUMN: TEXT CONTENT --- */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-1 md:order-2 text-center md:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-teal/10 border border-brand-teal/20 text-brand-teal text-sm font-bold mb-6">
            <Sparkles size={16} /> Powered by Advanced AI
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
            Meet Speedy.
          </h2>

          <h3 className="text-xl md:text-3xl font-light text-brand-gray mb-6">
            Your 24/7 Smart Assistant that actually helps.
          </h3>

          <p className="text-gray-400 mb-10 text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
            Forget waiting on hold. Speedy can diagnose your internet, process
            payments, and answer account questions in{" "}
            <span className="text-white font-semibold">milliseconds</span>.
          </p>

          {/* --- SIDE-BY-SIDE BUTTONS ON MOBILE --- */}
          <div className="flex flex-row gap-3 justify-center md:justify-start w-full">
            <Button
              variant="primary"
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 md:px-8 py-3 md:py-4 text-sm md:text-lg shadow-xl shadow-brand-teal/20 whitespace-nowrap"
            >
              Chat Now <MessageSquare size={18} />
            </Button>
            <button className="flex-1 md:flex-none px-4 md:px-8 py-3 md:py-4 rounded-full border border-white/20 text-white text-sm md:text-lg font-semibold hover:bg-white/10 transition-all whitespace-nowrap">
              View Info
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SpeedyAI;
