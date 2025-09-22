import logoPath from "@assets/LSP Logo 1 (Aug-25)_1755621254564.png";

import ChatGPT_Image_Sep_11__2025__11_07_47_AM from "@assets/ChatGPT Image Sep 11, 2025, 11_07_47 AM.png";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <img 
            src={ChatGPT_Image_Sep_11__2025__11_07_47_AM} 
            alt="Longview Street Partners Logo" 
            className="h-12 w-auto mb-6 opacity-80" 
          />
          <p className="text-sm mb-2">
            © 2025 Longview Street Partners. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 italic">
            A clear path from acquisition to acceleration
          </p>
        </div>
      </div>
    </footer>
  );
}