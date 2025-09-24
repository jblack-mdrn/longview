import { User, TrendingUp, Beaker } from "lucide-react";
import joshImage from "@assets/Josh Image_1755622763720.jpg";
import scubaDivingImage from "@assets/scuba diving pic_1758547997935.jpg";
import iguazuImage from "@assets/JC Iguazu_1758547997936.jpg";
import familyImage from "@assets/family pic_1758547997936.jpg";

export default function AboutJosh() {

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
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">A unique combination of investment expertise and operating experience, focused on accelerating B2B SaaS businesses</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-carolina-blue rounded-lg flex items-center justify-center mb-6">
              <User className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-navy-blue mb-4">Personal Foundation</h3>
            <ul className="text-gray-600 leading-relaxed space-y-2">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-carolina-blue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Raised in Miami, FL and North Carolina
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-carolina-blue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Received a BSBA from UNC Chapel Hill and an MBA from Wharton at UPenn
              </li>
            </ul>
          </div>

          <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-carolina-blue rounded-lg flex items-center justify-center mb-6">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-navy-blue mb-4">Investment Expertise</h3>
            <ul className="text-gray-600 leading-relaxed space-y-2">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-carolina-blue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                8+ years in private equity and growth equity
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-carolina-blue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Successfully closed 10+ acquisitions and financings
              </li>
            </ul>
          </div>

          <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-carolina-blue rounded-lg flex items-center justify-center mb-6">
              <Beaker className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-navy-blue mb-4">Operating Leadership</h3>
            <ul className="text-gray-600 leading-relaxed space-y-2">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-carolina-blue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Head of FP&A / Strategic Finance at horizontal SaaS co, helped scale from $45MM to $70MM ARR
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-carolina-blue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Head of Finance & Ops at an early stage vertical SaaS co, helped grow the business grow 160%+
              </li>
            </ul>
          </div>
        </div>


        <div className="mt-16">
          <h3 className="text-3xl font-bold text-navy-blue mb-8 text-center">More on Joshua</h3>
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
                <p className="text-sm text-gray-600 italic">Scuba diving in St. Croix, USVI</p>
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
                <p className="text-sm text-gray-600 italic">Family time at the Cliffs of Moher, Ireland</p>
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