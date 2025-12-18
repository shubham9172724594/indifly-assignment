const stats = [
  { value: '7+', label: 'Companies' },
  { value: '3L+', label: 'Partners' },
  { value: '1.26Cr+', label: 'Customers' },
];

export default function Journey() {
  return (
    <section className="relative py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-r from-[#FF6B35] to-[#ff8c5a]">
      {/* City Silhouette Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/images/city-silhouette.png)',
          backgroundRepeat: 'repeat-x',
          backgroundPosition: 'bottom',
          backgroundSize: 'auto 60%',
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
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-[#1a1a5e] rounded-full w-32 h-32 md:w-40 md:h-40 flex flex-col items-center justify-center text-white"
            >
              <span className="text-3xl md:text-4xl font-bold text-[#22c55e]">
                {stat.value}
              </span>
              <span className="text-sm md:text-base">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
