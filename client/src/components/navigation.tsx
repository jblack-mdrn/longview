import { useState } from "react";
import { Menu, X } from "lucide-react";
import lspLogo from "@assets/LSP Logo 1 (Aug-25)_1755621254564.png";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <img
              src={lspLogo}
              alt="Longview Street Partners"
              className="h-10 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-navy-blue hover:text-carolina-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-navy-blue hover:text-carolina-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('approach')}
                className="text-navy-blue hover:text-carolina-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                Investment Approach
              </button>
              <button
                onClick={() => scrollToSection('search-fund')}
                className="text-navy-blue hover:text-carolina-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                Search Fund
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-navy-blue hover:text-carolina-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-navy-blue hover:text-carolina-blue p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <button
                onClick={() => scrollToSection('home')}
                className="text-navy-blue hover:text-carolina-blue block px-3 py-2 text-base font-medium w-full text-left"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-navy-blue hover:text-carolina-blue block px-3 py-2 text-base font-medium w-full text-left"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('approach')}
                className="text-navy-blue hover:text-carolina-blue block px-3 py-2 text-base font-medium w-full text-left"
              >
                Investment Approach
              </button>
              <button
                onClick={() => scrollToSection('search-fund')}
                className="text-navy-blue hover:text-carolina-blue block px-3 py-2 text-base font-medium w-full text-left"
              >
                Search Fund
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-navy-blue hover:text-carolina-blue block px-3 py-2 text-base font-medium w-full text-left"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}