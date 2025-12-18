'use client';

import { useState } from 'react';
import Image from 'next/image';

const sectors = ['Payments', 'Financial Services', 'ONDC Logistics'];

const sectorContent = {
  Payments: {
    subTabs: ['Indipe', 'Indiconnect', 'IndiNXT'],
    subTabImages: ['/images/indipe-person.png', '/images/indiconnect-person.png', '/images/indinxt-person.png'],
    category: 'Wealth tech',
    title: 'Seamless wealth creation and digital payments for all',
    description: 'Empowering individuals with secure, user-friendly financial tools. From UPI transactions to personalized wealth management, we make financial growth accessible to everyone',
    features: [
      'User-friendly mutual fund investments',
      'Secure UPI transactions',
      'Advanced portfolio tracking tools',
      'Personalized financial guidance',
      'Partner program for mutual fund distribution',
    ],
    primaryButton: 'Install the App',
    secondaryButton: 'Explore More',
    image: '/images/sectors-payments.png',
  },
  'Financial Services': {
    subTabs: ['Sec2Pay', 'Indikendra'],
    subTabImages: ['/images/sec2pay-person.png', '/images/indikendra-person.png'],
    category: 'Whitelabel Fintech Infrastructure',
    title: 'Sec2Pay empowers institutions to launch fintech services under their own brand',
    description: 'From prepaid cards to payments, lending, and more. A compliant, modular platform to scale financial inclusion.',
    features: [
      'White-label payment solutions',
      'Prepaid cards & wallets',
      'Micro-ATM & AePS',
      'Lending & credit enablement',
      'Enterprise-grade compliance & security',
    ],
    primaryButton: 'Partner with us',
    secondaryButton: 'Explore More',
    image: '/images/sectors-financial.png',
  },
  'ONDC Logistics': {
    subTabs: ['IndiSpeed'],
    subTabImages: ['/images/indispeed-person.png'],
    category: 'Smarter Logistics for Bharat',
    title: 'ONDC-powered courier and delivery orchestration platform.',
    description: 'IndiSpeed enables D2C brands, enterprises, and sellers to ship faster, smarter, and at scale.',
    features: [
      'API-first logistics integration',
      'Bulk dispatch via enterprise dashboard',
      'ONDC-ready multi-channel plugins',
      'Intercity & hyperlocal delivery',
      'Transparent pricing & SLA tracking',
    ],
    primaryButton: 'Partner with us',
    secondaryButton: 'Explore More',
    image: '/images/sectors-logistics.png',
  },
};

export default function Sectors() {
  const [activeTab, setActiveTab] = useState('Payments');
  const [activeSubTab, setActiveSubTab] = useState(0);
  const content = sectorContent[activeTab as keyof typeof sectorContent];

  const handleTabChange = (sector: string) => {
    setActiveTab(sector);
    setActiveSubTab(0);
  };

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Image
              src="/images/our-sectors-heading.png"
              alt="Our Sectors"
              width={400}
              height={100}
              className="h-auto"
            />
          </div>
          <p className="font-semibold">
            <span className="text-[#E04A00]">Integrated</span>
            <span className="text-[#1a1a5e]">, </span>
            <span className="text-[#0252D4]">Inclusive</span>
            <span className="text-[#1a1a5e]"> & </span>
            <span className="text-[#FF915C]">Innovative</span>
          </p>
          <p className="text-gray-600 mt-2">
            Equipping diverse brands in multiple sectors with essential resources, expertise, and unwavering support
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {sectors.map((sector) => (
            <button
              key={sector}
              onClick={() => handleTabChange(sector)}
              className={`px-8 py-2 rounded-[16px] font-medium transition-all ${
                activeTab === sector
                  ? 'bg-[#0252D4] text-white shadow-md'
                  : 'bg-[#E6EAEF] text-[#0252D4] hover:bg-[#d9dfe6]'
              }`}
            >
              {sector}
            </button>
          ))}
        </div>

        {/* Content Card */}
        <div className="bg-gradient-to-r from-[#FECCB2] to-[#FFFFFF] rounded-3xl p-6 md:p-10 relative overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="relative z-10">
              {/* Sub-tabs */}
              <div className="flex flex-wrap gap-2 mb-4">
                {content.subTabs.map((subTab, index) => (
                  <button
                    key={subTab}
                    onClick={() => setActiveSubTab(index)}
                    className={`px-4 py-1.5 rounded-[8px] text-sm font-medium border transition-all ${
                      activeSubTab === index
                        ? 'bg-[#1a1a5e] text-white border-[#1a1a5e]'
                        : ' text-[#1a1a5e] border-[#1a1a5e] hover:bg-[#1a1a5e]/10'
                    }`}
                  >
                    {subTab}
                  </button>
                ))}
              </div>

              {/* Category */}
              <p className="text-[#E04A00] font-semibold text-sm mb-2">{content.category}</p>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-bold text-[#1a1a5e] mb-3 leading-tight">
                {content.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4">{content.description}</p>

              {/* Features */}
              <ul className="space-y-1.5 mb-6">
                {content.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700 text-sm">
                    <span className="text-[#1a1a5e] mt-1">•</span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3">
                <button className="bg-[#E04A00] text-white px-6 py-2.5 rounded-full font-medium hover:bg-[#c94000] transition-colors">
                  {content.primaryButton}
                </button>
                <button className="border border-gray-300 bg-white text-[#1a1a5e] px-6 py-2.5 rounded-full font-medium hover:border-[#0252D4] transition-colors flex items-center gap-2">
                  {content.secondaryButton}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-64 md:h-80 flex items-center justify-center">
              <Image
                src={content.subTabImages?.[activeSubTab] || content.image}
                alt={content.category}
                fill
                className="object-contain object-center"
              />
            </div>
          </div>

          {/* Decorative circle */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-[#F5DED0]/50 -z-0"></div>
        </div>
      </div>
    </section>
  );
}
