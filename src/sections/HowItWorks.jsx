import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wifi, Smartphone, Zap, ArrowRight } from "lucide-react";

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 1,
      title: "Connect",
      desc: "Get your modem installed. Plug it in, and you're instantly ready to pair.",
      icon: <Wifi size={28} />,
      color: "bg-blue-500",
      text: "text-blue-500",
    },
    {
      id: 2,
      title: "Top Up",
      desc: "Open the PC Life+ app, link your account, and choose your data promo.",
      icon: <Smartphone size={28} />,
      color: "bg-brand-teal",
      text: "text-brand-teal",
    },
    {
      id: 3,
      title: "Enjoy",
      desc: "Experience unlimited fiber speeds up to 50Mbps. No contracts attached.",
      icon: <Zap size={28} />,
      color: "bg-brand-red",
      text: "text-brand-red",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-20 md:py-24 px-6 md:px-12 bg-white relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-24">
          <div className="inline-block px-4 py-1.5 rounded-full border border-brand-navy/10 bg-brand-light text-sm font-medium text-brand-navy mb-6 shadow-sm">
            Simple Setup
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-sky tracking-tight mb-4">
            From box to surfing <br className="hidden md:block" /> in minutes.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-start">
          {/* --- DESKTOP VISUAL BOX --- */}
          {/* Wrapped in gradient border div */}
          <div className="hidden md:block sticky top-24 aspect-[4/3] rounded-[2.5rem] p-[2px] bg-gradient-to-r from-[#e41c6a] to-[#fdc300] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]">
            <div className="relative w-full h-full bg-white rounded-[2.4rem] overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white z-10" />

              <div className="relative z-20 w-full h-full flex items-center justify-center p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.05, filter: "blur(5px)" }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center text-center"
                  >
                    <div
                      className={`w-40 h-40 rounded-full flex items-center justify-center mb-8 bg-white shadow-xl shadow-gray-200 ${steps[activeStep].text}`}
                    >
                      <div className="transform scale-[2.5]">
                        {steps[activeStep].icon}
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-brand-navy mb-4">
                      {steps[activeStep].title}
                    </h3>
                    <p className="text-brand-gray text-lg max-w-xs mx-auto font-medium">
                      {steps[activeStep].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* --- THE STEPS LIST --- */}
          <div className="space-y-4 md:space-y-6">
            {steps.map((step, idx) => (
              // Gradient Wrapper (Conditional)
              <div
                key={idx}
                onMouseEnter={() => setActiveStep(idx)}
                onClick={() => setActiveStep(idx)}
                className={`group relative rounded-3xl p-[2px] transition-all duration-500 cursor-pointer ${
                  activeStep === idx
                    ? "bg-gradient-to-r from-[#e41c6a] to-[#fdc300] shadow-xl scale-[1.02]"
                    : "bg-transparent hover:bg-gray-100"
                }`}
              >
                {/* Inner Content */}
                <div className="bg-white rounded-[calc(1.5rem-2px)] h-full w-full p-6 md:p-8">
                  <div className="flex gap-5 md:gap-6 relative z-10">
                    {/* Number Indicator */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-sm md:text-base font-bold transition-all duration-500 ${
                          activeStep === idx
                            ? `${step.color} text-white shadow-lg scale-110`
                            : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        {idx + 1}
                      </div>
                      {idx !== steps.length - 1 && (
                        <div className="w-0.5 h-full min-h-[2rem] bg-gray-100 mt-2 rounded-full" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-1 md:pt-2">
                      <h4
                        className={`text-xl md:text-2xl font-bold transition-colors ${
                          activeStep === idx
                            ? "text-brand-navy"
                            : "text-gray-400 group-hover:text-brand-navy"
                        }`}
                      >
                        {step.title}
                      </h4>

                      {/* EXPANDABLE CONTENT */}
                      <div
                        className={`grid transition-all duration-500 ease-in-out ${
                          activeStep === idx
                            ? "grid-rows-[1fr] opacity-100 mt-4"
                            : "grid-rows-[0fr] opacity-60"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="md:hidden mb-6 flex justify-center">
                            <div
                              className={`w-20 h-20 rounded-full flex items-center justify-center bg-white shadow-lg border border-gray-100 ${step.text}`}
                            >
                              {step.icon}
                            </div>
                          </div>

                          <p className="text-brand-gray text-base md:text-lg leading-relaxed font-medium">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
