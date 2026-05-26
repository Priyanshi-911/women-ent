"use client";

import React from "react";
import Link from "next/link";

export default function NetworkImpact() {
  return (
    <div className="bg-[#fcf9f5] min-h-screen w-full relative font-sans text-[#3d3330] pb-24 overflow-x-hidden">
      
      {/* Background Subtle Dot Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-30 z-0" 
        style={{ backgroundImage: 'radial-gradient(#d4c5bd 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}
      ></div>

      {/* Top Header */}
      <header className="relative z-40 bg-[#fcf9f5]/90 backdrop-blur-md px-6 md:px-12 py-4 flex justify-between items-center w-full max-w-[1400px] mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden shadow-sm border border-[#e8dcd0]">
            <img 
              src="https://images.unsplash.com/photo-1605369572399-05d8d64a0f6e?w=100&h=100&fit=crop" 
              alt="Saheli Crafts Logo" 
              className="w-full h-full object-cover" 
            />
          </div>
          <span className="font-semibold text-[22px] text-[#9b3a32] tracking-tight">Saheli Crafts</span>
        </div>
        <div className="flex items-center gap-6">
          <button className="hidden md:block text-[14px] font-semibold text-[#786c69] hover:text-[#9b3a32] transition-colors">Resources</button>
          <button className="hidden md:block text-[14px] font-semibold text-[#786c69] hover:text-[#9b3a32] transition-colors">Impact Report</button>
          <button className="text-[#9b3a32] hover:bg-[#9b3a32]/10 p-2 rounded-full transition-colors">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-[1400px] mx-auto px-6 md:px-12 mt-6 relative z-10 flex flex-col gap-8">
        
        {/* Page Title & Actions */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[12px] font-bold text-[#b24d42] uppercase tracking-wider">Global Network Status</span>
            <h1 className="text-3xl md:text-[40px] font-bold text-[#2d2523] mt-1 tracking-tight">Saheli Network Impact Map</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-[#d8ebf4] text-[#2c5a75] px-5 py-2.5 rounded-full text-sm font-bold shadow-sm hover:bg-[#cbe2ee] transition-colors">
              <span className="material-symbols-outlined text-[18px]">filter_list</span>
              Region: All India
            </button>
            <button className="flex items-center gap-2 bg-[#b24d42] text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:bg-[#9b3a32] transition-colors">
              <span className="material-symbols-outlined text-[18px]">download</span>
              Export PDF
            </button>
          </div>
        </section>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Heatmap (Span 8) */}
          <section className="lg:col-span-8 bg-[#fdfaf7] rounded-[24px] border border-[#ebe0d6] p-6 flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-[#3d3330]">Artisan Density Heatmap</h2>
              <div className="flex items-center gap-2 text-[13px] font-medium text-[#5e514d]">
                <span className="w-3 h-3 rounded-full bg-[#b24d42]"></span>
                Live: 24 active clusters
              </div>
            </div>
            
            {/* Exact Replica Map Area */}
            <div className="flex-1 w-full bg-[#363539] rounded-[16px] overflow-hidden relative min-h-[400px] flex items-center justify-center p-4 md:p-8">
              
              <div className="relative w-full max-w-[600px] aspect-[1.1] mx-auto">
                
                {/* Colored SVG Map using direct Wikimedia Source + Filter logic */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/e/ee/India_blank_map.svg" 
                    alt="India Map" 
                    className="w-full h-full object-contain"
                    style={{ 
                      filter: "invert(60%) sepia(80%) hue-rotate(330deg) saturate(300%) brightness(95%) opacity(0.85) drop-shadow(0px 0px 8px rgba(230,100,80,0.4))" 
                    }}
                    onError={(e) => { 
                      e.currentTarget.src = "https://cdn.jsdelivr.net/gh/djaiss/mapsicon@master/all/in/vector.svg"; 
                    }}
                  />
                  {/* Subtle red overlay to ensure accurate tint matching */}
                  <div className="absolute inset-0 bg-[#e46654] mix-blend-overlay opacity-30 pointer-events-none"></div>
                </div>

                {/* Marker 1: Rajasthan (North West) */}
                <div className="absolute top-[32%] left-[28%] flex items-center justify-center group z-20">
                  <div className="absolute w-14 h-14 rounded-full border-[1.5px] border-[#c0685c]/40"></div>
                  <div className="absolute w-9 h-9 rounded-full border-[1.5px] border-[#c0685c]/60"></div>
                  <div className="absolute w-4 h-4 rounded-full border-[1.5px] border-[#c0685c]/80"></div>
                  <div className="absolute w-1.5 h-1.5 rounded-full bg-[#c0685c]"></div>
                  
                  {/* Tooltip: Red background, Dark Text */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-[40%] -translate-y-[120%] bg-[#b24d42] px-5 py-3 rounded-xl shadow-lg min-w-[160px] cursor-pointer hover:scale-105 transition-transform z-30">
                    <p className="text-[15px] font-bold text-[#2d2220]">Rajasthan Cluster</p>
                    <p className="text-[12px] text-[#2d2220]/80 font-medium">1,240 Artisans</p>
                  </div>
                </div>

                {/* Marker 2: Tripura (East) */}
                <div className="absolute top-[48%] right-[18%] flex items-center justify-center group z-20">
                  <div className="absolute w-14 h-14 rounded-full border-[1.5px] border-[#e46654]/40"></div>
                  <div className="absolute w-9 h-9 rounded-full border-[1.5px] border-[#e46654]/60"></div>
                  <div className="absolute w-4 h-4 rounded-full border-[1.5px] border-[#e46654]/80"></div>
                  <div className="absolute w-1.5 h-1.5 rounded-full bg-[#e46654]"></div>
                  
                  {/* Tooltip: Teal background, White Text */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-[60%] translate-y-[20%] bg-[#425f6e] px-5 py-3 rounded-xl shadow-lg border border-[#527080] min-w-[160px] cursor-pointer hover:scale-105 transition-transform z-30">
                    <p className="text-[15px] font-bold text-white tracking-wide">Tripura Textiles</p>
                    <p className="text-[12px] text-white/80 font-medium">850 Artisans</p>
                  </div>
                </div>
                
                {/* Secondary Marker (South) */}
                <div className="absolute bottom-[28%] left-[45%] flex items-center justify-center z-10">
                  <div className="absolute w-14 h-14 rounded-full border-[1.5px] border-[#c0685c]/40"></div>
                  <div className="absolute w-9 h-9 rounded-full border-[1.5px] border-[#c0685c]/60"></div>
                  <div className="absolute w-4 h-4 rounded-full border-[1.5px] border-[#c0685c]/80"></div>
                  <div className="absolute w-1.5 h-1.5 rounded-full bg-[#c0685c]"></div>

                  {/* Tooltip: Red background, Dark Text */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-[40%] -translate-y-[120%] bg-[#b24d42] px-5 py-3 rounded-xl shadow-lg min-w-[160px] cursor-pointer hover:scale-105 transition-transform z-30">
                    <p className="text-[15px] font-bold text-[#2d2220]">Vishakhapatnam Cluster</p>
                    <p className="text-[12px] text-[#2d2220]/80 font-medium">1,006 Artisans</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Legend */}
            <div className="flex gap-6 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-[#b24d42]"></div>
                <span className="text-[13px] font-medium text-[#3d3330]">High Impact</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-[#9bc3d8]"></div>
                <span className="text-[13px] font-medium text-[#3d3330]">Growing Network</span>
              </div>
            </div>
          </section>

          {/* Right Column: Key Metrics */}
          <section className="lg:col-span-4 flex flex-col gap-5">
            <div className="bg-[#fcf7f2] rounded-[20px] p-6 border border-[#ebe0d6] border-l-4 border-l-[#b24d42] shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
              <div className="flex justify-between items-start mb-2">
                <div className="bg-[#fbece9] p-2 rounded-lg text-[#b24d42]">
                  <span className="material-symbols-outlined text-[22px]">group</span>
                </div>
                <span className="bg-[#fdf4c8] text-[#937217] px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide">
                  +12% MoM
                </span>
              </div>
              <p className="text-[13px] font-medium text-[#786c69] mt-3">Total Artisans Onboarded</p>
              <h3 className="text-3xl font-bold text-[#b24d42] mt-1">12,482</h3>
            </div>

            <div className="bg-[#fcf7f2] rounded-[20px] p-6 border border-[#ebe0d6] border-l-4 border-l-[#336a86] shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
              <div className="flex justify-between items-start mb-2">
                <div className="bg-[#e6f4fc] p-2 rounded-lg text-[#336a86]">
                  <span className="material-symbols-outlined text-[22px]">verified_user</span>
                </div>
              </div>
              <p className="text-[13px] font-medium text-[#786c69] mt-3">Udyam Registrations</p>
              <h3 className="text-3xl font-bold text-[#336a86] mt-1">8,104</h3>
              <div className="w-full bg-[#e8dcd0] h-1.5 rounded-full mt-4 overflow-hidden">
                <div className="bg-[#336a86] h-full rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>

            <div className="bg-[#b24d42] rounded-[20px] p-6 text-white shadow-lg shadow-[#b24d42]/20">
              <div className="flex justify-between items-start mb-2">
                <span className="material-symbols-outlined text-white/80 bg-white/10 p-2 rounded-lg text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  trending_up
                </span>
              </div>
              <p className="text-[13px] font-medium text-white/90 mt-3">Average Income Lift (%)</p>
              <h3 className="text-[34px] font-bold text-white mt-0.5">42.5%</h3>
              <p className="text-[11px] mt-2 font-medium italic text-white/80 tracking-wide">
                Exceeding NGO 2024 Targets
              </p>
            </div>
          </section>
        </div>

        {/* Bottom Section: Government & Sustainability */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8">
          <section className="bg-[#fcf7f2] rounded-[24px] p-6 lg:p-8 flex flex-col justify-center border border-[#e4dcd3]">
            <h3 className="text-[20px] font-semibold text-[#3d3330] mb-6">Government Scheme Adoption</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[13px] font-semibold text-[#3d3330]">PM Vishwakarma</span>
                  <span className="text-[13px] font-semibold text-[#b24d42]">4,200 Artisans</span>
                </div>
                <div className="h-6 w-full bg-[#dfd6cc] rounded-full p-1 border border-[#d6ccbf]">
                  <div className="h-full bg-[#b24d42] rounded-full flex items-center justify-end px-3 transition-all duration-1000" style={{ width: '72%' }}>
                    <span className="text-[10px] text-white font-bold tracking-wider">72%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[13px] font-semibold text-[#3d3330]">SFURTI Clusters</span>
                  <span className="text-[13px] font-semibold text-[#336a86]">12 Approved</span>
                </div>
                <div className="h-6 w-full bg-[#dfd6cc] rounded-full p-1 border border-[#d6ccbf]">
                  <div className="h-full bg-[#4a7285] rounded-full flex items-center justify-end px-3 transition-all duration-1000" style={{ width: '48%' }}>
                    <span className="text-[10px] text-white font-bold tracking-wider">48%</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-[24px] p-6 lg:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#f0e8e2] relative overflow-hidden flex flex-col justify-center">
            <div className="absolute -right-8 -bottom-8 opacity-[0.03] pointer-events-none">
              <span className="material-symbols-outlined text-[#8c7a77]" style={{ fontSize: '200px', fontVariationSettings: "'FILL' 1" }}>eco</span>
            </div>
            
            <h3 className="text-[20px] font-semibold text-[#3d3330] mb-6 relative z-10">Sustainability Impact</h3>
            
            <div className="grid grid-cols-2 gap-4 relative z-10">
              <div className="bg-[#fcf7f2] p-4 rounded-xl border border-[#f3ebe4]">
                <p className="text-[11px] font-bold text-[#8c7a77] uppercase tracking-wider">Natural Dyes Used</p>
                <h4 className="text-[22px] font-bold text-[#b24d42] mt-1">2.4 Tons</h4>
              </div>
              <div className="bg-[#fcf7f2] p-4 rounded-xl border border-[#f3ebe4]">
                <p className="text-[11px] font-bold text-[#8c7a77] uppercase tracking-wider">Plastic Replaced</p>
                <h4 className="text-[22px] font-bold text-[#b24d42] mt-1">15.8k Units</h4>
              </div>
              
              <div className="bg-[#fcf7f2] p-5 rounded-xl border border-[#f3ebe4] col-span-2 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold text-[#8c7a77] uppercase tracking-wider">Zero Waste Certification</p>
                  <h4 className="text-[22px] font-bold text-[#b24d42] mt-1">82% Verified</h4>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#fbece9] flex items-center justify-center text-[#b24d42]">
                  <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Linked Bottom Navigation (Visible on mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-[#fbf4ee] flex justify-around items-center px-4 py-3 shadow-[0_-4px_25px_rgba(0,0,0,0.04)] border-t border-[#f0e6dd]">
        <Link href="/dashboard" className="flex flex-col items-center justify-center text-[#786c69] hover:text-[#9b3a32] transition-colors cursor-pointer px-4">
          <span className="material-symbols-outlined text-[24px]">home</span>
          <span className="text-[11px] font-medium mt-1">Aangan</span>
        </Link>
        <Link href="/bazaar" className="flex flex-col items-center justify-center text-[#786c69] hover:text-[#9b3a32] transition-colors cursor-pointer px-4">
          <span className="material-symbols-outlined text-[24px]">storefront</span>
          <span className="text-[11px] font-medium mt-1">Bazaar</span>
        </Link>
        <Link href="/network" className="flex flex-col items-center justify-center bg-[#b24d42] text-white rounded-full px-7 py-2 shadow-sm cursor-pointer -mt-1">
          <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>hub</span>
          <span className="text-[11px] font-semibold mt-0.5">Network</span>
        </Link>
      </nav>
      
    </div>
  );
}