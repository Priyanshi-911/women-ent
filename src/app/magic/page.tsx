"use client";

import { useState, useEffect } from "react";
import BottomNav from "@/components/BottomNav";

export default function MagicListing() {
  const [loaded, setLoaded] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  // Trigger staggered entrance animation on mount
  useEffect(() => {
    // Slight delay to ensure smooth rendering before animation starts
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const getTagStyle = (delayMs: number) => ({
    transition: "all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
    transitionDelay: `${delayMs}ms`,
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(20px)",
  });

  return (
    <div className="font-body-md text-on-background min-h-screen pb-24 overflow-x-hidden relative">
      {/* Top App Bar */}
      <header className="bg-surface-variant/30 backdrop-blur-sm shadow-sm shadow-primary/5 docked full-width sticky top-0 z-40">
        <div className="flex justify-between items-center w-full px-container-margin-mobile py-unit max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-azqEtbp25RUFCFQOGwF0Xnxw0aFQ6my0IpppeqQTogHWTCeZx5rjxc9JpTaDrUxDlF4uyCRjyQTXOgJz5KxhQ89Vdtz9bmqu33ITwdFJ5PM8RSfMMtTIe35i-Jc-nhsIjDT4xFqgphwo-tttRag3YbyZJj4C2q2wrnOk-xjFzRQi49eM2SHEiN72HopWzcM4dd9uPIbnxRw-z_gbAQko1PSAhPSW-e5TZpDvNt3vQ33w7JlSO2CsfaG2e02Od6fLy63z8RC3Bz8"
                alt="Artisan Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-bold">
              Saheli Crafts
            </h1>
          </div>
          <button className="material-symbols-outlined text-primary p-2 hover:bg-primary-container/10 transition-colors rounded-full active:scale-95 duration-150">
            notifications
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto flex flex-col min-h-[calc(100vh-140px)]">
        {/* Split Screen Layout */}
        <div className="flex-1 flex flex-col md:flex-row h-full">
          {/* Top/Left Half: Raw Photo Section */}
          <section className="relative w-full h-[397px] md:h-auto md:w-1/2 p-4 md:p-gutter">
            <div className="relative h-full w-full rounded-xl overflow-hidden shadow-xl">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDD6tBWftzaef8aqITddVxXrazktj8aiBaVpwjI8n--nTN3cDQT-Dz9_53DRdN2E9yLXeDGFLmObbI4eq85hsZ66E3hbdd7KydYPkamdt9SAi1QXd-7k2QAQeGpfh7InqIzKEOm2OituzRRKDlTYWlnW32clzD594kgHg7pqgf611CRH_1jZeAgDJZmQ0CKfKhj-XmUiHNr7Bv49u1x6WKT_Bw4COUbcksHxzVhIJOP_Rd_kmdbgh6fqzY2XQCKF48sX_Fm8wv0Lpg"
                alt="Raw Saree Photo"
                className="w-full h-full object-cover"
              />
              {/* AI Scan Effect */}
              <div className="absolute inset-0 pointer-events-none z-10">
                <div className="ai-scanner w-full h-1 opacity-60 shadow-[0_0_15px_#a1382f]"></div>
              </div>
              
              {/* Overlay Tags */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-6 z-20">
                <div
                  style={getTagStyle(400)}
                  className="tag-float tag-delay-1 self-start bg-surface/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-primary/20 mb-4 flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-primary text-sm">settings_ethernet</span>
                  <span className="font-label-lg text-primary">Craft: Chanderi</span>
                </div>
                <div
                  style={getTagStyle(700)}
                  className="tag-float tag-delay-2 self-end bg-surface/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-primary/20 mb-4 flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-primary text-sm">payments</span>
                  <span className="font-label-lg text-primary">Suggested: ₹2,400</span>
                </div>
                <div
                  style={getTagStyle(1000)}
                  className="tag-float tag-delay-3 self-center bg-surface/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-primary/20 flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-primary text-sm">inventory_2</span>
                  <span className="font-label-lg text-primary">B2B MOQ: 10</span>
                </div>
              </div>
            </div>
          </section>

          {/* Bottom/Right Half: AI Generating Card */}
          <section className="w-full md:w-1/2 p-4 md:p-gutter flex flex-col justify-center relative z-10">
            <div className="bg-surface-container-low rounded-xl p-8 border border-outline-variant/30 shadow-sm relative overflow-hidden">
              <div className="kolam-pattern-alt absolute inset-0"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-primary-container/20 p-2 rounded-lg">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                      magic_button
                    </span>
                  </div> 
                </div>

                {/* Analysis Progress */}
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-label-lg text-on-surface-variant">Texture Detail Extraction</span>
                      <span className="font-label-lg text-primary">85%</span>
                    </div>
                    <div className="h-2 w-full bg-surface-variant rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-[85%] rounded-full transition-all duration-1000"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-label-lg text-on-surface-variant">Market Price Benchmarking</span>
                      <span className="font-label-lg text-primary">92%</span>
                    </div>
                    <div className="h-2 w-full bg-surface-variant rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-[92%] rounded-full transition-all duration-1000 delay-300"></div>
                    </div>
                  </div>
                  <div className="bg-surface-bright/50 p-4 rounded-lg border border-primary/10">
                    <p className="font-body-md text-on-surface-variant italic">
                      "This weave matches authentic Chanderi GI-tag specifications. Suggesting a premium placement in the Bazaar."
                    </p>
                  </div>
                </div>

                {/* Primary Action Button */}
                <div className="mt-10">
                  <button 
                    onClick={() => setIsPublishing(true)}
                    className={`w-full py-4 bg-secondary-container hover:bg-on-secondary-container/20 text-on-secondary-container font-headline-md rounded-full shadow-lg transition-all duration-300 flex items-center justify-center gap-3 ${isPublishing ? 'scale-95' : 'active:scale-95'}`}
                  >
                    <span className="material-symbols-outlined">publish</span>
                    {isPublishing ? 'Publishing...' : 'Looks Good! Publish'}
                  </button>
                  <p className="text-center mt-4 font-label-sm text-on-surface-variant uppercase tracking-widest">
                    Powered by Saheli AI
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}