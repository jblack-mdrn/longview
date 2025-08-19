import lspLogo from "@assets/LSP Logo 1 (Aug-25)_1755621254564.png";

export default function Footer() {
  return (
    <footer className="bg-navy-blue text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-6">
          <img
            src={lspLogo}
            alt="Longview Street Partners"
            className="h-12 w-auto filter brightness-0 invert"
          />
          
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">Longview Street Partners</h3>
            <p className="text-blue-200 max-w-md">
              A search fund focused on acquiring and accelerating B2B SaaS businesses
            </p>
          </div>
          
          <div className="flex space-x-8 text-sm text-blue-200">
            <a 
              href="mailto:josh@longviewstreetpartners.com"
              className="hover:text-white transition-colors"
            >
              josh@longviewstreetpartners.com
            </a>
            <span>|</span>
            <span>Charlotte, NC</span>
          </div>
          
          <div className="border-t border-blue-800 w-full pt-6 text-center">
            <p className="text-blue-300 text-sm">
              © {new Date().getFullYear()} Longview Street Partners. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}