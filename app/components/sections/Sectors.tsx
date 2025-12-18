'use client';

import { useState } from 'react';
import Image from 'next/image';

const sectors = ['Payments', 'Financial Services', 'ONDC Logistics'];

const sectorContent = {
  Payments: {
    title: 'Wealth tech',
    subtitle: 'Seamless wealth creation and digital payments for all',
    description: 'Empowering individuals with secure, user-friendly financial tools. From UPI transactions to personalized wealth management, we make financial growth accessible to everyone.',
    features: [
      'User-friendly mutual fund investments',
      'Secure UPI-enabled transactions',
      'Advanced portfolio tracking tools',
      'Personalized financial guidance',
      'Partner program for mutual fund distribution',
    ],
  },
  'Financial Services': {
    title: 'Financial Services',
    subtitle: 'Comprehensive financial solutions for modern India',
    description: 'End-to-end financial services designed for the digital age.',
    features: [
      'Lending solutions',
      'Insurance products',
      'Investment advisory',
      'Corporate banking',
    ],
  },
  'ONDC Logistics': {
    title: 'ONDC Logistics',
    subtitle: 'Powering the open network for digital commerce',
    description: 'Building logistics infrastructure for the ONDC ecosystem.',
    features: [
      'Last-mile delivery',
      'Warehouse management',
      'Order fulfillment',
      'Real-time tracking',
    ],
  },
};

export default function Sectors() {
  const [activeTab, setActiveTab] = useState('Payments');
  const content = sectorContent[activeTab as keyof typeof sectorContent];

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
              onClick={() => setActiveTab(sector)}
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

        {/* Content */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-sm text-gray-500 mb-2 block">Wealth tech</span>
              <h3 className="text-2xl md:text-3xl font-bold text-[#1a1a5e] mb-4">
                {content.subtitle}
              </h3>
              <p className="text-gray-600 mb-6">{content.description}</p>
              <ul className="space-y-2 mb-8">
                {content.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-700">
                    <span className="text-[#FF6B35]">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex gap-4">
                <button className="bg-[#FF6B35] text-white px-6 py-2 rounded-full hover:bg-[#e55a2b] transition-colors">
                  Install the App
                </button>
                <button className="border border-gray-300 px-6 py-2 rounded-full hover:border-[#2563eb] transition-colors">
                  Explore More →
                </button>
              </div>
            </div>
            <div className="relative h-64 md:h-80">
              <Image
                src="/images/sectors-illustration.png"
                alt="Sector illustration"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
