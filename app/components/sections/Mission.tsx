export default function Mission() {
  return (
    <section className="relative py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-gradient-to-r from-[#01295C] to-[#004FB3] overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2">
        <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border border-gray-600/30"></div>
        <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-gray-500/30 absolute -top-2 left-1/2"></div>
      </div>
      <div className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2">
        <div className="w-20 h-20 md:w-32 md:h-32 rounded-full border border-gray-600/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-md mx-auto text-center md:text-left md:ml-[20%]">
        <p className="text-white text-lg md:text-xl leading-relaxed mb-2">
          We create platforms and ecosystems for{' '}
          <span className="text-[#FF6B35] italic">mission-driven founders</span>{' '}
          that cultivate brands bringing about digital inclusion and
          transformative growth in the emerging regions of
        </p>

        {/* Bharat with Indian flag gradient */}
        <h2
          className="text-4xl md:text-5xl font-bold my-4 bg-gradient-to-r from-[#FF671F] via-[#FFFFFF] to-[#046A38] bg-clip-text text-transparent inline-block"
        >
          Bharat.
        </h2>

        <p className="text-white text-lg md:text-xl leading-relaxed">
          We are a venture builder co-creating alongside founders in their journey{' '}
          <span className="font-semibold">from idea to industry</span> and{' '}
          <span className="font-semibold">beyond.</span>
        </p>
      </div>
    </section>
  );
}
