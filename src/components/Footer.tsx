import { Facebook, Twitter, Linkedin, Instagram, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/WhatsApp Image 2025-10-03 at 22.48.35_13d3d4ec.jpg"
                alt="AR-K Logo"
                className="h-10 w-10"
              />
              <span className="text-2xl font-bold">AR-K</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Technology solutions for Africa's future. Delivering robotics, AI, automation, and custom software development.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#4CAF50] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#0D7A87] transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#4CAF50] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#D4A947] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#0D7A87] transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Solutions</h3>
            <ul className="space-y-2">
              <li>
                <a href="#solutions" className="text-gray-400 hover:text-[#4CAF50] transition-colors">
                  Robotics Systems
                </a>
              </li>
              <li>
                <a href="#solutions" className="text-gray-400 hover:text-[#4CAF50] transition-colors">
                  AI & Machine Learning
                </a>
              </li>
              <li>
                <a href="#solutions" className="text-gray-400 hover:text-[#4CAF50] transition-colors">
                  Automation Solutions
                </a>
              </li>
              <li>
                <a href="#solutions" className="text-gray-400 hover:text-[#4CAF50] transition-colors">
                  Software Development
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-[#4CAF50] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-400 hover:text-[#4CAF50] transition-colors">
                  Our Projects
                </a>
              </li>
              <li>
                <a href="#training" className="text-gray-400 hover:text-[#4CAF50] transition-colors">
                  Training Programs
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-[#4CAF50] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4 text-sm">
              Stay updated with our latest projects and training programs.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#4CAF50] text-white rounded-lg hover:bg-[#2E7D32] transition-colors"
                aria-label="Subscribe"
              >
                <Mail className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 AR-K. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-[#4CAF50] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-[#4CAF50] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-[#4CAF50] transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
