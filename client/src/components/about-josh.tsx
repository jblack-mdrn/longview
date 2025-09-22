import { User, TrendingUp, Beaker } from "lucide-react";
import joshImage from "@assets/Josh Image_1755622763720.jpg";
import scubaDivingImage from "@assets/scuba diving pic_1758547997935.jpg";
import iguazuImage from "@assets/JC Iguazu_1758547997936.jpg";
import familyImage from "@assets/family pic_1758547997936.jpg";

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
              Raised in Miami, FL and North Carolina<br/>
              Received a BSBA from UNC Chapel Hill and an MBA from Wharton at UPenn
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-carolina-blue rounded-lg flex items-center justify-center mb-6">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-navy-blue mb-4">Investment Expertise</h3>
            <p className="text-gray-600 leading-relaxed">
              8+ years in private equity and growth equity (3+ years in software)<br/>
              Successfully closed 10+ acquisitions and financings
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-carolina-blue rounded-lg flex items-center justify-center mb-6">
              <Beaker className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-navy-blue mb-4">Operating Leadership</h3>
            <p className="text-gray-600 leading-relaxed">
              Head of FP&A / Strategic Finance at horizontal SaaS co, helped scale from $45MM to $70MM ARR<br/>
              Head of Finance & Ops at an early stage vertical SaaS co, helped grow the business grow 160%+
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

        <div className="mt-16">
          <h3 className="text-3xl font-bold text-navy-blue mb-8 text-center">More on Joshua:</h3>
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
            <p className="text-gray-700 mb-6 leading-relaxed">
              Joshua Carmenate is the Managing Partner, and dedicated entrepreneur behind Longview Street Partners. Born and raised in Miami, FL to Cuban-American parents who immigrated in the 1960s with few belongings or financial resources. Joshua thus learned the value of hard-work and perseverance from a young age, as his parents worked tirelessly to provide a life of opportunity for Joshua and his two sisters, despite lacking advanced education. A "third culture kid", Joshua possesses a deep appreciation for diverse perspectives and the value of hard work.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              First in his family to attend university, Joshua graduated from UNC Chapel Hill with a BS in Business Administration where he received Beta Gamma Sigma Honors. He also completed his MBA at Wharton at UPenn.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Joshua's professional experience includes 8+ years of working in private equity and growth equity, investing in a range of business models (industrial, services, healthcare) before he specialized in software. He has successfully closed 10+ acquisitions and financings in his career. This experience built a foundation of financial valuation, strategic planning, and performance optimization, and enables Joshua to fulfill the promise of successfully completing an acquisition through a successful partnership.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              After investing in software for several years, Joshua decided he wanted to build businesses as an operator. His first operating role was as Head of FP&A / Strategic Finance for a horizontal software company in the Public Relations space, which he helped scale from $45MM to $70MM+ ARR. In that role, he led the company's budgeting, go-to-market finance, and strategic financial planning. He then undertook the challenge of leading finance and operations for an early-stage, high growth vertical SaaS company.
            </p>
            <p className="text-gray-700 mb-8 leading-relaxed">
              Nowadays, outside the office you can find Joshua scuba diving, trekking, wine tasting, playing basketball (he played at AAU Division 1 level in high school), or planning his next international trip with friends (still ~150 countries and cultures left to explore!).
            </p>
            
            {/* Personal Photos Section */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <img 
                  src={scubaDivingImage} 
                  alt="Joshua scuba diving" 
                  className="w-full h-64 object-cover rounded-lg shadow-md mb-3"
                />
                <p className="text-sm text-gray-600 italic">Scuba diving adventure</p>
              </div>
              <div className="text-center">
                <img 
                  src={iguazuImage} 
                  alt="Joshua at Iguazu Falls" 
                  className="w-full h-64 object-cover rounded-lg shadow-md mb-3"
                />
                <p className="text-sm text-gray-600 italic">Exploring Iguazu Falls</p>
              </div>
              <div className="text-center">
                <img 
                  src={familyImage} 
                  alt="Joshua with family" 
                  className="w-full h-64 object-cover rounded-lg shadow-md mb-3"
                />
                <p className="text-sm text-gray-600 italic">Family time at the cliffs</p>
              </div>
            </div>
            
            <p className="text-gray-700 mt-8 leading-relaxed">
              With his diverse experience spanning investment analysis/transaction execution and operating leadership, Joshua brings a unique and well-rounded perspective to acquiring and operating a software business. Joshua is thrilled for the opportunity to learn more about you and your unique software business to potentially affect a successful partnership as its new steward.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}