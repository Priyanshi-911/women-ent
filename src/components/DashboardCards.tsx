"use client";

import React, { useState } from 'react';

export interface Option {
  label: string;
  value: string;
  description: string;
  infoLink?: string;
}

// --- 1. SCHEMES DATA ---
export const REGISTRATIONS: Option[] = [
  {
    label: 'Udyam (MSME)',
    value: 'udyam',
    description: 'Official MSME registration required for many government schemes and MSME benefits.',
    infoLink: 'https://udyamregistration.gov.in/'
  },
  {
    label: 'GST Registration',
    value: 'gst',
    description: 'Required for many businesses involved in inter-state trade or above turnover limits.',
    infoLink: 'https://www.gst.gov.in/'
  },
  {
    label: 'FSSAI License',
    value: 'fssai',
    description: 'Mandatory registration or license for food-related businesses.',
    infoLink: 'https://foscos.fssai.gov.in/'
  },
  {
    label: 'SHG Membership',
    value: 'shg',
    description: 'Membership in a Self Help Group that may provide access to women-focused microfinance schemes.',
    infoLink: 'https://aajeevika.gov.in/' 
  },
  {
    label: 'Startup India Recognition',
    value: 'startup_india',
    description: 'Recognition under Startup India for eligible innovation-led startups.',
    infoLink: 'https://www.startupindia.gov.in/'
  },
  {
    label: 'Trade License',
    value: 'trade_license',
    description: 'Municipal trade license required for certain local businesses and shops.',
    infoLink: 'https://www.india.gov.in/' 
  }
];

// --- 2. TRAINING DATA ---
export const TRAINING_PROGRAMS: Option[] = [
  {
    label: 'SAMARTH Scheme',
    value: 'samarth',
    description: 'Capacity Building in Textile Sector. Offers skill upgradation programs for traditional weavers and artisans.',
    infoLink: 'https://samarth-textiles.gov.in/'
  },
  {
    label: 'Skill India Digital (PMKVY)',
    value: 'pmkvy',
    description: 'Pradhan Mantri Kaushal Vikas Yojana provides certification and free industry-relevant skill training.',
    infoLink: 'https://www.skillindiadigital.gov.in/'
  },
  {
    label: 'NIFT Artisan Workshops',
    value: 'nift',
    description: 'Design intervention and contemporary skill workshops organized by the National Institute of Fashion Technology.',
    infoLink: 'https://www.nift.ac.in/'
  },
  {
    label: 'PMGDISHA (Digital Literacy)',
    value: 'pmgdisha',
    description: 'Making rural communities digitally literate. Learn how to manage your business online, use digital payments, and access portals.',
    infoLink: 'https://www.pmgdisha.in/'
  }
];

// --- 3. GI CERTIFICATION DATA ---
export const GI_CERTIFICATIONS: Option[] = [
  {
    label: 'What is a GI Tag?',
    value: 'gi_info',
    description: 'A Geographical Indication (GI) is a sign used on products that have a specific geographical origin and possess qualities or a reputation due to that origin.',
    infoLink: 'https://ipindia.gov.in/registered-gls.htm'
  },
  {
    label: 'Authorized User Registration',
    value: 'authorized_user',
    description: 'If your craft is already GI-registered (e.g., Chanderi Saree, Bastar Dhokra), apply to become an Authorized User to legally use the tag.',
    infoLink: 'https://ipindia.gov.in/form-and-fees-gi.htm'
  },
  {
    label: 'GI Mahotsav & Exhibitions',
    value: 'gi_events',
    description: 'Participate in government-sponsored trade fairs specifically for GI-certified artisans to reach global buyers.',
    infoLink: 'https://www.tepc.in/' // Example export promotion link
  }
];

// Define the available modal types
type ModalType = 'schemes' | 'training' | 'gi' | null;

