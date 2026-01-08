import React from "react";
import { motion } from "framer-motion";

const Marquee = () => {
  const items = [
    "UNLI DATA",
    "NO CONTRACT",
    "FIBER FAST",
    "POWERED BY CONVERGE",
    "UNLI DATA",
    "NO CONTRACT",
    "FIBER FAST",
    "POWERED BY CONVERGE",
  ];

  return (
    <div className="bg-brand-orange py-3 overflow-hidden flex relative z-20 -rotate-1 shadow-lg border-y border-white/20">
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="text-white font-black italic text-xl tracking-wider">
              {item}
            </span>
            <span className="w-2 h-2 bg-brand-slate rounded-full"></span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
