import { Button } from "@/components/ui/button";

export default function Hero() {
  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h1 className="text-5xl lg:text-6xl font-bold text-navy-blue leading-tight mb-6">
              Longview Street Partners
            </h1>
            <p className="text-xl text-carolina-blue font-medium mb-6 italic">
              A clear path from acquisition to acceleration
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Partnering with exceptional B2B SaaS businesses through a disciplined search fund approach. 
              Led by <span className="font-semibold text-navy-blue">Joshua Carmenate</span>, combining 
              deep investment expertise with hands-on operating experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => handleNavClick("#about")}
                className="bg-carolina-blue hover:bg-blue-600 text-white px-8 py-3 text-base font-medium"
              >
                Learn About Josh
              </Button>
              <Button
                variant="outline"
                onClick={() => handleNavClick("#contact")}
                className="border-2 border-navy-blue text-navy-blue hover:bg-navy-blue hover:text-white px-8 py-3 text-base font-medium"
              >
                Get in Touch
              </Button>
            </div>
          </div>
          <div className="lg:w-1/2 lg:pl-12">
            <img 
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600" 
              alt="Mountain landscape representing strategic long-term vision" 
              className="rounded-2xl shadow-2xl w-full h-auto" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
