import Image from 'next/image';
import Link from 'next/link';

export default function VentureCards() {
  return (
    <section className="relative z-20 px-4 md:px-8 lg:px-16 py-8 lg:py-16 bg-[#07172C]">
      <div className="max-w-3xl mx-auto">
        {/* Desktop & Tablet - Use the designed image */}
        <div className="hidden md:block">
          <Image
            src="/images/venture-cards.png"
            alt="Our Ventures - Learn more about our portfolio brands in the BFSI sector in India"
            width={900}
            height={280}
            className="w-full h-auto"
            priority
          />
        </div>

        {/* Mobile Layout - Simplified cards */}
        <div className="grid md:hidden grid-cols-2 gap-3 relative">
          {/* Our Ventures Card - Full width */}
          <div className="col-span-2 rounded-2xl p-5 bg-[#F5EBE6] relative min-h-[160px]">
            <div className="max-w-[55%]">
              <h2 className="text-lg font-bold text-[#1a1a5e] leading-tight mb-2">
                Our<br /><span className="text-[#2563eb] italic">Ventures</span>
              </h2>
              <p className="text-gray-600 text-xs mb-3">
                Learn more about our portfolio brands in the <span className="font-semibold">BFSI sector</span> in India.
              </p>
              <Link
                href="#ventures"
                className="inline-flex items-center gap-2 bg-[#1a3a6e] text-white px-4 py-2 rounded-full text-xs font-medium"
              >
                Know More
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            {/* Person image on mobile */}
            <div className="absolute right-0 bottom-0 w-[120px] h-[150px]">
              <Image
                src="/images/person.png"
                alt="Team member"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* inCORE Card */}
          <div className="bg-[#E54D26] rounded-2xl p-3 flex items-center justify-center h-16">
            <h2 className="text-lg font-bold text-white">
              in<span className="inline-flex items-center">C<span className="inline-block w-1.5 h-1.5 rounded-full border-2 border-white mx-0.5"></span>RE</span>
            </h2>
          </div>

          {/* INDsights Card */}
          <div className="bg-[#2563eb] rounded-2xl p-3 flex items-center justify-center h-16">
            <h2 className="text-lg font-bold text-white">INDsights</h2>
          </div>

          {/* Become our Partner Card */}
          <div className="bg-[#DCEEF8] rounded-2xl p-3 flex flex-col justify-center">
            <Link href="#partner">
              <span className="text-[#1a1a5e] text-xs font-semibold block">Become our</span>
              <span className="text-[#2563eb] text-base font-bold flex items-center gap-1">
                Partner
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Get in Touch Card */}
          <div className="bg-[#FDF0E9] rounded-2xl p-3 flex flex-col justify-center">
            <Link href="#contact">
              <span className="text-[#1a1a5e] text-xs font-semibold block">Get in</span>
              <span className="text-[#E54D26] text-base font-bold flex items-center gap-1">
                Touch
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
