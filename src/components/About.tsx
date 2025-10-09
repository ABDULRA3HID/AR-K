import { Target, Eye, Award } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';

export default function About() {
  const { profile } = useProfile();
  return (
    <section id="about" className="py-16 md:py-24 bg-gradient-to-br from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-block px-4 py-2 bg-[#0D7A87]/10 border border-[#0D7A87]/20 rounded-full mb-4">
              <span className="text-sm font-semibold text-[#0D7A87]">WHO WE ARE</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              About AR-K
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Target className="h-8 w-8 text-[#4CAF50]" />
                Our Mission
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                AR-K is a technology solutions company delivering innovative robotics, artificial intelligence, automation systems, and custom software development across multiple industries including agriculture, manufacturing, research, and education.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We combine cutting-edge technology solutions with our commitment to training Africa's next generation of tech innovators through comprehensive education and mentorship programs.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Eye className="h-8 w-8 text-[#0D7A87]" />
                Our Vision
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To become Africa's leading technology solutions provider, driving innovation and digital transformation across industries through robotics, AI, and automation.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We envision thriving communities where young innovators have access to cutting-edge tools and knowledge, creating solutions that drive economic growth and technological advancement across the continent.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12 mb-16">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 md:w-40 md:h-40 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden">
                {profile.avatarUrl ? (
                  <img src={profile.avatarUrl} alt={`${profile.name} avatar`} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-6xl md:text-7xl">👤</span>
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  {profile.name}
                </h3>
                <p className="text-[#0D7A87] font-semibold mb-4">{profile.title}</p>
                <p className="text-gray-600 leading-relaxed">{profile.bio}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-3">
              <Award className="h-8 w-8 text-[#D4A947]" />
              Our Approach
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="text-4xl mb-4">🔬</div>
                <h4 className="font-bold text-gray-900 mb-2">Research-Backed</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Every solution is grounded in rigorous research and real-world testing across diverse industries.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="text-4xl mb-4">🌾</div>
                <h4 className="font-bold text-gray-900 mb-2">Industry-Proven</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We validate our technologies in real-world conditions across diverse industries and African environments.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="text-4xl mb-4">🚀</div>
                <h4 className="font-bold text-gray-900 mb-2">Youth-Led Impact</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Our programs empower young Africans to become the innovators shaping the continent's future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
