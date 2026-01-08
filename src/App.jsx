import React, { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// Import components that are "above the fold"
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";

// Lazy-load components "below the fold"
const HowItWorks = React.lazy(() => import("./sections/HowItWorks"));
const Plans = React.lazy(() => import("./sections/Plans"));
const SupportHub = React.lazy(() => import("./sections/SupportHub"));
const FAQ = React.lazy(() => import("./sections/FAQ"));
const CTASection = React.lazy(() => import("./sections/CTASection"));
const Footer = React.lazy(() => import("./sections/Footer"));

// Loading fallback
const FullPageLoader = () => (
  <div className="flex h-screen w-full items-center justify-center bg-brand-navy">
    <Loader2 className="h-12 w-12 animate-spin text-brand-teal" />
  </div>
);

function App() {
  return (
    <>
        <ToastContainer position="bottom-center" />
      <Navbar />
      <Hero />

      {/* The order inside Suspense determines the visual order on the page */}
      <Suspense fallback={<FullPageLoader />}>
        {/* <HowItWorks />  */}
        <Plans />
        <SupportHub />
        <FAQ /> {/* Moved down here */}
        <CTASection />
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
