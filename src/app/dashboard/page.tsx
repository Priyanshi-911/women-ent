"use client";
import DashboardCards from "@/components/DashboardCards";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Dashboard() {
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setIsPulsing(true);
      setTimeout(() => setIsPulsing(false), 1000);
    }, 3000);
    return () => clearInterval(pulseInterval);
  }, []);

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#fcf9f5] relative font-sans text-[#3d3330] overflow-hidden">
      
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 z-0" 
        style={{ backgroundImage: 'radial-gradient(#d4c5bd 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}
      ></div>

      {/* Top Header */}
      <header className="flex-shrink-0 z-40 bg-[#fcf9f5]/95 backdrop-blur-md px-6 py-4 flex justify-between items-center w-full border-b border-[#e8dcd0]/50 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#d39634] shadow-sm">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEnRVvUj9SNN5rVQvWa7cD2uIVHN1C0aSop12VadeXntU9c5Na6zm1Pya8Aus-LhxI3GY5YYN04QoEOL3d0m5NLT0QVCnXHjHbeXndIeTZltIpmAfNpNfv64Z0ywptSzqEwzWVUFtiawmKqMZG0Iux5TuK3tMJH3SiOvUwqFmDObRHYAg2v9QQQzl3cM4CoVz7oKh51lvEPaOiTOCShdKWaBpgFyI01cHoiVDhWFzdR4WBVD8OngqGhsQnykl7tpS_Uf3SZZA2T6U"
              alt="Lakshmi Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-lg md:text-xl font-semibold text-[#a84439] leading-none">
              Shubhkamnayein, Lakshmi!
            </h1>
            <div className="inline-flex items-center w-fit px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#e8f5e9] text-[#2e7d32] border border-[#c8e6c9]">
              <span className="material-symbols-outlined text-[14px] mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
              Govt Verified Kaarigar
            </div>
          </div>
        </div>
        <button className="material-symbols-outlined text-[#a84439] text-3xl hover:bg-black/5 p-2 rounded-full transition-colors">
          notifications
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-10 w-full hide-scrollbar">
        <div className="max-w-[1400px] mx-auto px-6 py-6 flex flex-col gap-6 pb-20">
          
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#fcf7f2] border border-[#e8ded6] rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] relative flex flex-col justify-between">
              <div className="absolute top-6 right-6 w-12 h-12 bg-[#ece4dc] rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-[#c5b8af] text-3xl">local_florist</span>
              </div>
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-[#a84439] mb-2">Mera Aangan</h2>
                <p className="text-[15px] text-[#5e514d]">Your digital workspace for beautiful hand-crafted stories.</p>
              </div>
              <div className="flex gap-4">
                <div className="bg-[#fbece9] border border-[#f2d7d2] p-4 rounded-xl flex-1 flex flex-col justify-center">
                  <span className="text-[13px] font-semibold text-[#a84439] mb-1">TOTAL EARNINGS</span>
                  <span className="text-xl font-medium text-[#a84439]">₹14,500</span>
                </div>
                <div className="bg-[#e9f2f4] border border-[#dce9eb] p-4 rounded-xl flex-1 flex flex-col justify-center">
                  <span className="text-[13px] font-semibold text-[#486673] mb-1">ACTIVE TASKS</span>
                  <span className="text-xl font-medium text-[#486673]">03</span>
                </div>
              </div>
            </div>

            <div className="bg-[#e4dcd3] rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] relative flex flex-col justify-between">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center text-[#a84439] shadow-sm">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    shopping_bag
                  </span>
                </div>
                <span className="bg-[#a84439] text-white px-3 py-1 rounded-full text-[12px] font-bold tracking-wide">
                  2 NEW
                </span>
              </div>
              <div>
                <h3 className="text-lg font-medium text-[#3d3330] mb-1">New Orders</h3>
                <p className="text-[15px] text-[#5e514d]">Manage your recent textile and terracotta requests.</p>
              </div>
              <div className="mt-6 flex justify-end">
                <Link href="/bazaar" className="bg-[#a84439] text-white text-[15px] font-medium px-6 py-2.5 rounded-full hover:bg-[#8c372e] transition-colors shadow-md">
                  View Bazaar
                </Link>
              </div>
            </div>
          </section>

          {/* REPLACED THE HARDCODED STATIC CARDS WITH THE COMPONENT */}
          <section className="-mx-4"> 
            {/* Added slight negative margin to counteract the padding inside the DashboardCards component so it aligns perfectly with the rest of your layout */}
            <DashboardCards />
          </section>

          <section>
            <button className="w-full bg-[#4f6b75] text-white p-5 rounded-[20px] flex items-center justify-between hover:bg-[#3f5761] transition-colors shadow-md">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  handshake
                </span>
                <span className="text-lg md:text-xl font-medium">Call a Saheli</span>
              </div>
              <span className="text-[13px] md:text-sm font-light tracking-wide opacity-90 hidden sm:block">
                Instant Support from Sisters
              </span>
            </button>
          </section>
        </div>
      </main>

      <button 
        className={`absolute bottom-24 right-6 z-[60] bg-[#a84439] text-white w-16 h-16 rounded-full shadow-[0_8px_20px_rgba(168,68,57,0.4)] flex items-center justify-center transition-transform hover:scale-110 active:scale-95 ${isPulsing ? 'ring-4 ring-[#a84439]/30' : ''}`}
      >
        <span className="material-symbols-outlined text-3xl">
          photo_camera
        </span>
      </button>

      {/* Linked Bottom Nav */}
      <nav className="flex-shrink-0 w-full z-50 bg-[#f4ebe1] flex justify-around items-center px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] border-t border-[#e8dcd0]">
        <Link href="/dashboard" className="flex flex-col items-center justify-center bg-[#a84439] text-white rounded-full px-6 py-1.5 shadow-sm cursor-pointer">
          <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="text-[11px] font-semibold mt-0.5">Aangan</span>
        </Link> 
        <Link href="/bazaar" className="flex flex-col items-center justify-center text-[#736662] hover:text-[#a84439] transition-colors cursor-pointer px-4">
          <span className="material-symbols-outlined text-[24px]">storefront</span>
          <span className="text-[11px] font-medium mt-0.5">Bazaar</span>
        </Link>
        <Link href="/network" className="flex flex-col items-center justify-center text-[#736662] hover:text-[#a84439] transition-colors cursor-pointer px-4">
          <span className="material-symbols-outlined text-[24px]">hub</span>
          <span className="text-[11px] font-medium mt-0.5">Network</span>
        </Link>
      </nav>
      
    </div>
  );
}