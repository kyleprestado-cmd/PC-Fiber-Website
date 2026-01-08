import React from "react";
import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section className="py-24 px-4 md:px-12 bg-brand-navy relative overflow-hidden">
      {/* Background Glow for Depth */}
      <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-teal/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-end relative z-10">
        {/* Left: Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl text-center md:text-left"
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight">
            Ready to experience <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-sky">
              Real Fiber Speed?
            </span>
          </h2>
        </motion.div>

        {/* Right: Big Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 md:mt-0"
        >
          {/* <button className="bg-white text-brand-navy px-10 py-5 rounded-full font-bold text-lg md:text-xl hover:bg-brand-light transition-all shadow-2xl shadow-white/10 hover:scale-105 hover:shadow-white/20 active:scale-95">
            Get Connected
          </button> */}
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
