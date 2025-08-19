import { Users, Target, TrendingUp, Award } from "lucide-react";

export default function SearchFundOverview() {
  return (
    <section id="search-fund" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy-blue mb-4">Search Fund Overview</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Understanding the search fund model and how it creates value for all stakeholders.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="bg-gradient-to-br from-carolina-blue to-navy-blue rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-6">Search Fund Model Benefits</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-5 h-5 bg-white rounded-full mr-3 flex items-center justify-center">
                  <div className="w-2 h-2 bg-carolina-blue rounded-full"></div>
                </div>
                <span>Dedicated full-time operator</span>
              </div>
              <div className="flex items-center">
                <div className="w-5 h-5 bg-white rounded-full mr-3 flex items-center justify-center">
                  <div className="w-2 h-2 bg-carolina-blue rounded-full"></div>
                </div>
                <span>Long-term ownership approach (5-10+ years)</span>
              </div>
              <div className="flex items-center">
                <div className="w-5 h-5 bg-white rounded-full mr-3 flex items-center justify-center">
                  <div className="w-2 h-2 bg-carolina-blue rounded-full"></div>
                </div>
                <span>Aligned investor interests</span>
              </div>
              <div className="flex items-center">
                <div className="w-5 h-5 bg-white rounded-full mr-3 flex items-center justify-center">
                  <div className="w-2 h-2 bg-carolina-blue rounded-full"></div>
                </div>
                <span>Proven track record of value creation</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-navy-blue mb-6">What is a Search Fund?</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              A search fund is an investment vehicle where an entrepreneur raises capital 
              from investors to search for, acquire, and operate a single business. 
              This model provides a unique opportunity to partner with a dedicated operator 
              focused on long-term value creation.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Unlike traditional private equity, search funds involve a committed entrepreneur 
              who becomes the full-time CEO of the acquired company. This alignment creates 
              exceptional incentives for sustainable growth and long-term value creation.
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 lg:p-12 mb-16">
          <h3 className="text-3xl font-bold text-navy-blue mb-12 text-center">The Search Fund Process</h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-carolina-blue rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">1</div>
              <h4 className="font-bold text-navy-blue mb-2">Search</h4>
              <p className="text-gray-600 text-sm">
                Systematic identification and evaluation of acquisition targets over 18-24 months
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-carolina-blue rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">2</div>
              <h4 className="font-bold text-navy-blue mb-2">Acquire</h4>
              <p className="text-gray-600 text-sm">
                Negotiate and close on the right opportunity with investor support and financing
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-carolina-blue rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">3</div>
              <h4 className="font-bold text-navy-blue mb-2">Operate</h4>
              <p className="text-gray-600 text-sm">
                Full-time leadership focused on growth and value creation over 5-10+ years
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-carolina-blue rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">4</div>
              <h4 className="font-bold text-navy-blue mb-2">Exit</h4>
              <p className="text-gray-600 text-sm">
                Strategic exit to maximize returns for all stakeholders after significant value creation
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-navy-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h4 className="font-bold text-navy-blue mb-2">Investor Benefits</h4>
            <p className="text-gray-600 text-sm">
              Access to dedicated operator, alignment of interests, and historically strong returns
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-navy-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h4 className="font-bold text-navy-blue mb-2">Seller Benefits</h4>
            <p className="text-gray-600 text-sm">
              Committed long-term owner who will preserve company culture and values
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-navy-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h4 className="font-bold text-navy-blue mb-2">Performance</h4>
            <p className="text-gray-600 text-sm">
              Search funds have delivered strong risk-adjusted returns historically
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-navy-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h4 className="font-bold text-navy-blue mb-2">Stanford Origins</h4>
            <p className="text-gray-600 text-sm">
              Model pioneered at Stanford Graduate School of Business with proven track record
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}