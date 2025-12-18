const stats = [
  { value: '7+', label: 'Companies' },
  { value: '3L+', label: 'Partners' },
  { value: '1.26Cr+', label: 'Customers' },
];

export default function Journey() {
  return (
    <section className="relative py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-r from-[#E04A00] to-[#FF915C]">
      {/* India Landmarks Background */}
      <div
        className="absolute bottom-0 left-0 right-0 w-full"
        style={{
          backgroundImage: 'url(/images/india-landmarks.png)',
          backgroundRepeat: 'repeat-x',
          backgroundPosition: 'bottom center',
          backgroundSize: '100% 100%',
          height: '200px',
          // opacity: 0.8,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="relative inline-block mb-4">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex">
              <img
                src="/images/brush-stroke.png"
                alt=""
                className="h-auto -ml-[40%]"
              />
              <img
                src="/images/brush-stroke.png"
                alt=""
                className="h-auto -ml-[20%]"
              />
            </div>
            <h2 className="relative text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#E04A00] to-[#FF915C] bg-clip-text text-transparent px-16 py-4">
              Our Journey, Measured
            </h2>
          </div>
          <p className="text-white">
            Metrics that speak of countless stories of growth{' '}
            <span className="font-semibold">across Bharat!</span>
          </p>
        </div>

        {/* Stats Grid */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/30 backdrop-blur-sm rounded-2xl px-10 py-6 md:px-14 md:py-8 flex flex-col items-center justify-center border border-white/40"
            >
              <span className="text-3xl md:text-4xl font-bold text-[#E04A00]">
                {stat.value}
              </span>
              <span className="text-sm md:text-base text-white">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
