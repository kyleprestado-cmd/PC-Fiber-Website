import React, { useState, useMemo, useEffect } from "react";
import { motion,AnimatePresence } from "framer-motion";
import { useBalanceStore } from "../store/balanceStore";
import { computeTime } from "../helpers/utils";
import { toast } from 'react-toastify';
import moment from "moment"
import { API } from "../constants/server-url";
import {
  Wifi,
  CreditCard,
  Smartphone,
  ShieldAlert,
  ChevronRight,
  X,
  Loader2,
  Zap,
  RefreshCw,
  Activity,
  Calendar,
  Clock,
  AlertTriangle,
  Lock,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import Button from "../components/Button";
import {  z } from "zod";


// --- TABS CONFIG ---
const TABS = [
  {
    id: "internet",
    label: "Internet Repair",
    icon: Wifi,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    id: "load",
    label: "Load Issues",
    icon: CreditCard,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    id: "app",
    label: "App Help",
    icon: Smartphone,
    color: "text-pink-500",
    bg: "bg-pink-500/10",
  },
  {
    id: "fraud",
    label: "Report Fraud",
    icon: ShieldAlert,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
];

// --- MODEM LIGHTS ---
const MODEM_LIGHTS = [
  { id: "POWER", label: "POWER", defaultColor: "bg-green-500" },
  { id: "PON", label: "PON", defaultColor: "bg-green-500" },
  { id: "LOS", label: "LOS", defaultColor: "bg-red-500" },
  { id: "WLAN", label: "WLAN", defaultColor: "bg-green-500" },
];

// --- HELPER FUNCTIONS ---
const getDiagnosis = (light, state) => {
  const guide = {
    "LOS-blinking": {
      title: "Loss of Signal",
      desc: "Red blinking LOS means a fiber cut or loose cable. Please check your patch cord connections immediately.",
      severity: "high",
      action: "Request Technician",
    },
    "LOS-solid": {
      title: "Critical Hardware Error",
      desc: "A solid red light indicates a modem hardware failure or authentication issue.",
      severity: "high",
      action: "Chat Support",
    },
    "LOS-off": {
      title: "Normal Signal",
      desc: "Great! The LOS light should be OFF during normal operation. Your line is healthy.",
      severity: "low",
      action: "Test Speed",
    },
    "PON-blinking": {
      title: "Syncing Issue",
      desc: "Your modem is trying to establish a connection. Wait 5 minutes. If it persists, reboot.",
      severity: "medium",
      action: "Reboot Modem",
    },
    "PON-solid": {
      title: "Connected",
      desc: "Solid Green PON means you are connected to the network. If you have no net, check your router.",
      severity: "low",
      action: "Check Router",
    },
    "WLAN-off": {
      title: "WiFi Disabled",
      desc: "Your WiFi radio is turned off. Press the small WLAN/WiFi button on the side of the modem.",
      severity: "medium",
      action: "Show Button Guide",
    },
    "POWER-off": {
      title: "No Power",
      desc: "Check if the power adapter is plugged in and the outlet is working.",
      severity: "high",
      action: "Report Outage",
    },
  };

  return (
    guide[`${light}-${state}`] || {
      title: "Uncommon Status",
      desc: `Status '${state}' for ${light} light requires manual diagnosis by our team.`,
      severity: "medium",
      action: "Contact Support",
    }
  );
};

const getLightAnimation = (id, selectedLight, lightState) => {
  if (selectedLight === id && lightState) {
    if (lightState === "blinking")
      return {
        opacity: [1, 0.3, 1],
        transition: { repeat: Infinity, duration: 0.8 },
      };
    if (lightState === "off") return { opacity: 0.2 };
    if (lightState === "solid") return { opacity: 1 };
  }
  if (id === "LOS") return { opacity: 0.2 };
  return { opacity: 1 };
};

const getLightColor = (id) => {
  if (id === "LOS") return "bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)]";
  return "bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)]";
};

// --- FIX: Define Constants Outside Component ---
const RADIUS = 36;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const SupportHub = () => {

  const accountNumberSchema = z
  .string()
  .min(12, "Account number must be 12 digits")
  .regex(/^\d+$/, "Account number must be numeric");
  const storedAccountNumber = useBalanceStore(
    (state) => state.storedAccountNumber
  );
  const setStoredAccountNumber = useBalanceStore(
    (state) => state.setStoredAccountNumber
  );
  const [activeTab, setActiveTab] = useState("internet");
 

  // --- QUICK BALANCE STATE ---
  const [qbStatus, setQbStatus] = useState("idle");
  const [accountNumber, setAccountNumber] = useState("");
  const [balanceData, setBalanceData] = useState(null);

  // --- MODEM DIAGNOSTIC STATE ---
  const [selectedLight, setSelectedLight] = useState(null);
  const [lightState, setLightState] = useState(null);
  const [balanceError, setBalanceError] = useState(null);
  const [expirationTime, setExpirationTime] = useState(null);
  // --- QUICK BALANCE LOGIC ---

  useEffect(() => {
  }, [storedAccountNumber, expirationTime]);


  const handleCheckBalance = (e) => {
    e.preventDefault();
    setBalanceError(null); 
  
    const result = accountNumberSchema.safeParse(accountNumber);
  
    if (!result.success) {
      setBalanceError(result.error.issues[0].message);
      return;
    }
    setQbStatus("loading");


    setStoredAccountNumber(accountNumber);
    API.post(`/PCAccountCheck`, {
      AccountNumber: accountNumber,
    }).then((response) => {
      const {data,status} = response.data;

      if(!status){
        toast.error("Failed to check balance. Please try again.");
        return
      }
      const {Plan, Expiration} = data

      const expiration = moment(Expiration);
      const dateToday = moment();

      const diffInMinutes = expiration.diff(dateToday, 'minutes');
      const time = computeTime(diffInMinutes)

      setBalanceData({
        plan: Plan,
        expiry: moment(Expiration).format('MMM D, YYYY HH:mm'),
        hoursLeft: time ? time.hour : 0,
        minutesLeft: time ? time.minutes : 0,
        totalDays: time ? time.day : 0,
        daysLeft: time ? time.day : 0,
      });
      setExpirationTime(time)
    
       
      setQbStatus("success");
    }).catch((error) => {
      setQbStatus("idle");
      console.error(error)
      toast.error(error);
    });
    // setTimeout(() => {
    //   setBalanceData({
    //     plan: "SuperFibr 30",
    //     expiry: "Dec 25, 2025",
    //     daysLeft: 12,
    //     hoursLeft: 14,
    //     minutesLeft: 35,
    //     totalDays: 30,
    //   });
    //   setQbStatus("success");
    // }, 1500);
  };

  const resetBalance = () => {
    setQbStatus("idle");
    setAccountNumber("");
    setBalanceData(null);
  };

  // Circular Progress Math
  const progressOffset = useMemo(() => {
    if (!balanceData) return 0;
    return (
      CIRCUMFERENCE -
      (balanceData.daysLeft / balanceData.totalDays) * CIRCUMFERENCE
    );
  }, [balanceData]);

  return (
    <section
      id="support-section" // Ensure this ID matches your Navbar link
      className="py-24 px-4 md:px-12 bg-brand-light relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* --- UNIFIED DASHBOARD CONTAINER --- */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-white/60 overflow-hidden relative">
          {/* 1. DASHBOARD HEADER & QUICK BALANCE */}
          <div className="bg-brand-navy p-8 md:p-10 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-teal opacity-10 rounded-full blur-[120px] pointer-events-none -mr-20 -mt-20" />

            <div className="grid lg:grid-cols-3 gap-10 items-center relative z-10">
              {/* Left: Text */}
              <div className="lg:col-span-1 text-white">
                <div className="flex items-center gap-2 text-brand-teal font-bold text-sm mb-2 uppercase tracking-wider">
                  <Activity size={16} /> Support Hub
                </div>
                <h2 className="text-4xl font-bold mb-4">Hi, Subscriber!</h2>
                <p className="text-gray-400 leading-relaxed">
                  Manage your account health and fix internet issues instantly.
                </p>
              </div>

              {/* Right: Integrated Widget */}
              <div className="lg:col-span-2">
                <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-2 md:p-3 min-h-[140px] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {qbStatus !== "success" ? (
                   
                   <motion.form
                   noValidate
                   key="input"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   onSubmit={handleCheckBalance}
                   className="w-full"
                 >
                   <div className="flex flex-col md:flex-row gap-3 w-full">
                     <div className="flex-grow bg-brand-navy/50 rounded-2xl px-6 py-4 border border-white/10 flex items-center gap-4">
                       <div className="bg-brand-teal/20 p-2 rounded-lg text-brand-teal hidden md:block">
                         <Zap size={20} />
                       </div>
                     <input
                    type="text"
                    inputMode="numeric"
                    maxLength={12}
                    value={accountNumber}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      setAccountNumber(value);

                      if (balanceError && value.length >= 12) {
                        setBalanceError(null);
                      }
                    }}
                    placeholder="Enter Account Number to Check Load"
                    className="bg-transparent w-full text-white placeholder-gray-500 focus:outline-none font-medium"
                  />
                     </div>
                 
                     <button
                       type="submit"
                       disabled={qbStatus === "loading"}
                       className="bg-brand-teal hover:bg-brand-sky hover:text-brand-navy text-white px-8 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 md:min-w-[160px]"
                     >
                       {qbStatus === "loading" ? (
                         <Loader2 className="animate-spin" />
                       ) : (
                         "Check Balance"
                       )}
                     </button>
                   </div>
                 
                   {balanceError && (
                    <p className="mt-1 ps-2 text-sm text-red-400">
                      {balanceError}
                    </p>
                  )} 
             
                 </motion.form>
                    ) : (
                      <motion.div
                        key="result"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full relative overflow-hidden rounded-2xl p-6 md:p-8 flex items-center justify-between shadow-2xl"
                        style={{
                          background:
                            "linear-gradient(90deg, #134E5E 0%, #38817A 100%)",
                        }}
                      >
                        <div className="relative z-10 text-white">
                          {expirationTime.days > 0 ||
                            expirationTime.hours > 0 ||
                            expirationTime.minutes > 0  &&
                            <>
                          <div className="flex items-center gap-2 text-white/70 text-xs font-bold uppercase tracking-wider mb-1 ">
                            <Calendar size={14} /> Expires On
                          </div>
                          <div className="text-3xl md:text-4xl font-bold mb-4">
                            {balanceData.expiry}
                          </div>
                          </>
                            }
                            <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg text-sm font-medium border border-white/10">
                            <Clock size={14} className="text-yellow-300" />
                            
                            <span>
                            {expirationTime.days > 0 ||
                            expirationTime.hours > 0 ||
                            expirationTime.minutes > 0 ? (
                              <>
                              {balanceData.totalDays ? `${balanceData.totalDays}d ` : ''}
                              {balanceData.hoursLeft ? `${balanceData.hoursLeft}h ` : ''}
                              {balanceData.minutesLeft ? `${balanceData.minutesLeft}m ` : ''}
                              left
                            </>
                            ) : (

                           'Expired'
                            )}
                          </span>
                  
                          </div>
                          {
                   
                   expirationTime.days <= 0 ||
                   expirationTime.hours <= 0 ||
                   expirationTime.minutes <= 0  &&

                             <Button
                              variant="primary"
                              className="flex-1 md:flex-none px-3 md:px-10 py-1 text-sm  shadow-[0_0_40px_-10px_rgba(80,167,160,0.5)] hover:shadow-[0_0_60px_-10px_rgba(80,167,160,0.7)] transition-shadow"
                            >
                              Buy Load
                            </Button>
                        
                           }
                          </div>
                          
                        </div>
                        <div className="relative z-10 flex items-center justify-center">
                          <div className="relative w-28 h-28 md:w-32 md:h-32 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                              <circle
                                cx="50%"
                                cy="50%"
                                r={RADIUS}
                                stroke="rgba(255,255,255,0.1)"
                                strokeWidth="6"
                                fill="transparent"
                              />
                              <circle
                                cx="50%"
                                cy="50%"
                                r={RADIUS}
                                stroke="#ffffff"
                                strokeWidth="6"
                                fill="transparent"
                                strokeDasharray={CIRCUMFERENCE}
                                strokeDashoffset={progressOffset}
                                strokeLinecap="round"
                                className="transition-all duration-1000 ease-out"
                              />
                            </svg>
                            <div className="absolute text-center flex flex-col items-center">
                              <span className="text-4xl font-bold text-white leading-none">
                                {balanceData.daysLeft > 0 ? balanceData.daysLeft : 0}
                              </span>
                              <span className="text-[10px] font-medium text-white/80 uppercase tracking-widest mt-1">
                              {balanceData.daysLeft === 1 ? 'Day' : 'Days'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={resetBalance}
                          className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors p-2"
                        >
                          <X size={20} />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
            
          </div>

          {/* 2. CONTENT AREA */}
          <div className="flex flex-col md:flex-row min-h-[600px]">
            {/* SIDEBAR NAVIGATION */}
            <div className="md:w-72 bg-brand-light border-r border-gray-200 p-4 md:p-6 flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-visible pb-6 md:pb-6 no-scrollbar">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSelectedLight(null);
                      setLightState(null);
                    }}
                    className={`flex-shrink-0 flex items-center gap-4 p-4 rounded-2xl text-left transition-all min-w-[170px] md:min-w-0 ${
                      activeTab === tab.id
                        ? "bg-white shadow-lg border border-gray-100 ring-1 ring-black/5 scale-100"
                        : "hover:bg-white/60 text-gray-500 hover:text-brand-navy"
                    }`}
                  >
                    <div
                      className={`p-2.5 rounded-xl ${
                        activeTab === tab.id
                          ? tab.bg + " " + tab.color
                          : "bg-gray-100"
                      }`}
                    >
                      <Icon size={20} />
                    </div>
                    <span
                      className={`font-bold whitespace-nowrap ${
                        activeTab === tab.id ? "text-brand-navy" : ""
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* MAIN CONTENT PANEL */}
            <div className="flex-1 p-6 md:p-12 bg-white relative overflow-hidden">
              <AnimatePresence mode="wait">
                {/* TAB 1: INTERNET REPAIR */}
                {activeTab === "internet" && (
                  <motion.div
                    key="internet"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="max-w-4xl mx-auto"
                  >
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      {/* Left Col: Modem Visualizer */}
                      <div className="w-full md:w-1/2">
                        <div className="text-left mb-6">
                          <h3 className="text-2xl font-bold text-brand-navy">
                            Diagnose Modem
                          </h3>
                          <p className="text-brand-gray text-sm mt-1">
                            Tap a light to match your modem.
                          </p>
                        </div>

                        <div className="bg-gray-900 rounded-3xl p-6 shadow-2xl border border-gray-800 relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
                          <div className="flex justify-between items-center px-2 md:px-4 relative z-10 py-8">
                            {MODEM_LIGHTS.map((light) => (
                              <div
                                key={light.id}
                                onClick={() => {
                                  if (selectedLight === light.id) {
                                    setSelectedLight(null);
                                    setLightState(null);
                                  } else {
                                    setSelectedLight(light.id);
                                    setLightState(null);
                                  }
                                }}
                                className="flex flex-col items-center gap-4 group cursor-pointer relative"
                              >
                                {selectedLight === light.id && (
                                  <motion.div
                                    layoutId="selectionRing"
                                    className="absolute -top-12 text-brand-teal font-bold text-xs uppercase tracking-widest"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                  >
                                    Selected
                                  </motion.div>
                                )}
                                <motion.div
                                  animate={getLightAnimation(
                                    light.id,
                                    selectedLight,
                                    lightState
                                  )}
                                  className={`w-4 h-4 md:w-5 md:h-5 rounded-full transition-all duration-300 ${getLightColor(
                                    light.id
                                  )} ${
                                    selectedLight === light.id
                                      ? "ring-4 ring-white/20 scale-125"
                                      : "opacity-50"
                                  }`}
                                />
                                <span
                                  className={`text-[10px] font-bold tracking-widest uppercase transition-colors ${
                                    selectedLight === light.id
                                      ? "text-white"
                                      : "text-gray-600"
                                  }`}
                                >
                                  {light.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-4 p-4 bg-blue-50 text-blue-700 text-xs rounded-xl flex gap-3 items-center">
                          <HelpCircle size={18} className="flex-shrink-0" />
                          <p>
                            Click on the light name (e.g. "LOS") on the modem
                            above that looks weird.
                          </p>
                        </div>
                      </div>

                      {/* Right Col: Diagnosis */}
                      <div className="w-full md:w-1/2">
                        <AnimatePresence mode="wait">
                          {!selectedLight ? (
                            <motion.div
                              key="empty"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="h-full flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-200 rounded-3xl p-8 text-gray-400 min-h-[300px]"
                            >
                              <Activity size={48} className="mb-4 opacity-20" />
                              <p>
                                Select a light on the modem <br /> to start
                                diagnosis.
                              </p>
                            </motion.div>
                          ) : !lightState ? (
                            <motion.div
                              key="selector"
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              className="bg-white rounded-3xl p-1"
                            >
                              <h4 className="font-bold text-brand-navy text-xl mb-2">
                                Status of {selectedLight}
                              </h4>
                              <p className="text-gray-500 text-sm mb-6">
                                Look at your actual modem. What is the{" "}
                                {selectedLight} light doing right now?
                              </p>

                              <div className="space-y-3">
                                {[
                                  {
                                    id: "off",
                                    label: "It is OFF (No Light)",
                                    icon: (
                                      <div className="w-3 h-3 rounded-full bg-gray-300" />
                                    ),
                                  },
                                  {
                                    id: "blinking",
                                    label: "It is BLINKING",
                                    icon: (
                                      <div className="w-3 h-3 rounded-full bg-brand-teal animate-pulse" />
                                    ),
                                  },
                                  {
                                    id: "solid",
                                    label: "It is SOLID Color",
                                    icon: (
                                      <div className="w-3 h-3 rounded-full bg-brand-teal" />
                                    ),
                                  },
                                ].map((opt) => (
                                  <button
                                    key={opt.id}
                                    onClick={() => setLightState(opt.id)}
                                    className="w-full flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-brand-teal hover:bg-brand-teal/5 transition-all group text-left"
                                  >
                                    <div className="p-2 bg-white border border-gray-200 rounded-lg group-hover:border-brand-teal transition-colors">
                                      {opt.icon}
                                    </div>
                                    <span className="font-bold text-brand-navy group-hover:text-brand-teal">
                                      {opt.label}
                                    </span>
                                    <ChevronRight
                                      className="ml-auto text-gray-300 group-hover:text-brand-teal"
                                      size={16}
                                    />
                                  </button>
                                ))}
                              </div>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="result"
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              className={`rounded-3xl p-6 border relative overflow-hidden ${
                                getDiagnosis(selectedLight, lightState)
                                  .severity === "high"
                                  ? "bg-red-50 border-red-100"
                                  : getDiagnosis(selectedLight, lightState)
                                      .severity === "low"
                                  ? "bg-green-50 border-green-100"
                                  : "bg-brand-light border-gray-200"
                              }`}
                            >
                              <div className="flex items-start gap-4 relative z-10">
                                <div
                                  className={`p-3 rounded-xl ${
                                    getDiagnosis(selectedLight, lightState)
                                      .severity === "high"
                                      ? "bg-red-100 text-red-600"
                                      : getDiagnosis(selectedLight, lightState)
                                          .severity === "low"
                                      ? "bg-green-100 text-green-600"
                                      : "bg-white text-brand-navy"
                                  }`}
                                >
                                  {getDiagnosis(selectedLight, lightState)
                                    .severity === "high" ? (
                                    <AlertTriangle size={24} />
                                  ) : (
                                    <CheckCircle2 size={24} />
                                  )}
                                </div>
                                <div>
                                  <h4
                                    className={`font-bold text-xl mb-1 ${
                                      getDiagnosis(selectedLight, lightState)
                                        .severity === "high"
                                        ? "text-red-800"
                                        : "text-brand-navy"
                                    }`}
                                  >
                                    {
                                      getDiagnosis(selectedLight, lightState)
                                        .title
                                    }
                                  </h4>
                                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                    {
                                      getDiagnosis(selectedLight, lightState)
                                        .desc
                                    }
                                  </p>

                                  <div className="flex items-center gap-3">
                                    <Button
                                      variant="primary"
                                      className="text-sm py-3 px-6 shadow-lg"
                                    >
                                      {
                                        getDiagnosis(selectedLight, lightState)
                                          .action
                                      }
                                    </Button>
                                    <button
                                      onClick={() => setLightState(null)}
                                      className="px-4 py-3 font-medium text-gray-500 text-nowrap hover:text-brand-navy transition-colors"
                                    >
                                      Re-diagnose
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 2: LOAD ISSUES */}
                {activeTab === "load" && (
                  <motion.div
                    key="load"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="max-w-2xl mx-auto"
                  >
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold text-brand-navy mb-2">
                        Transaction Tracer
                      </h3>
                      <p className="text-brand-gray">
                        Did you buy load but it hasn't appeared yet?
                      </p>
                    </div>
                    <div className="bg-brand-light p-6 rounded-3xl border border-gray-100 space-y-6">
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-brand-teal text-white flex items-center justify-center font-bold flex-shrink-0">
                          1
                        </div>
                        <div>
                          <h4 className="font-bold text-brand-navy">
                            Check SMS Confirmation
                          </h4>
                          <p className="text-sm text-gray-500">
                            Did you receive a text from PC Fiber?
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold flex-shrink-0">
                          2
                        </div>
                        <div>
                          <h4 className="font-bold text-brand-navy">
                            Refresh App Data
                          </h4>
                          <p className="text-sm text-gray-500">
                            Pull down on the home screen to refresh.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 3: APP HELP */}
                {activeTab === "app" && (
                  <motion.div
                    key="app"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="text-2xl font-bold text-brand-navy mb-8 text-center">
                      Common App Solutions
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {[
                        {
                          title: "Login Failed",
                          desc: "Forgot password?",
                          icon: <Lock />,
                        },
                        {
                          title: "Slow Connection",
                          desc: "App loading slowly",
                          icon: <Activity />,
                        },
                        {
                          title: "Payment Error",
                          desc: "Transaction failed",
                          icon: <CreditCard />,
                        },
                        {
                          title: "Update Required",
                          desc: "Get latest features",
                          icon: <RefreshCw />,
                        },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="bg-white border border-gray-200 p-6 rounded-2xl hover:border-brand-teal hover:shadow-lg transition-all flex items-start gap-4"
                        >
                          <div className="bg-brand-light p-3 rounded-xl text-brand-gray">
                            {item.icon}
                          </div>
                          <div>
                            <h4 className="font-bold text-brand-navy">
                              {item.title}
                            </h4>
                            <p className="text-sm text-gray-500">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* TAB 4: FRAUD */}
                {activeTab === "fraud" && (
                  <motion.div
                    key="fraud"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="max-w-2xl mx-auto"
                  >
                    <div className="bg-red-50 border border-red-100 p-6 rounded-3xl text-center mb-8">
                      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 mx-auto mb-4">
                        <AlertTriangle size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-red-700 mb-2">
                        Security Alert
                      </h3>
                      <p className="text-red-600/80 text-sm">
                        We will <strong>NEVER</strong> ask for your OTP via
                        call/text.
                      </p>
                    </div>
                    <h4 className="font-bold text-brand-navy mb-4 px-2">
                      Report an Incident
                    </h4>
                    <div className="space-y-3">
                      {[
                        "Phishing Scam",
                        "Fake Agent",
                        "Unauthorized Access",
                      ].map((item, i) => (
                        <button
                          key={i}
                          className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:bg-brand-light transition-all text-left"
                        >
                          <span className="font-medium text-brand-navy">
                            {item}
                          </span>
                          <ChevronRight size={16} className="text-gray-300" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportHub;
