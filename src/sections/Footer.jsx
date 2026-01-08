import React, { useState } from "react";
import { ArrowRight, Facebook, Instagram, Twitter, Zap, Loader2 } from "lucide-react";
import logoFiberNoBg from "../assets/pcfiber-no-background.png";
import { z } from "zod";


const Footer = () => {

  const emailSchema = z.string().email("Please enter a valid email address.");
  const [email,setEmail] = useState("");
  const [emailStatus, setEmailStatus] = useState(null);
  const [emailError, setEmailError] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const validation = emailSchema.safeParse(email);
    if (!validation.success) {
      setEmailError(validation.error.issues[0].message);
      return;
    }
    setEmailStatus("loading");

    setTimeout(() => {
      setEmailStatus("success");
    }, 1500);

  
    setEmail("");
  };
  return(
  <footer className="bg-brand-navy text-white pt-20 pb-12 border-t border-white/5 relative overflow-hidden">
    {/* Background Glow */}
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-brand-teal/5 blur-[120px] rounded-full pointer-events-none" />

    <div className="container mx-auto px-6 relative z-10">
      {/* REMOVED THE BIG CTA FROM HERE */}

      <div className="grid md:grid-cols-4 gap-12 mb-20">
        {/* Brand Column */}
        <div className="space-y-6">
          <img
            src={logoFiberNoBg}
            alt="PC Fiber"
            className="h-16 opacity-90 object-contain"
          />

          <p className="text-brand-gray leading-relaxed">
            Murang Unli na Internet, <br />
            <span className="text-white flex items-center gap-1 font-medium mt-2">
              <Zap size={14} className="text-yellow-400" fill="currentColor" />{" "}
              Powered by Converge
            </span>
          </p>

          <div className="flex gap-4 pt-4">
            {[Facebook, Twitter, Instagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-teal hover:text-white transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Links Column 1 */}
        <div>
          <h4 className="font-bold mb-6 text-white text-lg">Explore</h4>
          <ul className="space-y-4 text-brand-gray">
            {["About Us", "Plans", "Coverage Map", "Careers"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-brand-teal hover:pl-2 transition-all duration-300 block"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Links Column 2 */}
        <div>
          <h4 className="font-bold mb-6 text-white text-lg">Support</h4>
          <ul className="space-y-4 text-brand-gray">
            {[
              "Help Center",
              "Terms of Service",
              "Privacy Policy",
              "Contact Us",
            ].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-brand-teal hover:pl-2 transition-all duration-300 block"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Column */}
        <div>
          <h4 className="font-bold mb-6 text-white text-lg">Stay Updated</h4>
          <p className="text-brand-gray mb-4 text-sm">
            Subscribe to get the latest promos and speed boosts.
          </p>
          <form className="flex flex-col gap-3" onSubmit={handleSubscribe}>
            <input
              type="text"
              value={email}
              placeholder="Email address"
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailError(null); 
              }}
              className="bg-white/5 border border-white/10 p-4 rounded-xl w-full text-white placeholder-brand-gray/50 focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all"
            />
                 {emailError && (
                    <p className="ps-2 text-sm text-red-400">
                      {emailError}
                    </p>
                  )} 
            <button   disabled={emailStatus === "loading"} type="submit" className="bg-brand-teal text-white px-4 py-3 rounded-xl font-bold hover:bg-brand-sky hover:text-brand-navy transition-all flex items-center justify-center gap-2">
               {emailStatus === "loading" ? (
                                       
                    <Loader2 className="animate-spin" />
                                     ) : (
              <span className="flex items-center justify-center gap-2">Subscribe <ArrowRight size={18} /></span>
              )}
    
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-brand-gray text-sm">
        <div>© 2025 PC Fiber. Powered by Converge ICT Solutions.</div>
        <div className="flex gap-6">
          <span className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            System Operational
          </span>
        </div>
      </div>
    </div>
  </footer>
)};

export default React.memo(Footer);
