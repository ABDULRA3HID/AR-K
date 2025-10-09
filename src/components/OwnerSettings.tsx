import { useEffect, useMemo, useState } from 'react';
import { X, User, Mail, Phone, MapPin, Image as ImageIcon, RotateCcw, CheckCircle2, Loader2 } from 'lucide-react';
import { OwnerProfile, useProfile } from '../context/ProfileContext';

export default function OwnerSettings({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { profile, updateProfile, resetProfile } = useProfile();
  const [form, setForm] = useState<OwnerProfile>(profile);
  const [isSaving, setIsSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(profile);
      setJustSaved(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Debounced autosave
  useEffect(() => {
    if (!isOpen) return;
    setIsSaving(true);
    const t = setTimeout(() => {
      updateProfile(form);
      setIsSaving(false);
      setJustSaved(true);
      const t2 = setTimeout(() => setJustSaved(false), 1200);
      return () => clearTimeout(t2);
    }, 450);
    return () => clearTimeout(t);
  }, [form, isOpen, updateProfile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const isVisible = isOpen;

  const SavedBadge = useMemo(() => (
    <div className="flex items-center gap-2 text-sm">
      {isSaving ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
          <span className="text-gray-500">Saving…</span>
        </>
      ) : justSaved ? (
        <>
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <span className="text-green-700">Saved</span>
        </>
      ) : null}
    </div>
  ), [isSaving, justSaved]);

  return (
    <div
      className={`fixed inset-0 z-[60] ${isVisible ? 'visible' : 'invisible'}`}
      aria-hidden={!isVisible}
    >
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity ${
          isVisible ? 'opacity-100 animate-fade-in' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`absolute right-0 top-0 h-full w-full sm:w-[560px] bg-white border-l border-gray-200 shadow-xl transform transition-transform duration-300 ${
          isVisible ? 'translate-x-0 animate-slide-up' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
      >
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Owner Settings</h3>
              <p className="text-sm text-gray-500">Edit public details. Changes auto‑save.</p>
            </div>
            <div className="flex items-center gap-4">
              {SavedBadge}
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full pl-10 pr-3 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g., Founder & CEO"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Bio
                </label>
                <textarea
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Short bio visible on About section"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-3 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                  <div className="relative">
                    <Phone className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+254 700 000 000"
                      className="w-full pl-10 pr-3 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                  <div className="relative">
                    <MapPin className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="City, Country"
                      className="w-full pl-10 pr-3 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Avatar URL</label>
                  <div className="relative">
                    <ImageIcon className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="url"
                      name="avatarUrl"
                      value={form.avatarUrl}
                      onChange={handleChange}
                      placeholder="https://…"
                      className="w-full pl-10 pr-3 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-6 border-t border-gray-200 flex items-center justify-between">
            <button
              onClick={() => {
                resetProfile();
                setForm((prev) => ({ ...prev, ...profile }));
              }}
              className="inline-flex items-center gap-2 px-3 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              Reset to defaults
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#0D7A87] text-white rounded-lg hover:bg-[#005662] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
