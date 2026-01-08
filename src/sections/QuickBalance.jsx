import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Loader2,
  X,
  Smartphone,
  ArrowRight,
  RefreshCw,
  CheckCircle2,
  Wifi,
  Zap,
  Calendar,
  Clock,
} from "lucide-react";

const QuickBalance = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [accountNumber, setAccountNumber] = useState("");
  const [status, setStatus] = useState("idle");
  const [balanceData, setBalanceData] = useState(null);
  const [isFocused, setIsFocused] = useState(false);

  const handleCheck = (e) => {
    e.preventDefault();
    if (!accountNumber) return;
    setStatus("loading");

    // MOCK DATA RESPONSE
    setTimeout(() => {
      setBalanceData({
        plan: "SuperFibr 30",
        speed: "Up to 50 Mbps",
        expiryDate: "Dec 25, 2025",
        daysLeft: 12,
        hoursLeft: 14, // Added Hours
        minutesLeft: 35, // Added Minutes
        totalDays: 30,
        status: "Active",
      });
      setStatus("success");
    }, 1500);
  };

  const reset = () => {
    setStatus("idle");
    setAccountNumber("");
    setBalanceData(null);
  };

  // Helper for Circular Progress
  const RADIUS = 18;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  const progressOffset = balanceData
    ? CIRCUMFERENCE -
      (balanceData.daysLeft / balanceData.totalDays) * CIRCUMFERENCE
    : 0;

  return (
    <section className="relative z-40 px-4 md:px-12 flex justify-center py-6 bg-brand-light/50">
      {/* --- DESKTOP VIEW --- */}
      <div className="hidden md:block w-full perspective-1000">
        <motion.div
          layout
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className={`mx-auto relative backdrop-blur-xl border border-white/50 shadow-xl overflow-hidden transition-all duration-300 ${
            status === "success"
              ? "max-w-3xl rounded-[2rem] bg-white/90"
              : "max-w-6xl rounded-full bg-white/60 hover:bg-white/80"
          } ${isFocused ? "ring-4 ring-brand-teal/20" : ""}`}
        >
          <div className="p-2">
            <AnimatePresence mode="wait">
              {(status === "idle" || status === "loading") && (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleCheck}
                  className="flex items-center w-full"
                >
                  <div className="hidden lg:flex items-center gap-2 pl-6 pr-4 border-r border-gray-400/30 text-brand-navy font-bold select-none">
                    <Wifi size={18} className="text-brand-teal" />
                    <span className="whitespace-nowrap">Quick Check</span>
                  </div>
                  <input
                    type="text"
                    placeholder="Enter any Account Number..."
                    value={accountNumber}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    disabled={status === "loading"}
                    className="flex-grow bg-transparent border-none focus:ring-0 text-brand-navy placeholder-brand-navy/50 px-6 py-3 text-lg font-medium tracking-tight"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="bg-brand-teal text-white px-8 py-3 rounded-full font-bold hover:bg-teal-600 transition-all flex items-center gap-2 shadow-lg shadow-brand-teal/20 min-w-[160px] justify-center"
                  >
                    {status === "loading" ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      <span>Check Status</span>
                    )}
                  </button>
                </motion.form>
              )}

              {/* DESKTOP SUCCESS STATE */}
              {status === "success" && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex items-center justify-between px-6 py-2 w-full"
                >
                  {/* Plan Details */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-100/80 flex items-center justify-center text-green-600 shadow-inner backdrop-blur-md">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-0.5">
                        Subscribed to
                      </h4>
                      <div className="text-xl font-black text-brand-navy">
                        {balanceData.plan}
                      </div>
                    </div>
                  </div>

                  <div className="h-10 w-px bg-gray-300/50 mx-4"></div>

                  {/* Detailed Countdown Display (Desktop) */}
                  <div className="flex items-center gap-6">
                    <div className="flex items-end gap-3">
                      <div className="text-center">
                        <div className="text-3xl font-black text-brand-teal leading-none">
                          {balanceData.daysLeft}
                        </div>
                        <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mt-1">
                          Days
                        </div>
                      </div>
                      <div className="text-2xl font-light text-gray-300 mb-2">
                        :
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-black text-brand-navy leading-none">
                          {balanceData.hoursLeft}
                        </div>
                        <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mt-1">
                          Hrs
                        </div>
                      </div>
                      <div className="text-2xl font-light text-gray-300 mb-2">
                        :
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-black text-brand-navy leading-none">
                          {balanceData.minutesLeft}
                        </div>
                        <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mt-1">
                          Mins
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={reset}
                      className="group bg-gray-100 hover:bg-brand-red hover:text-white p-3 rounded-full transition-colors"
                    >
                      <RefreshCw
                        size={18}
                        className="group-hover:rotate-180 transition-transform duration-500"
                      />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {status === "loading" && (
            <motion.div
              layoutId="loader"
              className="absolute bottom-0 left-0 h-1 bg-brand-teal"
              initial={{ width: "0%" }}
              animate={{ width: "70%" }}
              transition={{ duration: 1.5 }}
            />
          )}
        </motion.div>
      </div>

      {/* --- MOBILE VIEW --- */}
      <div className="md:hidden w-full max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {!isOpen && (
            <motion.button
              layoutId="mobile-widget"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setIsOpen(true)}
              className="w-full bg-white/60 backdrop-blur-xl shadow-xl border border-white/40 p-1.5 rounded-full flex items-center gap-2 group ring-1 ring-white/50"
            >
              <div className="bg-brand-teal text-white p-2.5 rounded-full shadow-md">
                <Smartphone size={20} />
              </div>
              <div className="flex-grow text-left pl-1">
                <div className="text-brand-navy font-bold text-sm leading-tight">
                  Check Balance
                </div>
                <div className="text-brand-navy/60 text-[10px] font-medium tracking-wide uppercase">
                  Tap to view
                </div>
              </div>
              <div className="pr-4 text-brand-navy/40 group-hover:text-brand-teal transition-colors">
                <ArrowRight size={18} />
              </div>
            </motion.button>
          )}

          {isOpen && (
            <motion.div
              layoutId="mobile-widget"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full bg-white/80 backdrop-blur-2xl rounded-[2rem] shadow-2xl p-6 border border-white/50 relative overflow-hidden ring-1 ring-white/60"
            >
              <motion.button
                whileHover={{ rotate: 90, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setIsOpen(false);
                  reset();
                }}
                className="absolute top-4 right-4 z-20 bg-white/50 backdrop-blur-sm p-2 rounded-full text-gray-500 hover:bg-brand-red hover:text-white transition-colors"
              >
                <X size={18} />
              </motion.button>

              <div className="p-2">
                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative"
                  >
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 bg-green-100/80 backdrop-blur-md text-green-700 px-4 py-1 rounded-full text-sm font-bold mb-2">
                        <CheckCircle2 size={14} /> Active Subscription
                      </div>
                      <h3 className="text-brand-navy text-lg">
                        Subscribed to{" "}
                        <span className="font-black block text-2xl">
                          {balanceData.plan}
                        </span>
                      </h3>
                    </div>

                    {/* VISUAL EXPIRATION CARD */}
                    <div className="bg-gradient-to-br from-brand-navy to-brand-teal rounded-3xl p-6 text-white shadow-lg relative overflow-hidden mb-4">
                      <div className="absolute top-[-20%] right-[-20%] w-40 h-40 bg-white/10 rounded-full blur-3xl pointer-events-none" />

                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-white/70 text-xs font-bold uppercase mb-1 flex items-center gap-1">
                            <Calendar size={12} /> Expires On
                          </div>
                          <div className="text-lg font-bold text-white mb-2">
                            {balanceData.expiryDate}
                          </div>

                          {/* Detailed Hours/Minutes Pill */}
                          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg">
                            <Clock size={10} className="text-yellow-300" />
                            <span className="text-[10px] font-medium text-white/90">
                              {balanceData.hoursLeft}h {balanceData.minutesLeft}
                              m left
                            </span>
                          </div>
                        </div>

                        {/* Big Days Left Circle */}
                        <div className="relative w-20 h-20 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90">
                            <circle
                              cx="40"
                              cy="40"
                              r="36"
                              stroke="rgba(255,255,255,0.2)"
                              strokeWidth="6"
                              fill="transparent"
                            />
                            <circle
                              cx="40"
                              cy="40"
                              r="36"
                              stroke="#fff"
                              strokeWidth="6"
                              fill="transparent"
                              strokeDasharray={2 * Math.PI * 36}
                              strokeDashoffset={
                                2 * Math.PI * 36 -
                                (balanceData.daysLeft / balanceData.totalDays) *
                                  (2 * Math.PI * 36)
                              }
                              strokeLinecap="round"
                            />
                          </svg>
                          <div className="absolute text-center">
                            <span className="block text-2xl font-bold leading-none">
                              {balanceData.daysLeft}
                            </span>
                            <span className="text-[8px] font-medium uppercase tracking-wide opacity-80">
                              Days
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={reset}
                      className="w-full py-3.5 text-brand-navy/70 text-sm font-bold hover:text-brand-navy transition-colors flex items-center justify-center gap-2 bg-white/50 rounded-2xl"
                    >
                      <RefreshCw size={16} /> Check Another Number
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleCheck}
                    className="flex flex-col items-center text-center pt-2"
                  >
                    <div className="bg-brand-teal/10 p-4 rounded-full text-brand-teal mb-4 backdrop-blur-sm">
                      <Wifi size={28} />
                    </div>
                    <h3 className="text-brand-navy text-xl font-bold mb-2">
                      Quick Balance
                    </h3>
                    <p className="text-brand-navy/60 text-sm mb-6 px-4 leading-relaxed">
                      Enter any number to view the demo result.
                    </p>

                    <div className="w-full space-y-4">
                      <input
                        type="text"
                        placeholder="Account Number"
                        autoFocus
                        value={accountNumber}
                        onChange={(e) => setAccountNumber(e.target.value)}
                        className="w-full bg-white/50 border border-white/50 focus:bg-white/80 focus:border-brand-teal/50 rounded-xl px-4 py-4 text-lg text-center font-bold text-brand-navy focus:outline-none transition-all placeholder-brand-navy/30"
                      />

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full bg-brand-teal text-white rounded-xl py-4 font-bold shadow-lg shadow-teal-500/20 flex justify-center items-center gap-2 active:scale-[0.98] transition-transform"
                      >
                        {status === "loading" ? (
                          <Loader2 className="animate-spin" />
                        ) : (
                          "Check Status"
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </div>

              {status === "loading" && (
                <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/30">
                  <motion.div
                    className="h-full bg-brand-teal"
                    initial={{ width: "0%" }}
                    animate={{ width: "80%" }}
                    transition={{ duration: 1.5 }}
                  />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default QuickBalance;
