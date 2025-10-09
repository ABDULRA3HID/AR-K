import { useEffect, useState } from 'react';
import { X, Save, RotateCcw } from 'lucide-react';
import { OwnerDetails, useOwner } from '../context/OwnerContext';

export default function OwnerSettingsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { owner, updateOwner, resetOwner } = useOwner();
  const [formState, setFormState] = useState<OwnerDetails>(owner);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) setFormState(owner);
  }, [open, owner]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      updateOwner(formState);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    resetOwner();
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" onClick={onClose} />

      <div className="relative bg-white w-full max-w-2xl mx-4 rounded-2xl shadow-2xl border border-gray-200 animate-slide-up">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900">Owner Settings</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100" aria-label="Close settings">
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="fullName">Full Name</label>
              <input id="fullName" name="fullName" value={formState.fullName} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D7A87] focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="title">Title</label>
              <input id="title" name="title" value={formState.title} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D7A87] focus:border-transparent" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="bio">Bio</label>
              <textarea id="bio" name="bio" value={formState.bio} onChange={handleChange} rows={4} className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D7A87] focus:border-transparent resize-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={formState.email} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D7A87] focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="phone">Phone</label>
              <input id="phone" name="phone" value={formState.phone} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D7A87] focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="location">Location</label>
              <input id="location" name="location" value={formState.location} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D7A87] focus:border-transparent" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6">
            <button type="button" onClick={handleReset} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 text-[#0D7A87] border-2 border-[#0D7A87] rounded-lg hover:bg-[#0D7A87] hover:text-white transition-all font-semibold">
              <RotateCcw className="h-5 w-5" /> Reset to defaults
            </button>
            <div className="flex gap-3 w-full sm:w-auto">
              <button type="button" onClick={onClose} className="flex-1 sm:flex-none px-4 py-3 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-all font-semibold">Cancel</button>
              <button type="submit" disabled={saving} className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#4CAF50] text-white rounded-lg hover:bg-[#2E7D32] transition-all font-semibold disabled:opacity-70 disabled:cursor-not-allowed">
                <Save className="h-5 w-5" /> {saving ? 'Saving...' : 'Save changes'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
