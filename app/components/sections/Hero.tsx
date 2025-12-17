import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#1a1a5e]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/background-image1.png"
          alt="Team meeting"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a5e]/0 via-[#1a1a5e]/20 to-[#1a1a5e]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Building <span className="text-[#FF6B35]">Ventures,</span> Building{' '}
          <span className="text-[#FF6B35]">Nation.</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          A venture builder empowering mission-driven founders with resources, functional
          expertise and strategic partnerships to{' '}
          <span className="text-[#FF6B35]">dream, build, and grow.</span>
        </p>
      </div>
    </section>
  );
}
