import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import LSPLogo from "@assets/LSP_BlueGray_1764718551571.png";
import { trackEvent } from "@/lib/analytics";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "#hero", label: "Home" },
    { href: "#why-longview", label: "Why LSP" },
    { href: "#approach", label: "Criteria" },
    { href: "#about", label: "Meet the Entrepreneur" },
    { href: "#process", label: "Our Process" },
    { href: "#contact", label: "Contact", isButton: true },
  ];

  const handleNavClick = (href: string, location: "desktop" | "mobile") => {
    trackEvent("navigation_clicked", { section: href.slice(1), location });
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-28">
            <div className="flex items-center">
              <img 
                src={LSPLogo} 
                alt="Longview Street Partners Logo" 
                className="h-32 w-auto bg-transparent" 
              />
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href, "desktop")}
                    className={link.isButton 
                      ? "bg-carolina-blue hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium text-lg transition-colors duration-200"
                      : "text-navy-blue hover:text-carolina-blue transition-colors duration-200 font-medium text-lg"
                    }
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-navy-blue hover:text-carolina-blue"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href, "mobile")}
                  className={link.isButton
                    ? "block w-full text-center bg-carolina-blue hover:bg-blue-600 text-white px-4 py-3 rounded-lg font-medium mx-3 mb-2"
                    : "block w-full text-left px-3 py-2 text-navy-blue hover:text-carolina-blue font-medium"
                  }
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}