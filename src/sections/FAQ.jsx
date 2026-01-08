import React, { useState, useRef, useEffect } from "react";
import { Search, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("General");

  // Scroll mechanics for Mobile Tabs
  const tabsRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const categories = [
    "General",
    "Plans & Pricing",
    "How-To",
    "Troubleshooting",
    "Account",
    "Billing",
    "Technical",
  ];

  const faqs = [
    {
      category: "General",
      question: "Ano ang PC Fiber Prepaid?",
      answer:
        "Ang PC Fiber ay prepaid fiber internet na walang monthly bill at walang kontrata. Powered by Converge network.",
    },
    {
      category: "General",
      question: "Paano mag-load?",
      answer:
        "Download lang ang PC Life+ App, i-link ang iyong account, at pumili ng load promo.",
    },
    {
      category: "General",
      question: "Saan pwede mag-bayad?",
      answer: "Pwede magbayad via GCash, Maya, or 7-Eleven kiosks.",
    },
    {
      category: "Troubleshooting",
      question: "Ano ang gagawin kapag walang internet?",
      answer:
        "Pumunta sa Support Hub section sa website na ito o sa app at gamitin ang Modem Checker.",
    },
    {
      category: "Plans & Pricing",
      question: "May kontrata ba ang PC Fiber?",
      answer:
        "Wala po. Ang PC Fiber ay prepaid, kaya walang kontrata at lock-in period.",
    },
    {
      category: "How-To",
      question: "Paano i-check ang data usage?",
      answer:
        "Maaaring i-check ang iyong data usage sa PC Life+ App sa Account Management section.",
    },
  ];

  const filteredFaqs = faqs.filter((faq) => faq.category === activeCategory);

  // --- Scroll Logic for Tabs ---
  const checkScroll = () => {
    if (tabsRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabsRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scrollTabs = (direction) => {
    if (tabsRef.current) {
      const scrollAmount = 200;
      tabsRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    // ADDED: 'border-b border-white/10' to create separation from footer
    <section id="faq" className="py-16 md:py-24 px-4 md:px-12 bg-brand-navy min-h-[80vh] font-sans relative overflow-hidden border-b border-white/10">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-64 h-64 md:w-96 md:h-96 bg-brand-teal rounded-full blur-[80px] md:blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="mb-10 md:mb-16 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-3 md:mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-brand-gray text-base md:text-xl max-w-2xl mx-auto md:mx-0">
            Find answers about your prepaid fiber connection, payments, and
            troubleshooting.
          </p>
        </div>

        {/* Search Bar */}
        {/* <div className="relative mb-10 md:mb-16">
          <input
            type="text"
            placeholder="Search for a question..."
            className="w-full py-3 md:py-4 pl-12 md:pl-14 pr-4 rounded-2xl bg-brand-light/5 border border-brand-gray/20 text-white placeholder-brand-gray/70 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-brand-teal/50 focus:bg-brand-light/10 transition-all duration-300"
          />
          <Search
            className="absolute left-4 md:left-5 top-1/2 -translate-y-1/2 text-brand-gray"
            size={20}
          />
        </div> */}

        {/* Category Tabs - Mobile Optimized with Arrows */}
        <div className="sticky top-0 z-20 bg-brand-navy/95 backdrop-blur-md mb-6 md:mb-8 border-b border-brand-gray/20 -mx-4 px-4 md:mx-0 md:px-0">
          <div className="relative flex items-center">
            {/* Left Arrow (Mobile Only) */}
            <div
              className={`absolute left-0 top-0 bottom-0 z-30 flex items-center transition-opacity duration-300 ${
                canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand-navy to-transparent w-12 md:w-16 pointer-events-none" />
              <button
                onClick={() => scrollTabs("left")}
                className="relative z-40 p-1 rounded-full bg-brand-gray/20 text-white hover:bg-brand-teal transition-colors ml-0 md:ml-2"
              >
                <ChevronLeft size={18} />
              </button>
            </div>

            {/* Scrollable List */}
            <div
              ref={tabsRef}
              onScroll={checkScroll}
              className="flex overflow-x-auto no-scrollbar gap-6 md:gap-8 w-full px-2 md:px-0 scroll-smooth"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap pb-3 md:pb-4 text-sm md:text-base font-medium transition-all duration-300 border-b-2 ${
                    activeCategory === category
                      ? "text-brand-teal border-brand-teal"
                      : "text-brand-gray border-transparent hover:text-brand-sky"
                  }`}
                >
                  {category}
                </button>
              ))}
              <div className="w-8 flex-shrink-0 md:hidden"></div>
            </div>

            {/* Right Arrow (Mobile Only) */}
            <div
              className={`absolute right-0 top-0 bottom-0 z-30 flex items-center justify-end transition-opacity duration-300 ${
                canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-l from-brand-navy to-transparent w-12 md:w-16 pointer-events-none" />
              <button
                onClick={() => scrollTabs("right")}
                className="relative z-40 p-1 rounded-full bg-brand-gray/20 text-white hover:bg-brand-teal transition-colors mr-0 md:mr-2"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-0">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="border-b border-brand-gray/20 last:border-none group"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full flex justify-between items-start md:items-center py-5 md:py-6 text-left focus:outline-none"
                >
                  <span
                    className={`text-base md:text-xl font-medium transition-colors duration-300 pr-4 ${
                      openIndex === idx
                        ? "text-brand-teal"
                        : "text-brand-light group-hover:text-white"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`flex-shrink-0 transform transition-transform duration-300 text-brand-gray mt-1 md:mt-0 ${
                      openIndex === idx
                        ? "rotate-180 text-brand-teal"
                        : "rotate-0"
                    }`}
                  >
                    <ChevronDown size={18} className="md:w-6 md:h-6" />
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === idx
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pb-6 md:pb-8 pr-4 md:pr-8 text-brand-gray leading-relaxed text-sm md:text-lg">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-brand-gray text-sm md:text-base">
              No related questions found.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