export default function DashboardCards() {
  // Using a single state to track WHICH modal is open, rather than multiple booleans
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  // Helper function to get the correct content based on the active modal
  const getModalContent = () => {
    switch (activeModal) {
      case 'schemes':
        return {
          title: "My Schemes & Registrations",
          subtitle: "Explore official government schemes and mandatory registrations.",
          data: REGISTRATIONS
        };
      case 'training':
        return {
          title: "Skill Development & Training",
          subtitle: "Upgrade your craft and digital skills with official training programs.",
          data: TRAINING_PROGRAMS
        };
      case 'gi':
        return {
          title: "GI Certification & Authentication",
          subtitle: "Protect your traditional crafts and become an authorized geographic producer.",
          data: GI_CERTIFICATIONS
        };
      default:
        return null;
    }
  };

  const modalContent = getModalContent();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      {/* --- DASHBOARD CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* 1. My Schemes Card */}
        <div 
          onClick={() => setActiveModal('schemes')}
          className="bg-[#f2efe9] rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:shadow-md hover:-translate-y-1 transition-all duration-200 border border-transparent hover:border-[#e8dcd0]"
        >
          <div className="w-14 h-14 bg-[#fcebb6] rounded-full flex items-center justify-center mb-4 shadow-sm">
            <span className="material-symbols-outlined text-[#a07a19]">description</span>
          </div>
          <h3 className="text-lg font-semibold text-[#3d3330]">My Schemes</h3>
          <p className="text-sm text-[#786c69] mt-1">Flower Stamp Docs</p>
        </div>

        {/* 2. Training Card */}
        <div 
          onClick={() => setActiveModal('training')}
          className="bg-[#f2efe9] rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:shadow-md hover:-translate-y-1 transition-all duration-200 border border-transparent hover:border-[#e8dcd0]"
        >
          <div className="w-14 h-14 bg-[#dff3f9] rounded-full flex items-center justify-center mb-4 shadow-sm">
            <span className="material-symbols-outlined text-[#28748c]">school</span>
          </div>
          <h3 className="text-lg font-semibold text-[#3d3330]">Training</h3>
          <p className="text-sm text-[#786c69] mt-1">New Weave Skills</p>
        </div>

        {/* 3. GI Certification Card */}
        <div 
          onClick={() => setActiveModal('gi')}
          className="bg-[#f2efe9] rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:shadow-md hover:-translate-y-1 transition-all duration-200 border border-transparent hover:border-[#e8dcd0]"
        >
          <div className="w-14 h-14 bg-[#e2f5e8] rounded-full flex items-center justify-center mb-4 shadow-sm">
            <span className="material-symbols-outlined text-[#2f824b]">workspace_premium</span>
          </div>
          <h3 className="text-lg font-semibold text-[#3d3330]">GI Certification</h3>
          <p className="text-sm text-[#786c69] mt-1">Certified Artisan</p>
        </div>

      </div>

      {/* --- DYNAMIC MODAL --- */}
      {activeModal && modalContent && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-8 md:p-12"
          onClick={() => setActiveModal(null)}
        >
          <div 
            className="bg-[#FCFAFC] rounded-3xl w-full max-w-2xl max-h-[75vh] flex flex-col shadow-2xl animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()} 
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 md:px-8 md:py-6 border-b border-gray-200 shrink-0">
              <div>
                <h2 className="text-2xl font-bold text-[#332F2A]">{modalContent.title}</h2>
                <p className="text-sm text-[#786c69] mt-1">{modalContent.subtitle}</p>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors text-gray-600 shrink-0 ml-4"
              >
                <span className="material-symbols-outlined block">close</span>
              </button>
            </div>

            {/* Modal Content / List */}
            <div className="px-6 py-8 md:px-8 overflow-y-auto space-y-4">
              {modalContent.data.map((item) => (
                <div 
                  key={item.value} 
                  className="bg-white border border-[#e8dcd0] rounded-xl p-5 hover:shadow-sm transition-shadow"
                >
                  <div className="flex justify-between items-start gap-4 flex-col sm:flex-row">
                    <div>
                      <h3 className="text-lg font-bold text-[#b24d42]">{item.label}</h3>
                      <p className="text-[#5e514d] text-sm mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    
                    {/* Official Link Button */}
                    {item.infoLink && (
                      <a 
                        href={item.infoLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="shrink-0 flex items-center gap-1 bg-[#f3ebe4] text-[#9b3a32] px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-[#ebdfd6] transition-colors mt-2 sm:mt-0"
                      >
                        Official Site
                        <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}