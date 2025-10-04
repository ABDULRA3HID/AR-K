import { Bot, LineChart, Settings, Code } from 'lucide-react';

const solutions = [
  {
    icon: Bot,
    title: 'Robotics Systems',
    description: 'Custom robotic solutions for agriculture, manufacturing, logistics, and research applications. Built for reliability and local conditions.',
    features: ['Autonomous navigation', 'Custom hardware design', 'Local maintenance support'],
  },
  {
    icon: LineChart,
    title: 'AI & Machine Learning',
    description: 'Intelligent systems for data analysis, predictive modeling, computer vision, and decision automation across industries.',
    features: ['Real-time analytics', 'Predictive models', 'Custom AI solutions'],
  },
  {
    icon: Settings,
    title: 'Automation Solutions',
    description: 'End-to-end automation systems from sensors to control systems, with seamless integration into existing operations.',
    features: ['IoT integration', 'Cloud connectivity', 'Process optimization'],
  },
  {
    icon: Code,
    title: 'Custom Software Development',
    description: 'Tailored software solutions, web and mobile applications, and system integrations to meet your unique business needs.',
    features: ['Full-stack development', 'API development', 'System integration'],
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block px-4 py-2 bg-[#4CAF50]/10 border border-[#4CAF50]/20 rounded-full mb-4">
            <span className="text-sm font-semibold text-[#2E7D32]">WHAT WE OFFER</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Solutions
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology solutions across robotics, AI, automation, and software development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="h-7 w-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#0D7A87] transition-colors">
                  {solution.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {solution.description}
                </p>

                <ul className="space-y-2">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#4CAF50]" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="mt-6 text-[#0D7A87] font-semibold text-sm hover:text-[#005662] transition-colors">
                  Learn More →
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-12 md:mt-16 text-center">
          <div className="bg-gradient-to-r from-[#4CAF50] to-[#0D7A87] rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Transform Your Operations with Technology?
            </h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              Schedule a consultation with our team to discuss custom technology solutions for your business needs.
            </p>
            <a
              href="#demo"
              className="inline-block px-8 py-4 bg-white text-[#0D7A87] rounded-lg hover:bg-gray-100 transition-all font-semibold text-lg shadow-lg"
            >
              Request a Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
