import React, { useState } from 'react';
import { X } from 'lucide-react';

interface PrivateInquiryModalProps {
  open: boolean;
  onClose: () => void;
}

export const PrivateInquiryModal: React.FC<PrivateInquiryModalProps> = ({ open, onClose }) => {
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="salon-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030303]/85 px-4 backdrop-blur-xl"
    >
      <div className="relative w-full max-w-lg border border-white/10 bg-[#080706] p-8 sm:p-10">
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          aria-label="Close modal"
          className="cursor-pointer absolute right-5 top-5 text-white/45 transition-colors hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-[10px] font-medium tracking-[0.28em] uppercase text-[#C9A45C]">
          Royal Watches · Private Salon
        </p>
        <h3 id="salon-modal-title" className="mt-3 text-2xl font-light tracking-[-0.015em] text-white/95">
          {submitted ? 'Allocation Dossier Received' : 'Discover the Timepiece'}
        </h3>

        {submitted ? (
          <div className="mt-5 space-y-5">
            <p className="text-sm font-light leading-relaxed text-white/65">
              A Royal Watches Private Client Director in Geneva will contact you within 24 hours to arrange
              a private viewing of the RW-01 Sovereign Tourbillon Skeleton.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="cursor-pointer border border-[#C9A45C]/60 bg-[#C9A45C]/12 px-6 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[#E2C27A] transition-colors hover:bg-[#C9A45C]/22"
            >
              Return to Experience
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <p className="text-xs font-light leading-relaxed text-white/55">
              Limited to 12 numbered pieces worldwide. Submit your details for a private salon appointment.
            </p>

            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-white/45">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Alexander Vance"
                className="mt-1.5 w-full border border-white/10 bg-[#030303] px-4 py-3 text-sm font-light text-white placeholder:text-white/25 focus:border-[#C9A45C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-white/45">
                Private Email
              </label>
              <input
                type="email"
                required
                placeholder="collector@domain.com"
                className="mt-1.5 w-full border border-white/10 bg-[#030303] px-4 py-3 text-sm font-light text-white placeholder:text-white/25 focus:border-[#C9A45C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-white/45">
                Preferred Salon
              </label>
              <select className="mt-1.5 w-full border border-white/10 bg-[#030303] px-4 py-3 text-sm font-light text-white focus:border-[#C9A45C] focus:outline-none">
                <option value="geneva">Geneva · Rue du Rhône</option>
                <option value="london">London · Mayfair</option>
                <option value="dubai">Dubai · DIFC</option>
                <option value="tokyo">Tokyo · Ginza</option>
              </select>
            </div>

            <button
              type="submit"
              className="mt-2 w-full cursor-pointer border border-[#C9A45C]/70 bg-[#C9A45C]/15 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#E2C27A] transition-all duration-300 hover:border-[#E2C27A] hover:bg-[#C9A45C]/25"
            >
              Request Private Appointment
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
