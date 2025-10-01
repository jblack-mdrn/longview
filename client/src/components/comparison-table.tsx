export default function ComparisonTable() {
  return (
    <section id="why-longview" className="py-20 bg-gray-50 scroll-mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy-blue mb-4">Why Longview Street Partners?</h2>
          <p className="text-2xl font-bold text-carolina-blue">Your legacy is our mission</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[800px] grid grid-cols-4 gap-0">
            {/* Header Row */}
            <div className="bg-gray-100 p-6 font-bold text-navy-blue text-xl border-b border-gray-200 flex items-center justify-center text-center">
              
            </div>
            <div className="bg-gradient-to-br from-carolina-blue to-navy-blue p-6 font-bold text-white text-xl border-b border-gray-200 border-4 border-carolina-blue rounded-tl-lg md:rounded-none flex items-center justify-center text-center">
              Longview Street Partners
            </div>
            <div className="bg-gray-100 p-6 font-bold text-navy-blue text-xl border-b border-gray-200 flex items-center justify-center text-center">
              Private Equity
            </div>
            <div className="bg-gray-100 p-6 font-bold text-navy-blue text-xl border-b border-gray-200 flex items-center justify-center text-center">
              Venture Capital /<br />
              Growth Equity
            </div>

            {/* Goal Row */}
            <div className="bg-gray-50 p-6 font-semibold text-navy-blue border-b border-gray-200 text-center text-2xl flex items-center justify-center">
              Goal
            </div>
            <div className="bg-white p-6 text-gray-800 border-b border-gray-200 border-l-4 border-r-4 border-carolina-blue text-lg flex items-center justify-center text-center">
              Operate your company for the long-term
            </div>
            <div className="bg-white p-6 text-gray-800 border-b border-gray-200 text-lg flex items-center justify-center text-center">Focused on financial return</div>
            <div className="bg-white p-6 text-gray-800 border-b border-gray-200 text-lg flex items-center justify-center text-center">Focused on financial return</div>

            {/* Post-Acquisition Operating Structure Row */}
            <div className="bg-gray-50 p-6 font-semibold text-navy-blue border-b border-gray-200 flex items-center justify-center text-center text-[24px]">Post-Acquisition</div>
            <div className="bg-white p-6 text-gray-800 border-b border-gray-200 border-l-4 border-r-4 border-carolina-blue text-lg flex items-center justify-center text-center">
              Flexible, needs of the business are priority
            </div>
            <div className="bg-white p-6 text-gray-800 border-b border-gray-200 text-lg flex items-center justify-center text-center">
              You are required to remain post-acquisition
            </div>
            <div className="bg-white p-6 text-gray-800 border-b border-gray-200 text-lg flex items-center justify-center text-center">
              You are required to continue as CEO post-acquisition
            </div>

            {/* Time Horizon for Sale Row */}
            <div className="bg-gray-50 p-6 font-semibold text-navy-blue border-b border-gray-200 flex items-center justify-center text-center text-[24px]">Time Horizon</div>
            <div className="bg-white p-6 text-gray-800 border-b border-gray-200 border-l-4 border-r-4 border-carolina-blue text-lg flex items-center justify-center text-center">Flexible; 
            we aim to operate your business for the long-term</div>
            <div className="bg-white p-6 text-gray-800 border-b border-gray-200 text-lg flex items-center justify-center text-center">
              Goal to sell in 3-5 years
            </div>
            <div className="bg-white p-6 text-gray-800 border-b border-gray-200 text-lg flex items-center justify-center text-center">
              Focus only until next round<br />
              (1-3 years)
            </div>

            {/* Value Creation Row */}
            <div className="bg-gray-50 p-6 font-semibold text-navy-blue flex items-center justify-center text-center text-[24px]">
              Value Creation
            </div>
            <div className="bg-white p-6 text-gray-800 border-l-4 border-r-4 border-b-4 border-carolina-blue rounded-bl-lg md:rounded-none text-lg flex items-center justify-center text-center">
              Long-term sustainable growth through driving better outcomes for customers, employees, vendors, investors
            </div>
            <div className="bg-white p-6 text-gray-800 text-lg flex items-center justify-center text-center">
              Focus on short-term value creation: debt + cost-cutting
            </div>
            <div className="bg-white p-6 text-gray-800 text-lg flex items-center justify-center text-center">
              Growth targets (50-100%+) push good companies into an unsustainable cash burn path
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}