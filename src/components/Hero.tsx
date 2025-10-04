import { ArrowRight, Code, Cpu, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50 pt-16 md:pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 gradient-primary opacity-10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-96 h-96 gradient-teal-gold opacity-10 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-8 md:mb-12 animate-slide-up">
            <img
              src="/WhatsApp Image 2025-10-03 at 22.48.35_13d3d4ec.jpg"
              alt="AR-K Logo"
              className="h-24 w-24 md:h-32 md:w-32 mx-auto mb-6"
            />
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 md:mb-8 animate-slide-up">
            Technology Solutions for{' '}
            <span className="text-gradient">Africa's Future</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed animate-slide-up">
            AR-K delivers cutting-edge robotics, AI, automation, and custom technology solutions across multiple industries
            — while empowering Africa's next generation of innovators through training and mentorship.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 md:mb-16 animate-slide-up">
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 bg-[#4CAF50] text-white rounded-lg hover:bg-[#2E7D32] transition-all font-semibold text-lg shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
            >
              Explore Projects
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#training"
              className="w-full sm:w-auto px-8 py-4 bg-white text-[#0D7A87] border-2 border-[#0D7A87] rounded-lg hover:bg-[#0D7A87] hover:text-white transition-all font-semibold text-lg shadow-lg hover:shadow-xl"
            >
              Join a Training
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto animate-slide-up">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 gradient-green-teal rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Code className="h-6 w-6 text-white" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">100+</div>
              <div className="text-gray-600 font-medium">Clients Served</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 gradient-teal-gold rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Cpu className="h-6 w-6 text-white" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">50+</div>
              <div className="text-gray-600 font-medium">Projects Delivered</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-[#D4A947] rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">2,000+</div>
              <div className="text-gray-600 font-medium">Youth Trained</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
