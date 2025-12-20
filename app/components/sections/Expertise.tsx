import Image from 'next/image';

export default function Expertise() {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a5e] mb-4">
            Integrated expertise, delivered at{' '}
            <span className="text-[#FF6B35]">every stage.</span>
          </h2>
          <p className="text-gray-600 mb-2">We don&apos;t just advise, we embed.</p>
          <p className="text-gray-600">
            With <span className="font-semibold">inSTACK, inSURGE, inSURE,</span> and <span className="font-semibold">inVOLVE</span> founders gain the muscle of execution alongside strategic leadership guidance.
          </p>
        </div>

        {/* Puzzle Image */}
        <div className="relative w-full max-w-4xl mx-auto">
          <Image
            src="/images/expertise.png"
            alt="Expertise - inSTACK, inSURGE, inCORE, inSURE, inVOLVE"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
