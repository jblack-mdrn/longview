export default function MeetPartners() {
  const partners = [
    "Kurt Leedy, Co-founder of Miramar Equity Partners and 13 years at Ridgemont Equity Partners",
    "Michael Aubrey, Partner at Shore Capital, former CEO of Mission Veterinary Partners and former CEO of StatLab Medical Products",
    "Dustin Sellers, Co-founder of Next Coast Legacy and former CEO of ProService, and Anthony Walker, Co-founder of Next Coast Legacy and former hedge funds and Goldman Sachs investment professional",
    "Carlos Saez, Co-founder of The Operand Group",
    "Lacey Wismer, Founder and Managing Partner at Hunter Search Capital",
    "Brad Brown, Managing Director of Applied Equity and Senior Partner Emeritus of McKinsey & Company",
    "Will Thorndike, Founder of Housatonic Partners",
    "Garret Levey, Member of Board of Directors and former Co-CEO of Nuqleous",
    "Eric Giesecke, CEO at Planet DDS",
    "Several others successful investors and operators"
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy-blue mb-4">Meet The Partners</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Longview Street Partners is backed by investors and operators who bring decades of experience scaling companies. Joshua will be exclusively committed to your business and will receive hands-on guidance from his Partners.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
          <div className="space-y-6">
            {partners.map((partner, index) => (
              <div key={index} className="flex items-start">
                <div className="w-3 h-3 bg-carolina-blue rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <p className="text-gray-700 leading-relaxed">{partner}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}