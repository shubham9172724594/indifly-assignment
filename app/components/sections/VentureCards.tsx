import Image from 'next/image';
import Link from 'next/link';

export default function VentureCards() {
  return (
    <section className="relative  z-20 px-4 md:px-8 lg:py-16 pb-16 bg-gradient-to-b from-[#07172C] to-[#07172C]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Our Ventures Card */}
          <div className="bg-white rounded-2xl p-6 shadow-lg bg-gradient-to-br from-[#FCEEE8] to-[#A17F71]">
            <h2 className="text-2xl font-bold text-[#1a1a5e] mb-2">
              Our<br /><span className="text-[#2563eb]">Ventures</span>
            </h2>
            <p className="text-gray-600 text-sm mb-4">
              Learn more about our portfolio brands in the <span className="font-semibold">BFSI sector</span> in India.
            </p>
            <Link
              href="#ventures"
              className="inline-flex items-center gap-2 bg-[#2563eb] text-white px-4 py-2 rounded-full text-sm hover:bg-[#1d4ed8] transition-colors"
            >
              Know More
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* inCORE Card */}
          <div className="bg-[#FF6B35] rounded-2xl p-6 flex items-center justify-center">
            <h2 className="text-3xl font-bold text-white">
              in<span className="font-normal">CORE</span>
            </h2>
          </div>

          {/* INDsights Card */}
          <div className="bg-[#2563eb] rounded-2xl p-6 flex items-center justify-center">
            <h2 className="text-3xl font-bold text-white">INDsights</h2>
          </div>

          {/* Person Image Card */}
          <div className="bg-gray-100 rounded-2xl overflow-hidden relative h-48 md:h-auto">
            <Image
              src="/images/person.jpg"
              alt="Team member"
              fill
              className="object-cover"
            />
          </div>

          {/* Become our Partner Card */}
          <div className="bg-white rounded-2xl p-6 border-2 border-[#FF6B35] flex items-center justify-center">
            <Link href="#partner" className="text-xl font-bold text-[#FF6B35] hover:underline">
              Become our<br />Partner
              <span className="inline-block ml-2">→</span>
            </Link>
          </div>

          {/* Get in Touch Card */}
          <div className="bg-white rounded-2xl p-6 border-2 border-[#2563eb] flex items-center justify-center">
            <Link href="#contact" className="text-xl font-bold text-[#2563eb] hover:underline">
              Get in<br />Touch
              <span className="inline-block ml-2">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
