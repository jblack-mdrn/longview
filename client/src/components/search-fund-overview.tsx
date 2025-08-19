import { Search, Users, Target, TrendingUp } from "lucide-react";

export default function SearchFundOverview() {
  const searchFundSteps = [
    {
      icon: <Search className="w-8 h-8 text-carolina-blue" />,
      title: "Search Phase",
      description: "Systematic identification and evaluation of B2B SaaS acquisition opportunities with focus on strategic fit and growth potential"
    },
    {
      icon: <Target className="w-8 h-8 text-carolina-blue" />,
      title: "Acquisition",
      description: "Disciplined approach to due diligence, valuation, and deal structuring to ensure aligned incentives and mutual success"
    },
    {
      icon: <Users className="w-8 h-8 text-carolina-blue" />,
      title: "Partnership",
      description: "Collaborative leadership approach working closely with existing management teams to drive operational excellence"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-carolina-blue" />,
      title: "Growth",
      description: "Strategic value creation through operational improvements, market expansion, and sustainable growth initiatives"
    }
  ];

  return (
    <section id="search-fund" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy-blue mb-4">Search Fund Overview</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A search fund is an investment vehicle designed to identify, acquire, and operate a single business, 
            providing a unique opportunity to create significant value through hands-on leadership and strategic growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {searchFundSteps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="bg-gray-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold text-navy-blue mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-lg shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-navy-blue mb-6">Why Search Funds?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-carolina-blue rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-navy-blue">Entrepreneurial Ownership</h4>
                    <p className="text-gray-600 text-sm">Direct ownership and operational control of a proven business model</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-carolina-blue rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-navy-blue">Investor Alignment</h4>
                    <p className="text-gray-600 text-sm">Strong alignment between searcher and investor interests through shared equity participation</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-carolina-blue rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-navy-blue">Value Creation Focus</h4>
                    <p className="text-gray-600 text-sm">Hands-on approach to driving operational improvements and strategic growth</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-navy-blue mb-6">Our Advantage</h3>
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <p className="text-gray-600 leading-relaxed mb-4">
                  Longview Street Partners combines deep B2B SaaS expertise with proven operational experience 
                  to identify and accelerate exceptional businesses. Our focused approach and sector specialization 
                  enables us to add immediate value through:
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Strategic customer acquisition and retention programs</li>
                  <li>• Product development and market expansion initiatives</li>
                  <li>• Operational process optimization and automation</li>
                  <li>• Technology infrastructure and scalability improvements</li>
                  <li>• Strategic partnerships and business development</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}