import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import Button from "../components/Button";
import logoFiberNoBg from "../assets/pcfiber-no-background.png";

// MOVED OUTSIDE
// REMOVED: "PC Life+" as requested
const NAV_LINKS = [
  // { name: "How it Works", href: "#how-it-works" },
  { name: "Plans", href: "#plans" },
  { name: "Support", href: "#support-section" },
  { name: "FAQ", href: "#faq" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  // 1. Handle Scroll Effect (Appearance)
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Handle Body Scroll Lock (UX Fix)
  // Prevents the background from moving when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-brand-navy/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-lg"
            : "bg-transparent border-b border-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* --- LOGO --- */}
          <a href="#" className="flex items-center gap-2 z-50 relative">
            <img
              src={logoFiberNoBg}
              alt="PC Fiber"
              className="h-10 md:h-14 w-auto object-contain relative z-10"
            />
          </a>

          {/* --- DESKTOP MENU (Hidden on Mobile) --- */}
          <div className="hidden md:flex gap-2 items-center">
            <div className="flex bg-white/5 rounded-full p-1 border border-white/5 backdrop-blur-sm mr-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className="relative px-5 py-2 text-sm font-medium text-white transition-colors duration-300 z-10"
                >
                  {hoveredLink === link.name && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white/10 rounded-full"
                      transition={{ type: "spring", duration: 0.5 }}
                    />
                  )}
                  {link.name}
                </a>
              ))}
            </div>

            {/* <Button
              variant="primary"
              className="px-6 py-2.5 text-sm shadow-[0_0_20px_rgba(80,167,160,0.3)] hover:shadow-[0_0_30px_rgba(80,167,160,0.5)]"
            >
              Get Connected
            </Button> */}
          </div>

          {/* --- MOBILE HAMBURGER BUTTON (The Fix) --- */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden z-50 p-2 rounded-full transition-all duration-300 ${
              // LOGIC: If open, ALWAYS white (to contrast with dark menu).
              // If closed, depends on scroll state.
              isOpen
                ? "text-white bg-white/10"
                : scrolled
                ? "text-white bg-white/10"
                : "text-white"
            }`}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* --- MOBILE FULLSCREEN MENU --- */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
              animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
              exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} // Apple-style ease
              className="fixed inset-0 bg-brand-navy z-40 flex flex-col pt-28 px-6 overflow-y-auto"
            >
              {/* Background Decor */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/20 blur-[100px] rounded-full pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-red/10 blur-[100px] rounded-full pointer-events-none" />

              <div className="flex flex-col gap-2 relative z-10">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.1 }}
                    className="group flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all border border-transparent hover:border-white/5"
                  >
                    <span className="text-2xl font-bold text-white tracking-tight group-hover:pl-2 transition-all duration-300">
                      {link.name}
                    </span>
                    <span className="bg-white/5 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-brand-teal">
                      <ChevronRight size={20} />
                    </span>
                  </motion.a>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-auto mb-12 relative z-10"
              >
                <Button
                  variant="primary"
                  className="w-full py-4 text-lg shadow-xl shadow-brand-teal/20"
                  onClick={() => setIsOpen(false)}
                >
                  Get Connected Now
                </Button>

                <div className="mt-6 text-center text-brand-gray text-sm">
                  Need help?{" "}
                  <a
                    href="#support"
                    onClick={() => setIsOpen(false)}
                    className="text-white underline"
                  >
                    Visit Support Hub
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
