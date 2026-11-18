import { trackEvent } from "@/lib/analytics";

export default function MeetPartners() {
  const partners = [
    {
      name: "Kurt Leedy",
      description: "Co-founder of Miramar Equity Partners and 13 years at Ridgemont Equity Partners",
      website: "https://miramarequity.com/kurt-leedy.php"
    },
    {
      name: "Michael Aubrey",
      description: "Partner at Shore Capital, former CEO of Mission Veterinary Partners and former CEO of StatLab Medical Products",
      website: "https://www.shorecp.com/people/michael-aubrey-2"
    },
    {
      name: "Dustin Sellers",
      description: "Co-founder of Next Coast Legacy and former CEO of ProService",
      website: "https://www.nextcoastlegacy.com/people/dustin-sellers"
    },
    {
      name: "Anthony Walker", 
      description: "Co-founder of Next Coast Legacy and former hedge funds and Goldman Sachs investment professional",
      website: "https://www.nextcoastlegacy.com/people/anthony-walker"
    },
    {
      name: "Carlos Saez",
      description: "Co-founder of The Operand Group",
      website: "https://www.linkedin.com/in/carlos-saez-ab63765/details/experience/"
    },
    {
      name: "Lacey Wismer",
      description: "Founder and Managing Partner at Hunter Search Capital",
      website: "https://www.linkedin.com/in/laceywismer/"
    },
    {
      name: "Brad Brown",
      description: "Managing Director of Applied Equity and Senior Partner Emeritus of McKinsey & Company",
      website: "https://www.applied-equity.com/team"
    },
    {
      name: "Will Thorndike",
      description: "Founder of Housatonic Partners",
      website: "https://www.linkedin.com/in/will-thorndike-8939625/"
    },
    {
      name: "Garret Levey",
      description: "Member of Board of Directors and former Co-CEO of Nuqleous",
      website: "https://www.linkedin.com/in/garrett-levey/"
    },
    {
      name: "Eric Giesecke",
      description: "CEO at Planet DDS",
      website: "https://www.linkedin.com/in/eric-giesecke-5657513/"
    },
    {
      name: "Several other successful investors and operators",
      description: "",
      website: null
    }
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
                <p className="text-gray-700 leading-relaxed">
                  {partner.website ? (
                    <a 
                      href={partner.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("partner_website_clicked", { partner: index + 1, location: "partners" })}
                      className="text-carolina-blue hover:text-navy-blue font-semibold underline decoration-2 underline-offset-2 transition-colors duration-200"
                    >
                      {partner.name}
                    </a>
                  ) : (
                    <span className={partner.name === "Several other successful investors and operators" ? "text-gray-700" : "font-semibold text-navy-blue"}>
                      {partner.name}
                    </span>
                  )}
                  {partner.description && `, ${partner.description}`}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}