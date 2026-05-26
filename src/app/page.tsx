import React from 'react';
import Link from 'next/link';
import img from "../../public/ChatGPT Image May 26, 2026, 10_34_32 AM.png";

export default function WelcomeOverview() {
  const navItems = [
    { href: '/', icon: 'home', label: 'Home' },
    { href: '/dashboard', icon: 'storefront', label: 'My Shop' },
    { href: '/bazaar', icon: 'shopping_bag', label: 'Bazaar' },
    { href: '/network', icon: 'hub', label: 'Network' },
  ];

  return (
    <div className="min-h-screen bg-[#fcf9f5] flex flex-col font-sans text-[#3d3330]">
      
      {/* -------------------- TOP NAVBAR -------------------- */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#f0e8e0] shadow-sm px-6 lg:px-12 py-4 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <Link href="/" className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-[#e8dcd0] shrink-0">
            <img 
              src={img.src}
              alt="Saheli Logo" 
              className="w-full h-full object-cover" 
            />
          </div>
          <span className="font-bold text-[#8c3329] text-xl tracking-wide">Saheli Crafts</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-2 text-[#7a6a65] hover:text-[#8c3329] font-medium transition-colors group"
            >
              <span className="material-symbols-outlined text-[20px] transition-transform group-hover:scale-110">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </header>

      {/* Mobile Navigation (Scrollable horizontally on small screens) */}
      <nav className="md:hidden flex items-center gap-6 overflow-x-auto px-6 py-3 bg-white border-b border-[#f0e8e0] hide-scrollbar">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-1.5 text-[#7a6a65] hover:text-[#8c3329] font-medium transition-colors whitespace-nowrap text-sm"
          >
            <span className="material-symbols-outlined text-[18px]">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>


      {/* -------------------- MAIN CONTENT AREA -------------------- */}
      <main className="flex-1 flex flex-col items-center py-12 px-6 lg:px-12 w-full">
        
        {/* CARD 1: HERO SECTION */}
        <section className="bg-white max-w-6xl w-full rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[#f0e8e0] p-10 md:p-16 mb-8 flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-4 overflow-hidden">
          
          {/* Left Content */}
          <div className="flex-1 z-10">
            <h1 className="text-3xl md:text-[2.75rem] leading-[1.15] font-bold text-[#8c3329] mb-6">
              Everything you need,<br />
              all in one place.
            </h1>
            
            {/* Small Decorative Line */}
            <div className="w-8 h-0.5 bg-[#8c3329] mb-6"></div>
            
            <p className="text-[#5e514d] text-[17px] max-w-md mb-12">
              From registration to running your shop,<br />
              I'll help you every step of the way.
            </p>

            {/* Icon Features */}
            <div className="flex flex-wrap gap-8 md:gap-12">
              {/* Feature 1 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-[#fbf5f0] rounded-full flex items-center justify-center mb-3 text-[#8c3329]">
                  <span className="material-symbols-outlined text-[26px]">handyman</span>
                </div>
                <span className="text-[13px] font-semibold text-[#5e514d]">Easy Setup</span>
              </div>
              
              {/* Feature 2 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-[#fbf5f0] rounded-full flex items-center justify-center mb-3 text-[#8c3329]">
                  <span className="material-symbols-outlined text-[26px]">local_police</span>
                </div>
                <span className="text-[13px] font-semibold text-[#5e514d]">Secure & Safe</span>
              </div>
              
              {/* Feature 3 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-[#fbf5f0] rounded-full flex items-center justify-center mb-3 text-[#8c3329]">
                  <span className="material-symbols-outlined text-[26px]">storefront</span>
                </div>
                <span className="text-[13px] font-semibold text-[#5e514d]">Grow Your Business</span>
              </div>
            </div>
          </div>

          {/* Right Content / Illustration */}
          <div className="flex-1 flex justify-center lg:justify-end w-full relative">
            <div className="w-full max-w-[600px] aspect-[5/4] relative lg:scale-110 origin-right transition-transform">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt="Woman setting up business"
                className="w-full h-full scale-150 object-contain"
              />
            </div>
          </div>
        </section>


        {/* CARD 2: HOW IT WORKS */}
        <section className="bg-white max-w-6xl w-full rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[#f0e8e0] p-10 md:p-16 text-center">
          
          <h2 className="text-3xl font-bold text-[#8c3329] mb-4">How it works</h2>
          {/* Centered Decorative Line */}
          <div className="w-6 h-0.5 bg-[#8c3329] mx-auto mb-16"></div>

          {/* Steps Container */}
          <div className="relative">
            
            {/* Dashed Connecting Line (Visible on Desktop) */}
            <div className="hidden md:block absolute top-[4.5rem] left-[12.5%] right-[12.5%] h-[2px] border-t-[2px] border-dashed border-[#e6dcd0] z-0"></div>

            {/* Grid for Steps */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-4 relative z-10">
              
              {/* Step 1 */}
              <div className="flex flex-col items-center bg-white px-2">
                <span className="text-[#8c3329] font-bold text-sm mb-3">1</span>
                <div className="w-[72px] h-[72px] bg-[#fbf5f0] rounded-full flex items-center justify-center mb-5 text-[#8c3329] shadow-sm">
                  <span className="material-symbols-outlined text-[32px]">mic</span>
                </div>
                <h3 className="font-semibold text-[#3d3330] text-[15px] mb-1">Tap and speak</h3>
                <p className="text-[#7a6a65] text-[13px]">I'll listen to your details.</p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center bg-white px-2">
                <span className="text-[#8c3329] font-bold text-sm mb-3">2</span>
                <div className="w-[72px] h-[72px] bg-[#fbf5f0] rounded-full flex items-center justify-center mb-5 text-[#8c3329] shadow-sm">
                  <span className="material-symbols-outlined text-[32px]">badge</span>
                </div>
                <h3 className="font-semibold text-[#3d3330] text-[15px] mb-1">Verify your identity</h3>
                <p className="text-[#7a6a65] text-[13px]">Quick and secure.</p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center bg-white px-2">
                <span className="text-[#8c3329] font-bold text-sm mb-3">3</span>
                <div className="w-[72px] h-[72px] bg-[#fbf5f0] rounded-full flex items-center justify-center mb-5 text-[#8c3329] shadow-sm">
                  <span className="material-symbols-outlined text-[32px]">storefront</span>
                </div>
                <h3 className="font-semibold text-[#3d3330] text-[15px] mb-1">Set up your shop</h3>
                <p className="text-[#7a6a65] text-[13px]">Tell me about your shop.</p>
              </div>

              {/* Step 4 */}
              <div className="flex flex-col items-center bg-white px-2">
                <span className="text-[#8c3329] font-bold text-sm mb-3">4</span>
                <div className="w-[72px] h-[72px] bg-[#fbf5f0] rounded-full flex items-center justify-center mb-5 text-[#8c3329] shadow-sm">
                  <span className="material-symbols-outlined text-[32px]">check_circle</span>
                </div>
                <h3 className="font-semibold text-[#3d3330] text-[15px] mb-1">You're all set!</h3>
                <p className="text-[#7a6a65] text-[13px]">Start your journey.</p>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* -------------------- FOOTER -------------------- */}
      <footer className="w-full py-8 px-6 lg:px-12 border-t border-[#e8dcd0] bg-[#fcf9f5] mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[13px] text-[#7a6a65]">
          <p>© 2026 Saheli Crafts. Empowering Women Artisans.</p>
          <div className="flex gap-6 font-medium">
            <Link href="/privacy" className="hover:text-[#8c3329] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#8c3329] transition-colors">Terms of Service</Link>
            <Link href="/support" className="hover:text-[#8c3329] transition-colors">Support</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}