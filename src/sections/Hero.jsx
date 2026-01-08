import React, { useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { Wifi, Zap, ShieldCheck, Activity, ArrowRight } from "lucide-react";
import Button from "../components/Button";

// We can keep 'speed' as a simple number now, motion hooks will handle the animation
const TARGET_SPEED = 70;
const PING = 3;
const STABILITY = 99.9;

const Hero = () => {
  // 1. Create a spring-based motion value.
  // It starts at 0 and will animate to its target.
  const speed = useSpring(0, {
    stiffness: 40,
    damping: 20,
    mass: 0.5,
  });

  // 2. Create transformed values for display, without triggering re-renders
  // For the 0-100 number text
  const displaySpeed = useTransform(speed, (v) => v.toFixed(0));

  // For the circular progress bar (maps 0-100 speed to 0-1 circumference)
  const CIRCLE_RADIUS = 88;
  const CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;
  const strokeDashoffset = useTransform(
    speed,
    [0, TARGET_SPEED],
    [CIRCUMFERENCE, 0]
  );

  // 3. Trigger the animation when the component is viewed
  useEffect(() => {
    // Set the target value for the spring. It will animate automatically.
    // We add a small delay so the animation is more visible after load
    const timer = setTimeout(() => {
      speed.set(TARGET_SPEED);
    }, 500);

    return () => clearTimeout(timer);
  }, [speed]); // 'speed' is stable, this runs once

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-navy pt-24 pb-12 md:pb-20">
      {/* --- 1. DYNAMIC AURORA BACKGROUND --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-brand-teal/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-sky/20 rounded-full blur-[100px]"
        />
      </div>

      <div className="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* --- 2. TEXT CONTENT (Staggered Animation) --- */}
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-brand-teal text-xs font-bold mb-8 backdrop-blur-sm"
          >
            <Zap size={12} fill="currentColor" /> POWERED BY CONVERGE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight"
          >
            Connect Faster. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-sky">
              Live Better.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-brand-gray text-lg md:text-xl mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed"
          >
            Experience premium prepaid fiber internet. No lock-in. No Contracts.
            Unlimited data.
          </motion.p>

          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-row gap-4 justify-center md:justify-start w-full"
          >
            <Button
              variant="primary"
              className="flex-1 md:flex-none px-6 md:px-10 py-4 text-sm md:text-base shadow-[0_0_40px_-10px_rgba(80,167,160,0.5)] hover:shadow-[0_0_60px_-10px_rgba(80,167,160,0.7)] transition-shadow"
            >
              Get Connected
            </Button>

            <Button
              variant="outline"
              className="flex-1 md:flex-none px-6 md:px-10 py-4 text-sm md:text-base border-white/20 text-white hover:bg-white/10"
            >
              Download App
            </Button>
          </motion.div> */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 flex items-center justify-center md:justify-start gap-4 text-xs text-brand-gray/60 font-medium uppercase tracking-widest"
          >
            <span>No Lock-in</span> • <span>Fiber Tech</span> •{" "}
            <span>Instant Activation</span>
          </motion.div>
        </div>

        {/* --- 3. VISUAL: THE GLASS SPEED DASHBOARD --- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative perspective-1000"
        >
          {/* Floating Background Elements */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-teal to-blue-600 rounded-[3rem] blur-3xl opacity-20 animate-pulse" />

          {/* Main Glass Card */}
          <div className="relative bg-brand-navy/40 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden group">
            {/* Gloss Line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-50" />

            {/* Dashboard Content */}
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Wifi size={20} className="text-brand-teal" />
                  </div>
                  <div>
                    <div className="text-white font-bold">PC Fiber</div>
                    <div className="text-brand-teal text-xs flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-brand-teal rounded-full animate-pulse" />{" "}
                      Active
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-brand-gray text-xs uppercase">Ping</div>
                  <div className="text-white font-mono">{PING}ms</div>
                </div>
              </div>

              {/* Speedometer Graphic */}
              <div className="flex flex-col items-center justify-center py-8">
                <div className="relative">
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r={CIRCLE_RADIUS}
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="12"
                      fill="transparent"
                    />
                    <motion.circle
                      cx="96"
                      cy="96"
                      r={CIRCLE_RADIUS}
                      stroke="#50A7A0"
                      strokeWidth="12"
                      fill="transparent"
                      strokeDasharray={CIRCUMFERENCE}
                      // 4. Use the motion value directly for the dash offset
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    {/* 5. Use motion.span to display the transformed value */}
                    <motion.span className="text-6xl font-black text-white tracking-tighter">
                      {displaySpeed}
                    </motion.span>
                    <span className="text-brand-gray text-sm font-bold uppercase tracking-widest mt-1">
                      Mbps
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Stats */}
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <div className="flex items-center gap-2 text-brand-gray text-xs mb-1">
                    <ShieldCheck size={12} /> Security
                  </div>
                  <div className="text-white font-bold">Protected</div>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <div className="flex items-center gap-2 text-brand-gray text-xs mb-1">
                    <Activity size={12} /> Stability
                  </div>
                  <div className="text-white font-bold">{STABILITY}%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating 3D Badge (Pro Style) */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 z-20 hidden md:flex"
          >
            <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center text-white font-bold">
              <Zap size={20} fill="currentColor" />
            </div>
            <div>
              <div className="text-brand-navy font-bold leading-none">
                Boosted
              </div>
              <div className="text-xs text-brand-gray">Fiber Speed</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
