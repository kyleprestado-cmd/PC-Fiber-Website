import React from "react";
import { motion } from "framer-motion";
import {
  Check,
  Zap,
  MonitorPlay,
  Gamepad2,
  Smartphone,
  Wifi,
} from "lucide-react";
import Button from "../components/Button";

// MOVED OUTSIDE
const PLANS = [
  {
    name: "PC Fiber 7",
    speed: "70 Mbps",
    price: "₱250",
    duration: "7 Days",
    popular: false,
    desc: "Perfect for browsing and social media.",
    features: [
      { icon: <Smartphone size={16} />, text: "Connect up to 7 devices" },
      { icon: <Wifi size={16} />, text: "Social Media browsing" },
      { icon: <MonitorPlay size={16} />, text: "HD Video Streaming" },
    ],
  },
  {
    name: "PC Fiber 15",
    speed: "70 Mbps",
    price: "₱450",
    duration: "15 Days",
    popular: false,
    desc: "Great for small families and students.",
    features: [
      { icon: <Smartphone size={16} />, text: "Connect up to 7 devices" },
      { icon: <MonitorPlay size={16} />, text: "Full HD Streaming" },
      { icon: <Zap size={16} />, text: "Video Calls & Work" },
    ],
  },
  {
    name: "PC Fiber 30",
    speed: "70 Mbps",
    price: "₱850",
    duration: "30 Days",
    popular: true,
    desc: "The ultimate experience for power users.",
    features: [
      { icon: <Smartphone size={16} />, text: "Connect up to 7 devices" },
      { icon: <MonitorPlay size={16} />, text: "4K UHD Streaming" },
      { icon: <Gamepad2 size={16} />, text: "Low Latency Gaming" },
    ],
  },
];

const Plans = () => {
  return (
    <section
      id="plans"
      className="py-24 px-4 md:px-12 bg-brand-light relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-white rounded-full blur-3xl opacity-60 -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full border border-brand-navy/10 bg-white text-sm font-bold text-brand-teal mb-4 shadow-sm"
          >
            No Contracts. Just Speed.
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-brand-navy tracking-tight"
          >
            Choose Your Speed
          </motion.h2>
          <p className="text-brand-gray mt-4 text-lg max-w-2xl mx-auto">
            Whether you're browsing, streaming, or gaming, we have a fiber plan
            that fits your lifestyle.
          </p>
        </div>

        {/* PLANS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10 items-start">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative rounded-[2.5rem] p-8 transition-all duration-500 group ${
                plan.popular
                  ? "bg-brand-navy text-white shadow-2xl shadow-brand-navy/30 scale-100 md:scale-110 z-10" // POPULAR: Dark Mode
                  : "bg-white text-brand-navy border border-white/60 shadow-xl hover:shadow-2xl hover:-translate-y-2" // NORMAL: Light Mode
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-red to-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-brand-red/30 flex items-center gap-2">
                  <Zap size={14} fill="currentColor" /> BEST VALUE
                </div>
              )}

              {/* Card Header */}
              <div className="text-center border-b border-current border-opacity-10 pb-8 mb-8">
                <h3
                  className={`text-lg font-bold uppercase tracking-widest mb-2 ${
                    plan.popular ? "text-brand-teal" : "text-brand-gray"
                  }`}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span
                    className={`text-5xl font-black tracking-tighter ${
                      plan.popular ? "text-white" : "text-brand-navy"
                    }`}
                  >
                    {plan.speed.split(" ")[0]}
                  </span>
                  <span
                    className={`text-lg font-medium ${
                      plan.popular ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    Mbps
                  </span>
                </div>
                <p
                  className={`text-sm ${
                    plan.popular ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {plan.desc}
                </p>
              </div>

              {/* Price */}
              <div className="mb-8 text-center">
                <div className="flex items-center justify-center gap-2">
                  <span
                    className={`text-3xl font-bold ${
                      plan.popular ? "text-white" : "text-brand-navy"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${
                      plan.popular ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    / {plan.duration}
                  </span>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-5 mb-10">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div
                      className={`p-1.5 rounded-full ${
                        plan.popular
                          ? "bg-brand-teal/20 text-brand-teal"
                          : "bg-brand-light text-brand-navy"
                      }`}
                    >
                      {feature.icon}
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        plan.popular ? "text-gray-200" : "text-gray-600"
                      }`}
                    >
                      {feature.text}
                    </span>
                  </li>
                ))}
                <li className="flex items-center gap-4">
                  <div
                    className={`p-1.5 rounded-full ${
                      plan.popular
                        ? "bg-brand-teal/20 text-brand-teal"
                        : "bg-brand-light text-brand-navy"
                    }`}
                  >
                    <Check size={16} />
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      plan.popular ? "text-gray-200" : "text-gray-600"
                    }`}
                  >
                    Unlimited Data
                  </span>
                </li>
              </ul>

              {/* Action Button */}
              <Button
                variant={plan.popular ? "primary" : "outline"}
                className={`w-full py-4 text-lg shadow-lg ${
                  plan.popular ? "shadow-brand-teal/20" : ""
                }`}
              >
                Select Plan
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plans;
