export default function OurProcess() {
  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy-blue mb-4">Our Process - Efficient and Smooth</h2>
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-center">
          {/* 30 min */}
          <div className="text-center">
            <div className="w-20 h-20 bg-carolina-blue rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
              30 min
            </div>
            <h4 className="font-bold text-navy-blue mb-2 text-lg">Intro Call - Get to know each other and discuss your goals</h4>
          </div>

          {/* Arrow */}
          <div className="hidden md:flex justify-center">
            <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[20px] border-t-carolina-blue transform rotate-90"></div>
          </div>

          {/* 7 days */}
          <div className="text-center">
            <div className="w-20 h-20 bg-carolina-blue rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
              7 days
            </div>
            <h4 className="font-bold text-navy-blue mb-2 text-lg">Meet in Person and submit initial offer</h4>
            <p className="text-gray-600 text-sm">Learn more about your business and future plans</p>
          </div>

          {/* Arrow */}
          <div className="hidden md:flex justify-center">
            <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[20px] border-t-carolina-blue transform rotate-90"></div>
          </div>

          {/* 14 days */}
          <div className="text-center">
            <div className="w-20 h-20 bg-carolina-blue rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
              14 days
            </div>
            <h4 className="font-bold text-navy-blue mb-2 text-lg">Letter of Intent</h4>
            <p className="text-gray-600 text-sm">Agree on price and key terms</p>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-8 items-center">
          {/* 100 days */}
          <div className="text-center">
            <div className="w-20 h-20 bg-carolina-blue rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
              100 days
            </div>
            <h4 className="font-bold text-navy-blue mb-2 text-lg">Diligence and Transition Planning</h4>
            <p className="text-gray-600 text-sm">Deep dive together to set up a successful transition</p>
          </div>

          {/* Arrow */}
          <div className="hidden md:flex justify-center">
            <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[20px] border-t-carolina-blue transform rotate-90"></div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-carolina-blue to-navy-blue rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
            ✓
          </div>
          <h3 className="text-2xl font-bold text-navy-blue mb-2">Deal Closed</h3>
          <p className="text-gray-600">(120 days from initial intro call)</p>
        </div>
      </div>
    </section>
  );
}