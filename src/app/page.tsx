"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function VoiceOnboarding() {
  const [isListening, setIsListening] = useState(false);
  const router = useRouter();

  const handleMicClick = () => {
    if (!isListening) {
      setIsListening(true);
    } else {
      setIsListening(false);
      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
    }
  };

  return (
    // 1. "fixed inset-0" completely locks the UI to the viewport. Zero overflow guaranteed.
    // 2. "flex flex-col" with "justify-between" distributes elements safely.
    <div className="fixed inset-0 flex flex-col justify-between bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#fffcf8] to-[#fcf1e3] font-sans">
      
      {/* Header Section */}
      <header className="flex flex-col items-center pt-8 md:pt-12 px-6 flex-shrink-0 z-10">
        {/* Adjusted to 15vh so it scales perfectly on short screens like laptops */}
        <div className="w-[180px] md:w-[220px] h-[15vh] min-h-[120px] max-h-[180px] mb-4 flex justify-center transition-transform hover:scale-[1.02] duration-500">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDD9jO9J7dR872iIxMv1--CCkrTAoUNZQrSGHBbiIJ-H2up_SUqOAtjaq2-kD9glFe5fmMIfQR9y-SbT9v26NmWe5ibhh2bO2W1RuI_LLtbDUykYFAViCSq5b26gyhB7sEITBlS098zMPxgFsRyew0stzGLxGwjEtltAQk-1ueodul3TeayuUYEG2fApw1x0Xltq6MlYDY9Ba3ZDW7M7wFk0jYTsHYXxGfwAZVHaoHTJtJgTdGLXQdQ7QH7pk9RJ53YgQLm-8p1Xrk"
            alt="Saheli Crafts"
            className="w-full h-full object-contain mix-blend-multiply drop-shadow-sm"
          />
        </div>
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-[#9b3a32] tracking-tight">
            Namaste, I am your Saheli.
          </h1>
          <p className="text-base md:text-lg text-[#5a4441] mt-2 opacity-90 font-medium">
            Let's set up your shop. Just speak to me.
          </p>
        </div>
      </header>

      {/* Core: Voice Interaction */}
      {/* flex-1 absorbs all remaining vertical space, centering the mic naturally */}
      <main className="flex-1 flex items-center justify-center relative w-full z-10">
        <div className="relative flex items-center justify-center">
          
          {/* Double Static Thin Gold Halo Rings */}
          <div className="absolute w-[220px] h-[220px] md:w-[280px] md:h-[280px] rounded-full border border-[#f3d99e]/60 pointer-events-none"></div>
          <div className="absolute w-[250px] h-[250px] md:w-[320px] md:h-[320px] rounded-full border border-[#f3d99e]/30 pointer-events-none"></div>
          
          {/* Mic Button */}
          <button
            onClick={handleMicClick}
            className={`relative z-20 w-36 h-36 md:w-44 md:h-44 rounded-full bg-[radial-gradient(circle,#dfa824_0%,#9e7600_100%)] shadow-[0_15px_40px_rgba(158,118,0,0.4)] flex items-center justify-center transition-all duration-300 focus:outline-none ${
              isListening ? "scale-[1.12] ring-8 ring-[#dfa824]/20 animate-pulse" : "hover:scale-105 hover:shadow-[0_20px_50px_rgba(158,118,0,0.5)]"
            }`}
          >
            <span
              className="material-symbols-outlined text-white text-6xl md:text-7xl drop-shadow-md"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              mic
            </span>
          </button>
        </div>
      </main>

      {/* Footer: Progress Track */}
      {/* Fixed bottom padding to ensure it sits perfectly above the screen edge */}
      <footer className="w-full px-6 pb-8 md:pb-12 flex-shrink-0 z-10 relative">
        <div className="max-w-md mx-auto relative pt-4">
          
          {/* Background Gray Line */}
          <div className="absolute top-1/2 left-6 right-6 h-[2px] bg-[#dec0bc] -translate-y-1/2 z-0 mt-2"></div>
          
          {/* Active Red Line */}
          <div className="absolute top-1/2 left-6 w-[45%] h-[2px] bg-[#9b3a32] -translate-y-1/2 z-0 mt-2"></div>

          {/* Nodes Container */}
          <div className="flex items-center justify-between relative z-10 px-0">
            
            {/* Step 1: Active (House) */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-[#9b3a32] flex items-center justify-center text-white ring-8 ring-[#fcf1e3] shadow-md transition-transform hover:scale-110 cursor-pointer">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  home
                </span>
              </div>
              <span className="text-sm font-bold text-[#9b3a32] mt-1">House</span>
            </div>
            
            {/* Step 2: Pending (ID Card) */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-[#f3eade] flex items-center justify-center text-[#8c7471] ring-8 ring-[#fcf1e3] transition-colors hover:bg-[#e8dfd3] cursor-pointer">
                <span className="material-symbols-outlined text-xl">badge</span>
              </div>
              <span className="text-sm font-semibold text-[#8c7471] mt-1">ID Card</span>
            </div>
            
            {/* Step 3: Pending (Shop) */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-[#f3eade] flex items-center justify-center text-[#8c7471] ring-8 ring-[#fcf1e3] transition-colors hover:bg-[#e8dfd3] cursor-pointer">
                <span className="material-symbols-outlined text-xl">storefront</span>
              </div>
              <span className="text-sm font-semibold text-[#8c7471] mt-1">Shop</span>
            </div>

          </div>
        </div>
      </footer>
    </div>
  );
}