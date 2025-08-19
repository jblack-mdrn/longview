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
                  <h4 className="font-bold text-lg text-navy-blue mb-2">B2B SaaS Businesses</h4>
                  <p className="text-gray-600">
                    Recurring revenue models with proven product-market fit and growth potential.
                    Focus on businesses serving business customers with sticky, mission-critical software.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-carolina-blue rounded-full mt-3 mr-4"></div>
                <div>
                  <h4 className="font-bold text-lg text-navy-blue mb-2">$3M - $25M ARR</h4>
                  <p className="text-gray-600">
                    Established businesses ready for the next phase of growth and optimization.
                    Companies with demonstrated traction but significant opportunity ahead.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-carolina-blue rounded-full mt-3 mr-4"></div>
                <div>
                  <h4 className="font-bold text-lg text-navy-blue mb-2">Strong Unit Economics</h4>
                  <p className="text-gray-600">
                    Sustainable business models with clear paths to profitability and scale.
                    Healthy LTV/CAC ratios and efficient go-to-market strategies.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-carolina-blue rounded-full mt-3 mr-4"></div>
                <div>
                  <h4 className="font-bold text-lg text-navy-blue mb-2">Underperforming Potential</h4>
                  <p className="text-gray-600">
                    Companies that may be falling short of VC/Growth Equity expectations, 
                    creating compelling search fund acquisition opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-navy-blue mb-6">Key Metrics We Target</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Annual Recurring Revenue</span>
                <span className="font-semibold text-navy-blue">$3M - $25M</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Growth Rate</span>
                <span className="font-semibold text-navy-blue">20%+ YoY</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Gross Retention</span>
                <span className="font-semibold text-navy-blue">90%+</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600">LTV/CAC Ratio</span>
                <span className="font-semibold text-navy-blue">3x+</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className="w-16 h-16 bg-carolina-blue rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-navy-blue mb-4">Disciplined Sourcing</h3>
            <p className="text-gray-600">
              Systematic approach to identifying exceptional businesses with strong fundamentals 
              and growth potential. Leveraging network across PE, VC, and operating communities.
            </p>
          </div>

          <div className="text-center bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className="w-16 h-16 bg-carolina-blue rounded-full flex items-center justify-center mx-auto mb-6">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-navy-blue mb-4">Rigorous Diligence</h3>
            <p className="text-gray-600">
              Comprehensive analysis leveraging both investment and operating expertise 
              to assess opportunities. Deep dive into unit economics, market dynamics, and growth drivers.
            </p>
          </div>

          <div className="text-center bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className="w-16 h-16 bg-carolina-blue rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-navy-blue mb-4">Value Creation</h3>
            <p className="text-gray-600">
              Hands-on approach to accelerating growth through operational improvements, 
              GTM optimization, and strategic initiatives. Focus on sustainable, long-term value.
            </p>
          </div>
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 lg:p-12">
          <h3 className="text-3xl font-bold text-navy-blue mb-8 text-center">Investment Thesis Highlights</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-bold text-navy-blue mb-4">VC/Growth Equity GTM Optimization</h4>
              <p className="text-gray-600 leading-relaxed">
                Many B2B SaaS companies underperform VC expectations due to inefficient go-to-market strategies. 
                Joshua's operating experience in revenue strategy and ops positions him to identify and fix these issues, 
                creating compelling acquisition opportunities at attractive valuations.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold text-navy-blue mb-4">Operational Value Creation</h4>
              <p className="text-gray-600 leading-relaxed">
                With hands-on experience scaling B2B SaaS companies from the ground up, Joshua brings practical 
                knowledge of financial planning, revenue operations, and organizational design that drives 
                sustainable growth and enterprise value creation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}