export default function OurProcess() {
  const processSteps = [
    {
      time: "30 min",
      title: "Intro Call",
      description: "Get to know each other and discuss your goals"
    },
    {
      time: "7 days",
      title: "Meet in Person",
      description: "Learn more about your business and future plans; submit initial offer"
    },
    {
      time: "14 days",
      title: "Letter of Intent",
      description: "Agree on price and key terms"
    },
    {
      time: "100 days",
      title: "Diligence and Transition Planning",
      description: "Deep dive together to set up a successful transition"
    },
    {
      time: "✓",
      title: "Deal Closed",
      description: "(120 days from initial intro call)"
    }
  ];

  return (
    <section id="process" className="py-20 bg-white scroll-mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy-blue mb-4">Our Process - Efficient and Smooth</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical connecting line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-carolina-blue h-full"></div>
            
            <div className="space-y-12">
              {processSteps.map((step, index) => (
                <div key={index} className="relative flex items-center">
                  {/* Timeline dot */}
                  <div className="flex-shrink-0 w-20 h-20 bg-carolina-blue rounded-full flex items-center justify-center text-white font-bold text-lg relative z-10 mx-auto">
                    {step.time}
                  </div>
                  
                  {/* Content */}
                  <div className={`w-full ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12 lg:text-left'} text-center lg:absolute ${index % 2 === 0 ? 'lg:right-1/2 lg:mr-10' : 'lg:left-1/2 lg:ml-10'} lg:w-1/2`}>
                    <h4 className="font-bold text-navy-blue mb-2 text-lg">{step.title}</h4>
                    {step.description && (
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}