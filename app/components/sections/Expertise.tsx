import Image from 'next/image';

const services = [
  {
    name: 'inSTACK',
    subtitle: 'Product & Technology',
    description: 'Build, scale, and secure your tech with agile product engineering, cloud, and cybersecurity support tailored for startups.',
    color: 'bg-[#22c55e]',
    position: 'left',
  },
  {
    name: 'inSURGE',
    subtitle: 'Marketing & Growth',
    description: 'From brand positioning to performance campaigns that propel visibility and demand to drive sustainable growth.',
    color: 'bg-[#2563eb]',
    position: 'right-top',
  },
  {
    name: 'inCORE',
    subtitle: '',
    description: '',
    color: 'bg-[#FF6B35]',
    position: 'center',
  },
  {
    name: 'inSURE',
    subtitle: 'People & Culture',
    description: 'HR that goes beyond hiring—helping you attract, nurture, and retain talent while shaping inclusive company culture.',
    color: 'bg-[#ec4899]',
    position: 'left-bottom',
  },
  {
    name: 'inVOLVE',
    subtitle: 'Legal & Compliance',
    description: 'Simplify the complex. Robust legal frameworks and compliance services to safeguard your venture at every stage.',
    color: 'bg-[#eab308]',
    position: 'right-bottom',
  },
];

export default function Expertise() {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a5e] mb-4">
            Integrated expertise, delivered at{' '}
            <span className="text-[#FF6B35]">every stage.</span>
          </h2>
          <p className="text-gray-600 mb-2">We don&apos;t just advise, we embed.</p>
          <p className="text-gray-600">
            With <span className="font-semibold">inSTACK, inSURGE, inSURE, and inVOLVE</span> founders gain the muscle of execution alongside strategic leadership guidance.
          </p>
        </div>

        {/* Puzzle Grid */}
        <div className="relative max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {/* inSTACK */}
            <div className="bg-[#22c55e] rounded-2xl p-6 text-white">
              <h3 className="text-2xl font-bold mb-1">inSTACK</h3>
              <p className="text-sm font-medium mb-3">Product & Technology</p>
              <p className="text-sm opacity-90">
                Build, scale, and secure your tech with agile product engineering, cloud, and cybersecurity support tailored for startups.
              </p>
            </div>

            {/* inSURGE */}
            <div className="bg-[#2563eb] rounded-2xl p-6 text-white md:col-start-3">
              <h3 className="text-2xl font-bold mb-1">inSURGE</h3>
              <p className="text-sm font-medium mb-3">Marketing & Growth</p>
              <p className="text-sm opacity-90">
                From brand positioning to performance campaigns that propel visibility and demand to drive sustainable growth.
              </p>
            </div>

            {/* inCORE - Center */}
            <div className="bg-[#FF6B35] rounded-2xl p-8 text-white flex items-center justify-center md:col-start-2 md:row-start-1 md:row-span-2">
              <div className="text-center">
                <h3 className="text-4xl font-bold">inCORE</h3>
                <div className="relative w-32 h-32 mx-auto mt-4">
                  <Image
                    src="/images/incore-person.png"
                    alt="InCORE representative"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>

            {/* inSURE */}
            <div className="bg-[#ec4899] rounded-2xl p-6 text-white">
              <h3 className="text-2xl font-bold mb-1">inSURE</h3>
              <p className="text-sm font-medium mb-3">People & Culture</p>
              <p className="text-sm opacity-90">
                HR that goes beyond hiring—helping you attract, nurture, and retain talent while shaping inclusive company culture.
              </p>
            </div>

            {/* inVOLVE */}
            <div className="bg-[#eab308] rounded-2xl p-6 text-white md:col-start-3">
              <h3 className="text-2xl font-bold mb-1">inVOLVE</h3>
              <p className="text-sm font-medium mb-3">Legal & Compliance</p>
              <p className="text-sm opacity-90">
                Simplify the complex. Robust legal frameworks and compliance services to safeguard your venture at every stage.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
