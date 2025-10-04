import { GraduationCap, Users, Award, TrendingUp } from 'lucide-react';

const programs = [
  {
    title: 'Robotics Fundamentals',
    duration: '8 weeks',
    level: 'Beginner',
    description: 'Learn the basics of robotics, sensors, and automation for agricultural applications.',
    spots: '25 seats available',
  },
  {
    title: 'AI & Machine Learning for Agriculture',
    duration: '12 weeks',
    level: 'Intermediate',
    description: 'Build predictive models and computer vision systems for crop management and analysis.',
    spots: '20 seats available',
  },
  {
    title: 'IoT Systems Design',
    duration: '6 weeks',
    level: 'Beginner',
    description: 'Design and deploy sensor networks for smart farming solutions.',
    spots: '30 seats available',
  },
];

const benefits = [
  {
    icon: GraduationCap,
    title: 'Industry Certification',
    description: 'Earn recognized certificates upon completion',
  },
  {
    icon: Users,
    title: 'Mentorship',
    description: 'Learn from experienced industry professionals',
  },
  {
    icon: Award,
    title: 'Scholarships',
    description: 'Financial aid available for qualified students',
  },
  {
    icon: TrendingUp,
    title: 'Career Support',
    description: 'Job placement assistance and internship opportunities',
  },
];

export default function Training() {
  return (
    <section id="training" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block px-4 py-2 bg-[#D4A947]/10 border border-[#D4A947]/20 rounded-full mb-4">
            <span className="text-sm font-semibold text-[#D4A947]">YOUTH EMPOWERMENT</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Training Programs
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering Africa's next generation of robotics and AI innovators
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border-2 border-gray-200 p-6 md:p-8 hover:border-[#4CAF50] hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-[#4CAF50]/10 text-[#2E7D32] text-sm font-semibold rounded-full">
                  {program.level}
                </span>
                <span className="text-sm text-gray-600 font-medium">{program.duration}</span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{program.title}</h3>

              <p className="text-gray-600 mb-6 leading-relaxed">{program.description}</p>

              <div className="mb-6 pb-6 border-b border-gray-200">
                <div className="text-sm text-[#D4A947] font-semibold">{program.spots}</div>
              </div>

              <button className="w-full py-3 bg-[#4CAF50] text-white rounded-lg hover:bg-[#2E7D32] transition-all font-semibold">
                Apply Now
              </button>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 md:p-12 border border-gray-200">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 md:mb-12 text-center">
            Program Benefits
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 gradient-teal-gold rounded-xl flex items-center justify-center mb-4 mx-auto">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{benefit.title}</h4>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Questions about our training programs?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[#0D7A87] font-semibold hover:text-[#005662] transition-colors"
          >
            Contact our training team
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
