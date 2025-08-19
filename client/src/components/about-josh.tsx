import { User, TrendingUp, Beaker } from "lucide-react";
import joshImage from "@assets/Josh Image_1755622763720.jpg";

export default function AboutJosh() {
  const professionalExperience = [
    {
      period: "2023-Present",
      company: "Base64.ai",
      role: "VP, Head of Finance",
      description: "Led finance and operations for intelligent automation software company serving Insurance, Banking, and Supply Chain industries. Drove 160%+ ARR growth to ~$2MM ARR."
    },
    {
      period: "2021-2022",
      company: "Muck Rack",
      role: "Head of FP&A / Strategic Finance",
      description: "Led all FP&A functions at PR software leader (~$45MM ARR). Owned GTM Finance, revenue org planning, and financial modeling that helped grow to $70MM+ ARR."
    },
    {
      period: "2021-2022",
      company: "Arrowroot Capital",
      role: "Vice President",
      description: "Led minority investments in Series B-D+ B2B SaaS businesses ($3MM-30MM+ ARR). Managed Miami office operations and sourced growth equity opportunities."
    },
    {
      period: "2019-2021",
      company: "Wharton/Lauder",
      role: "MBA & MA International Studies",
      description: "Dual-degree program combining business education with global perspective and language proficiency from UPenn's top-ranked business school."
    },
    {
      period: "2018-2019",
      company: "WCAS",
      role: "Associate",
      description: "Large cap private equity focused on Healthcare and Technology investments at one of Wall Street's oldest PE firms. Learned fundamentals of SaaS investing."
    },
    {
      period: "2016-2018",
      company: "Audax Private Equity",
      role: "Associate",
      description: "Deal team associate driving transaction execution on 8 closed transactions at $15B+ middle market PE firm. Led commercial diligence and M&A negotiations."
    },
    {
      period: "2014-2016",
      company: "TIAA-Nuveen (Churchill)",
      role: "Analyst",
      description: "Private equity & junior debt analyst at U.S.'s largest private pension fund. Contributed to underwriting $350MM+ in transactions."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex flex-col items-center mb-8">
            <img 
              src={joshImage} 
              alt="Joshua Carmenate" 
              className="w-48 h-48 rounded-full object-cover object-center shadow-xl mb-6 border-4 border-carolina-blue"
            />
            <h2 className="text-4xl font-bold text-navy-blue mb-4">About Joshua Carmenate</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A unique combination of investment expertise and operating experience, 
            focused on accelerating B2B SaaS businesses.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-carolina-blue rounded-lg flex items-center justify-center mb-6">
              <User className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-navy-blue mb-4">Personal Foundation</h3>
            <p className="text-gray-600 leading-relaxed">
              Born and raised in Miami to Cuban-American parents who immigrated in the 1960s to escape an authoritarian regime. 
              First in his family to attend university, graduating from UNC with Beta Gamma Sigma Honors. 
              A true "third culture kid" with deep appreciation for diverse perspectives and the value of hard work.
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-carolina-blue rounded-lg flex items-center justify-center mb-6">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-navy-blue mb-4">Investment Expertise</h3>
            <p className="text-gray-600 leading-relaxed">
              Extensive private equity experience across TIAA-Nuveen ($350MM+ transactions), 
              Audax Private Equity (8 closed transactions including RelaDyne platform investment), 
              WCAS (Healthcare & Technology focus), and Arrowroot Capital (B2B SaaS growth equity). 
              Wharton MBA with Lauder Program dual-degree.
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-carolina-blue rounded-lg flex items-center justify-center mb-6">
              <Beaker className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-navy-blue mb-4">Operating Leadership</h3>
            <p className="text-gray-600 leading-relaxed">
              VP, Head of Finance at Base64.ai (intelligent automation software) and Head of FP&A at Muck Rack (PR software leader). 
              Led finance, operations, FP&A, and strategic initiatives. 
              Deep operational knowledge of B2B SaaS business models, scaling, and value creation from ground up.
            </p>
          </div>
        </div>

        <div className="bg-navy-blue rounded-2xl p-8 lg:p-12 text-white">
          <h3 className="text-3xl font-bold mb-8 text-center">Professional Journey</h3>
          <div className="space-y-8">
            {professionalExperience.map((role, index) => (
              <div key={index} className="flex flex-col lg:flex-row lg:items-center">
                <div className="lg:w-1/4 mb-4 lg:mb-0">
                  <div className="text-carolina-blue font-bold text-lg">{role.period}</div>
                  <div className="text-sm text-gray-300">{role.company}</div>
                </div>
                <div className="lg:w-3/4">
                  <h4 className="font-bold text-xl mb-2">{role.role}</h4>
                  <p className="text-gray-300">{role.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-carolina-blue to-navy-blue rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Global Experience</h3>
            <p className="text-lg leading-relaxed max-w-4xl mx-auto">
              Through UNC's prestigious GLOBE program (tricontinental exchange with Copenhagen Business School and Chinese University of Hong Kong), 
              Joshua has lived on four continents and visited over 50 countries. This global perspective, combined with his "third culture kid" 
              background, makes him particularly adept at building relationships across cultures and navigating ambiguous territory - 
              skills that serve him well in search and business building.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}