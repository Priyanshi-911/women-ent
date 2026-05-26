import React from 'react';
import Link from 'next/link';

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-[#F6F2EB] border-t border-[#E8E1D7] z-50">
      {/* 'justify-around' is the magic class here. Since there are exactly 3 items left 
        inside this flex container, Tailwind will distribute the horizontal space 
        perfectly evenly among them, keeping everything symmetrical.
      */}
      <div className="flex items-center justify-around h-20 max-w-screen-xl mx-auto px-4">
        
        {/* 1. Aangan (Home) - Active State */}
        <Link 
          href="/" 
          className="flex flex-col items-center justify-center"
        >
          {/* The background pill wraps both the icon and text based on your layout */}
          <div className="flex flex-col items-center justify-center bg-[#AC4C3D] text-white w-[5.5rem] h-14 rounded-3xl shadow-sm">
            <svg className="w-5 h-5 mb-0.5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.47 3.84a.75.75 0 011.06 0l8.99 9a.75.75 0 11-1.06 1.06l-1.51-1.51V20.25a.75.75 0 01-.75.75H14.25a.75.75 0 01-.75-.75v-3.75a.75.75 0 00-.75-.75h-1.5a.75.75 0 00-.75.75v3.75a.75.75 0 01-.75.75H5.25a.75.75 0 01-.75-.75V12.39l-1.51 1.51a.75.75 0 11-1.06-1.06l8.99-9z" />
            </svg>
            <span className="text-[10px] font-medium tracking-wide">Aangan</span>
          </div>
        </Link>

        {/* ---> Jadu link has been completely deleted from here <--- */}

        {/* 2. Bazaar (Store) - Inactive State */}
        <Link 
          href="/bazaar" 
          className="flex flex-col items-center justify-center text-[#5C4D43] hover:text-[#AC4C3D] transition-colors w-[5.5rem]"
        >
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
          </svg>
          <span className="text-[10px] font-medium tracking-wide">Bazaar</span>
        </Link>

        {/* 3. Network - Inactive State */}
        <Link 
          href="/network" 
          className="flex flex-col items-center justify-center text-[#5C4D43] hover:text-[#AC4C3D] transition-colors w-[5.5rem]"
        >
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
          </svg>
          <span className="text-[10px] font-medium tracking-wide">Network</span>
        </Link>

      </div>
    </nav>
  );
}