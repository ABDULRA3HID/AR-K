import { ArrowRight, Leaf, Brain, Factory, Smartphone } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Smart Irrigation System',
    category: 'Agritech',
    description: 'AI-powered irrigation system that reduced water usage by 40% while increasing crop yield by 25%.',
    impact: '1,200+ users deployed',
    icon: Leaf,
    gradient: 'gradient-green-teal',
  },
  {
    id: 2,
    title: 'AI Analytics Platform',
    category: 'AI & Machine Learning',
    description: 'Custom machine learning platform for predictive analysis and automated decision-making across operations.',
    impact: '15+ enterprise clients',
    icon: Brain,
    gradient: 'gradient-teal-gold',
  },
  {
    id: 3,
    title: 'Manufacturing Automation',
    category: 'Robotics',
    description: 'Robotic system that reduced production time by 60% and operational costs by 35%.',
    impact: '20+ industrial deployments',
    icon: Factory,
    gradient: 'gradient-primary',
  },
  {
    id: 4,
    title: 'Mobile Learning Platform',
    category: 'Software Development',
    description: 'Custom e-learning mobile application serving thousands of students with offline-first capabilities.',
    impact: '50,000+ active users',
    icon: Smartphone,
    gradient: 'gradient-green-teal',
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block px-4 py-2 bg-[#0D7A87]/10 border border-[#0D7A87]/20 rounded-full mb-4">
            <span className="text-sm font-semibold text-[#0D7A87]">OUR IMPACT</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Real-world technology solutions transforming industries across Africa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className={`h-2 ${project.gradient}`} />
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 ${project.gradient} rounded-xl flex items-center justify-center`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#0D7A87] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="text-sm">
                      <div className="text-[#D4A947] font-semibold">{project.impact}</div>
                    </div>
                    <button className="flex items-center gap-2 text-[#0D7A87] font-semibold text-sm group-hover:gap-3 transition-all">
                      View Case Study
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <a
            href="#all-projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all font-semibold group"
          >
            View All Projects
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
