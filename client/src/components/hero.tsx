import { Button } from "@/components/ui/button";

export default function Hero() {
  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="pt-24 pb-20 bg-gradient-to-br from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl lg:text-7xl font-bold text-navy-blue leading-tight mb-6">
            Longview Street Partners
          </h1>
          <p className="text-2xl text-carolina-blue font-medium mb-8 italic">
            A clear path from acquisition to acceleration
          </p>
          <p className="text-xl text-gray-700 mb-12 leading-relaxed max-w-3xl mx-auto">
            Partnering with exceptional B2B SaaS businesses through a disciplined search fund approach. 
            Led by <span className="font-semibold text-navy-blue">Joshua Carmenate</span>, combining 
            deep investment expertise with hands-on operating experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              onClick={() => handleNavClick("#about")}
              className="bg-carolina-blue hover:bg-blue-600 text-white px-10 py-4 text-lg font-medium"
            >
              Learn About Josh
            </Button>
            <Button
              variant="outline"
              onClick={() => handleNavClick("#contact")}
              className="border-2 border-navy-blue text-navy-blue hover:bg-navy-blue hover:text-white px-10 py-4 text-lg font-medium"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}