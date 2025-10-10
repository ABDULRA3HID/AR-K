import { useEffect, useMemo, useRef, useState } from 'react';
import { X, Save, RotateCcw } from 'lucide-react';
import { OwnerDetails, useOwner } from '../context/OwnerContext';

export default function OwnerSettingsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { owner, updateOwner, resetOwner } = useOwner();
  const [formState, setFormState] = useState<OwnerDetails>(owner);
  const [saving, setSaving] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Partial<Record<keyof OwnerDetails, string>>>({});
  const [initialOwner, setInitialOwner] = useState<OwnerDetails>(owner);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const BIO_CHARACTER_LIMIT = 280;

  const validateOwnerDetails = (details: OwnerDetails): Partial<Record<keyof OwnerDetails, string>> => {
    const errors: Partial<Record<keyof OwnerDetails, string>> = {};

    if (!details.fullName || details.fullName.trim().length < 2) {
      errors.fullName = 'Full name is required';
    }

    if (details.title && details.title.trim().length > 0 && details.title.trim().length < 2) {
      errors.title = 'Title must be at least 2 characters';
    }

    if (!details.email) {
      errors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(details.email)) {
        errors.email = 'Enter a valid email address';
      }
    }

    if (!details.phone) {
      errors.phone = 'Phone is required';
    } else {
      const phoneRegex = /^[+()\d\s-]{7,}$/;
      if (!phoneRegex.test(details.phone)) {
        errors.phone = 'Enter a valid phone number';
      }
    }

    if (!details.location || details.location.trim().length < 2) {
      errors.location = 'Location is required';
    }

    if (details.bio && details.bio.length > BIO_CHARACTER_LIMIT) {
      errors.bio = `Bio must be ${BIO_CHARACTER_LIMIT} characters or fewer`;
    }

    return errors;
  };

  useEffect(() => {
    if (open) {
      setFormState(owner);
      setInitialOwner(owner);
      setValidationErrors(validateOwnerDetails(owner));
      // focus the modal container when opening
      setTimeout(() => {
        modalRef.current?.focus();
      }, 0);
    }
  }, [open, owner]);

  const isDirty = useMemo(() => {
    try {
      return JSON.stringify(formState) !== JSON.stringify(initialOwner);
    } catch {
      return false;
    }
  }, [formState, initialOwner]);

  const attemptClose = () => {
    if (isDirty) {
      const discard = window.confirm('You have unsaved changes. Discard them?');
      if (!discard) return;
    }
    onClose();
  };

  // Warn when navigating away with unsaved changes
  useEffect(() => {
    if (!open) return;
    const beforeUnload = (e: BeforeUnloadEvent) => {
      if (!isDirty) return;
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', beforeUnload);
    return () => window.removeEventListener('beforeunload', beforeUnload);
  }, [open, isDirty]);

  // Keyboard interactions: Escape to close, Tab focus trap
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        attemptClose();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, attemptClose]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((previous) => {
      const next: OwnerDetails = {
        ...previous,
        [name]: name === 'bio' ? (value as string).slice(0, BIO_CHARACTER_LIMIT) : value,
      } as OwnerDetails;
      setValidationErrors(validateOwnerDetails(next));
      return next;
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const errors = validateOwnerDetails(formState);
      setValidationErrors(errors);
      if (Object.keys(errors).length > 0) return;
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
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" onClick={attemptClose} />

      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="owner-settings-title"
        tabIndex={-1}
        className="relative bg-white w-full max-w-2xl mx-4 rounded-2xl shadow-2xl border border-gray-200 animate-slide-up"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h3 id="owner-settings-title" className="text-xl font-bold text-gray-900">Owner Settings</h3>
          <button onClick={attemptClose} className="p-2 rounded-lg hover:bg-gray-100" aria-label="Close settings">
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                value={formState.fullName}
                onChange={handleChange}
                aria-invalid={Boolean(validationErrors.fullName) || undefined}
                aria-describedby={validationErrors.fullName ? 'fullName-error' : undefined}
                className={`w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D7A87] focus:border-transparent ${validationErrors.fullName ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.fullName && (
                <p id="fullName-error" className="mt-1 text-sm text-red-600">{validationErrors.fullName}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="title">Title</label>
              <input
                id="title"
                name="title"
                value={formState.title}
                onChange={handleChange}
                aria-invalid={Boolean(validationErrors.title) || undefined}
                aria-describedby={validationErrors.title ? 'title-error' : undefined}
                className={`w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D7A87] focus:border-transparent ${validationErrors.title ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.title && (
                <p id="title-error" className="mt-1 text-sm text-red-600">{validationErrors.title}</p>
              )}
            </div>
            <div className="md:col-span-2">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="bio">Bio</label>
                <span className="text-xs text-gray-500">{formState.bio?.length || 0}/{BIO_CHARACTER_LIMIT}</span>
              </div>
              <textarea
                id="bio"
                name="bio"
                value={formState.bio}
                onChange={handleChange}
                rows={4}
                maxLength={BIO_CHARACTER_LIMIT}
                aria-invalid={Boolean(validationErrors.bio) || undefined}
                aria-describedby={validationErrors.bio ? 'bio-error' : undefined}
                className={`w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D7A87] focus:border-transparent resize-none ${validationErrors.bio ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.bio && (
                <p id="bio-error" className="mt-1 text-sm text-red-600">{validationErrors.bio}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formState.email}
                onChange={handleChange}
                aria-invalid={Boolean(validationErrors.email) || undefined}
                aria-describedby={validationErrors.email ? 'email-error' : undefined}
                className={`w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D7A87] focus:border-transparent ${validationErrors.email ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.email && (
                <p id="email-error" className="mt-1 text-sm text-red-600">{validationErrors.email}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                value={formState.phone}
                onChange={handleChange}
                aria-invalid={Boolean(validationErrors.phone) || undefined}
                aria-describedby={validationErrors.phone ? 'phone-error' : undefined}
                className={`w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D7A87] focus:border-transparent ${validationErrors.phone ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.phone && (
                <p id="phone-error" className="mt-1 text-sm text-red-600">{validationErrors.phone}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                value={formState.location}
                onChange={handleChange}
                aria-invalid={Boolean(validationErrors.location) || undefined}
                aria-describedby={validationErrors.location ? 'location-error' : undefined}
                className={`w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D7A87] focus:border-transparent ${validationErrors.location ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.location && (
                <p id="location-error" className="mt-1 text-sm text-red-600">{validationErrors.location}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6">
            <button type="button" onClick={handleReset} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 text-[#0D7A87] border-2 border-[#0D7A87] rounded-lg hover:bg-[#0D7A87] hover:text-white transition-all font-semibold">
              <RotateCcw className="h-5 w-5" /> Reset to defaults
            </button>
            <div className="flex gap-3 w-full sm:w-auto">
              <button type="button" onClick={attemptClose} className="flex-1 sm:flex-none px-4 py-3 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-all font-semibold">Cancel</button>
              <button
                type="submit"
                disabled={saving || Object.keys(validationErrors).length > 0}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#4CAF50] text-white rounded-lg hover:bg-[#2E7D32] transition-all font-semibold disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <Save className="h-5 w-5" /> {saving ? 'Saving...' : 'Save changes'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
