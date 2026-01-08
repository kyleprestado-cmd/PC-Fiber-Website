import React from "react";
import { ShieldCheck, Users, Clock, Zap } from "lucide-react";
import { motion } from "framer-motion";

const StatsBar = () => {
  const stats = [
    {
      label: "Reliability",
      value: "99.9%",
      sub: "Uptime Guarantee",
      icon: <ShieldCheck size={20} />,
    },
    {
      label: "Network",
      value: "Converge",
      sub: "Powered Infrastructure",
      icon: <Zap size={20} />,
    },
    {
      label: "Support",
      value: "24/7",
      sub: "AI & Human Support",
      icon: <Clock size={20} />,
    },
    {
      label: "Community",
      value: "50k+",
      sub: "Active Users",
      icon: <Users size={20} />,
    },
  ];

  return (
    <section className="relative z-20 -mt-8 px-4 md:px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 md:p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-200/50">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={`flex flex-col items-center text-center ${
                  idx > 1 ? "pt-6 md:pt-0" : ""
                }`}
              >
                <div className="text-brand-orange mb-2 bg-brand-orange/10 p-2 rounded-full">
                  {stat.icon}
                </div>
                <div className="text-2xl md:text-3xl font-extrabold text-brand-slate tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-gray-800">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-500 mt-1 uppercase tracking-wide">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsBar;
