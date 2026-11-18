import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

export default function Hero() {
  const handleNavClick = (href: string) => {
    trackEvent("cta_clicked", { section: href.slice(1), location: "hero" });
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="pt-32 pb-20 bg-gradient-to-br from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl lg:text-7xl font-bold text-navy-blue leading-tight mb-6">
            Longview Street Partners
          </h1>
          <p className="text-2xl text-carolina-blue font-medium mb-8 italic">
            A clear path from acquisition to acceleration
          </p>
          <div className="mb-12">
            <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300 max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-navy-blue mb-6">Who we are</h2>
              <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                At Longview Street Partners, we're entrepreneurs who see your business not just as an asset, but as a legacy.
              </p>
              <p className="text-xl text-gray-700 mb-6 leading-relaxed">Longview Street Partners is led by Managing Partner, Joshua Carmenate, an entrepreneur with more than a decade of investing and operating experience (most recently as Head of Finance and Operations of a high growth SaaS co). Partnered with seasoned entrepreneurs who have successfully led and scaled software companies, Joshua Carmenate formed Longview Street Partners to find and enhance the operational excellence of small to medium-sized software businesses.</p>
              <p className="text-xl text-gray-700 mb-6 leading-relaxed">Longview Street Partners is committed to being a long-term steward of the unique business you created, preserving what makes your business special while driving sustainable growth for customers, employees, vendors, and shareholders.</p>
              <p className="text-2xl font-bold text-carolina-blue text-center">Your legacy is our mission</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              onClick={() => handleNavClick("#about")}
              className="bg-carolina-blue hover:bg-blue-600 text-white px-10 py-4 text-lg font-medium"
            >Learn About Joshua</Button>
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