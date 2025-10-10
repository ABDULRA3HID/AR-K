import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { useOwner } from '../context/OwnerContext';

export default function Contact() {
  const { owner } = useOwner();
  const safeEmail = owner.email?.trim();
  const safePhone = owner.phone?.trim();
  const phoneHref = safePhone ? `tel:${safePhone.replace(/\s+/g, '')}` : '';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'demo',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-block px-4 py-2 bg-[#4CAF50]/10 border border-[#4CAF50]/20 rounded-full mb-4">
              <span className="text-sm font-semibold text-[#2E7D32]">GET IN TOUCH</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Contact Us
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Let's discuss how we can help transform your agricultural operations or get you started on your tech journey
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-[#4CAF50] to-[#2E7D32] rounded-2xl p-6 text-white">
              <Mail className="h-8 w-8 mb-4" />
              <h3 className="font-bold text-lg mb-2">Email</h3>
              {safeEmail ? (
                <a href={`mailto:${safeEmail}`} aria-label="Send email" className="hover:underline">
                  {safeEmail}
                </a>
              ) : (
                <span className="opacity-80">Not provided</span>
              )}
            </div>

            <div className="bg-gradient-to-br from-[#0D7A87] to-[#005662] rounded-2xl p-6 text-white">
              <Phone className="h-8 w-8 mb-4" />
              <h3 className="font-bold text-lg mb-2">Phone</h3>
              {safePhone ? (
                <a href={phoneHref} aria-label="Call phone" className="hover:underline">
                  {owner.phone}
                </a>
              ) : (
                <span className="opacity-80">Not provided</span>
              )}
            </div>

            <div className="bg-gradient-to-br from-[#D4A947] to-[#B8883A] rounded-2xl p-6 text-white">
              <MapPin className="h-8 w-8 mb-4" />
              <h3 className="font-bold text-lg mb-2">Location</h3>
              <p>{owner.location?.trim() || 'Location not provided'}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 border border-gray-200">
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                  I'm interested in
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
                >
                  <option value="demo">Request a Demo</option>
                  <option value="training">Training Programs</option>
                  <option value="partnership">Partnership Opportunities</option>
                  <option value="research">Research Collaboration</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent resize-none"
                  placeholder="Tell us about your needs..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#4CAF50] text-white rounded-lg hover:bg-[#2E7D32] transition-all font-semibold text-lg flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
