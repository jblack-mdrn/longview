import { Search, BarChart3, Zap } from "lucide-react";

export default function InvestmentApproach() {
  return (
    <section id="approach" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy-blue mb-4">Investment Approach</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Focused on acquiring and accelerating exceptional B2B SaaS businesses 
            through disciplined analysis and hands-on value creation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-navy-blue mb-6">Our Focus</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-carolina-blue rounded-full mt-3 mr-4"></div>
                <div>
                  <h4 className="font-bold text-lg text-navy-blue mb-2">B2B SaaS with Recurring Revenue Model</h4>
                  <p className="text-gray-600">
                    Recurring revenue model (or immediate ability to transition to recurring revenue immediately). Focus on sticky, mission-critical software (ICP Gross Retention 90%+ / Net Retention 100%+)
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-carolina-blue rounded-full mt-3 mr-4"></div>
                <div>
                  <h4 className="font-bold text-lg text-navy-blue mb-2">Vertical Software</h4>
                  <p className="text-gray-600">
                    Software designed for use by a specific industry or business vertical (can be multiple industries)
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-carolina-blue rounded-full mt-3 mr-4"></div>
                <div>
                  <h4 className="font-bold text-lg text-navy-blue mb-2">Scale: $2.5MM+ ARR</h4>
                  <p className="text-gray-600">
                    Established businesses with clear signs of product-market fit. Companies with demonstrated traction but significant opportunity ahead
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-carolina-blue rounded-full mt-3 mr-4"></div>
                <div>
                  <h4 className="font-bold text-lg text-navy-blue mb-2">Growth Potential</h4>
                  <p className="text-gray-600">
                    A Strong brand within its industry, participating in a growing industry with clear tailwinds. ARR growth 10%+ at-acquisition with potential for substantial acceleration (30%+)
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-carolina-blue rounded-full mt-3 mr-4"></div>
                <div>
                  <h4 className="font-bold text-lg text-navy-blue mb-2">Strong Unit Economics</h4>
                  <p className="text-gray-600">
                    Companies with sustainable unit economics (60%+ gross margin at-acquisition, path to 80%+). Profitable, or an immediate path to profitability
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-navy-blue mb-6">Key Metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">ARR</span>
                <span className="font-semibold text-navy-blue">$2.5-7.0MM+</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">ARR growth</span>
                <span className="font-semibold text-navy-blue">10%+ at-acquisition, path to 30%+</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">ICP Gross Retention / Net Retention</span>
                <span className="font-semibold text-navy-blue">90%+ / 100%+</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600">Profitability</span>
                <span className="font-semibold text-navy-blue">Profitable, or clear path to profitability</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}