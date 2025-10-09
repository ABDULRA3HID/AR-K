import { useState } from 'react';
import { Menu, X, Settings } from 'lucide-react';
import OwnerSettingsModal from './OwnerSettingsModal';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-2">
            <img
              src="/WhatsApp Image 2025-10-03 at 22.48.35_13d3d4ec.jpg"
              alt="AR-K Logo"
              className="h-10 w-10 md:h-12 md:w-12"
            />
            <span className="text-xl md:text-2xl font-bold text-black">AR-K</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-700 hover:text-[#0D7A87] transition-colors font-medium">
              About
            </a>
            <a href="#projects" className="text-gray-700 hover:text-[#0D7A87] transition-colors font-medium">
              Projects
            </a>
            <a href="#solutions" className="text-gray-700 hover:text-[#0D7A87] transition-colors font-medium">
              Solutions
            </a>
            <a href="#training" className="text-gray-700 hover:text-[#0D7A87] transition-colors font-medium">
              Training
            </a>
            <a href="#contact" className="text-gray-700 hover:text-[#0D7A87] transition-colors font-medium">
              Contact
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="#demo"
              className="px-4 py-2 text-[#0D7A87] border-2 border-[#0D7A87] rounded-lg hover:bg-[#0D7A87] hover:text-white transition-all font-medium"
            >
              Request Demo
            </a>
            <a
              href="#training"
              className="px-4 py-2 bg-[#4CAF50] text-white rounded-lg hover:bg-[#2E7D32] transition-all font-medium"
            >
              Join Training
            </a>
            <button
              onClick={() => setSettingsOpen(true)}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              aria-label="Open owner settings"
            >
              <Settings className="h-5 w-5 text-gray-700" />
            </button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 animate-slide-up">
            <div className="flex flex-col gap-4">
              <a
                href="#about"
                className="px-4 py-2 text-gray-700 hover:text-[#0D7A87] hover:bg-gray-50 rounded transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </a>
              <a
                href="#projects"
                className="px-4 py-2 text-gray-700 hover:text-[#0D7A87] hover:bg-gray-50 rounded transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Projects
              </a>
              <a
                href="#solutions"
                className="px-4 py-2 text-gray-700 hover:text-[#0D7A87] hover:bg-gray-50 rounded transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Solutions
              </a>
              <a
                href="#training"
                className="px-4 py-2 text-gray-700 hover:text-[#0D7A87] hover:bg-gray-50 rounded transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Training
              </a>
              <a
                href="#contact"
                className="px-4 py-2 text-gray-700 hover:text-[#0D7A87] hover:bg-gray-50 rounded transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </a>
              <div className="flex flex-col gap-2 px-4 pt-2 border-t border-gray-200">
                <a
                  href="#demo"
                  className="w-full px-4 py-2 text-center text-[#0D7A87] border-2 border-[#0D7A87] rounded-lg hover:bg-[#0D7A87] hover:text-white transition-all font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Request Demo
                </a>
                <a
                  href="#training"
                  className="w-full px-4 py-2 text-center bg-[#4CAF50] text-white rounded-lg hover:bg-[#2E7D32] transition-all font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Join Training
                </a>
                <button
                  onClick={() => {
                    setSettingsOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full px-4 py-2 text-center bg-white text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Owner Settings
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
      <OwnerSettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </header>
  );
}
