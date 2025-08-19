import { Target, TrendingUp, Users, Award } from "lucide-react";

export default function InvestmentApproach() {
  const investmentCriteria = [
    {
      icon: <Target className="w-8 h-8 text-carolina-blue" />,
      title: "Target Profile",
      description: "B2B SaaS businesses with $2-10M revenue, proven product-market fit, and strong recurring revenue models"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-carolina-blue" />,
      title: "Growth Focus",
      description: "Companies with sustainable growth potential, strong unit economics, and opportunities for operational improvements"
    },
    {
      icon: <Users className="w-8 h-8 text-carolina-blue" />,
      title: "Partnership Approach",
      description: "Collaborative partnership with existing management teams, focusing on strategic growth initiatives and operational excellence"
    },
    {
      icon: <Award className="w-8 h-8 text-carolina-blue" />,
      title: "Value Creation",
      description: "Leveraging operational expertise, strategic partnerships, and growth capital to accelerate business performance"
    }
  ];

  return (
    <section id="approach" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy-blue mb-4">Investment Approach</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our disciplined approach focuses on identifying and partnering with exceptional B2B SaaS businesses 
            to drive sustainable growth and value creation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {investmentCriteria.map((criterion, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {criterion.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-navy-blue mb-3">
                    {criterion.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {criterion.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-navy-blue mb-4">Strategic Focus Areas</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-carolina-blue rounded-full"></div>
                  <span>Customer acquisition and retention optimization</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-carolina-blue rounded-full"></div>
                  <span>Product development and market expansion</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-carolina-blue rounded-full"></div>
                  <span>Operational efficiency and process optimization</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-carolina-blue rounded-full"></div>
                  <span>Strategic partnerships and business development</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-carolina-blue rounded-full"></div>
                  <span>Technology infrastructure and scalability</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-carolina-blue to-navy-blue text-white p-6 rounded-lg">
              <h4 className="text-xl font-semibold mb-4">Investment Thesis</h4>
              <p className="text-blue-100 leading-relaxed">
                We believe the B2B SaaS market presents exceptional opportunities for value creation through 
                operational improvements, strategic growth initiatives, and disciplined capital allocation. 
                Our hands-on approach and deep sector expertise enable us to partner effectively with 
                management teams to accelerate growth and build enduring businesses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}