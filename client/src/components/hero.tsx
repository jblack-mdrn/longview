import { ArrowDown } from "lucide-react";
import lspLogo from "@assets/LSP Logo 1 (Aug-25)_1755621254564.png";

export default function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-carolina-blue to-navy-blue flex items-center justify-center text-white relative">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-8">
          <img
            src={lspLogo}
            alt="Longview Street Partners"
            className="h-24 w-auto mx-auto mb-8 filter brightness-0 invert"
          />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Longview Street Partners
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
          A search fund focused on acquiring and accelerating B2B SaaS businesses with proven product-market fit
        </p>
        
        <div className="space-y-4 md:space-y-0 md:space-x-6 md:flex md:justify-center">
          <button
            onClick={scrollToAbout}
            className="bg-white text-navy-blue px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
          >
            <span>Learn About Our Approach</span>
            <ArrowDown size={20} />
          </button>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown size={24} className="text-white opacity-70" />
      </div>
    </section>
  );
}