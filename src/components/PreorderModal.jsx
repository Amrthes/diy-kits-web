import { useEffect, useRef, useState } from 'react';
import { Loader2, MessageCircle, Send, X } from 'lucide-react';
import { useBench } from '../context/BenchContext';
import { buildWhatsAppLink, openWhatsAppUrl } from '../utils/whatsapp';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function PreorderModal({ onSuccess }) {
  const { items, totalCount, isPreorderOpen, closePreorder } = useBench();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nameInputRef = useRef(null);
  const phoneInputRef = useRef(null);
  const emailInputRef = useRef(null);

  useEffect(() => {
    if (!isPreorderOpen) return;

    setErrors({});
    const timer = setTimeout(() => nameInputRef.current?.focus(), 40);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePreorder();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPreorderOpen, closePreorder]);

  if (!isPreorderOpen) return null;

  const validate = () => {
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';

    const digits = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (digits.length < 10) {
      nextErrors.phone = 'Phone number must have at least 10 digits.';
    }

    if (email.trim() && !EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameInputRef.current?.focus();
      return false;
    }
    if (nextErrors.phone) {
      phoneInputRef.current?.focus();
      return false;
    }
    if (nextErrors.email) {
      emailInputRef.current?.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting || items.length === 0) return;
    if (!validate()) return;

    setIsSubmitting(true);
    const url = buildWhatsAppLink({
      name,
      phone,
      email,
      items,
      message,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      closePreorder();
      openWhatsAppUrl(url);
      onSuccess?.(
        "Opening WhatsApp… we'll confirm availability and pricing directly."
      );
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preorder-modal-title"
    >
      <div
        onClick={closePreorder}
        className="fixed inset-0 bg-[#101828]/55 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-[24px] border border-[#101828]/10 bg-[#FFF8EE] shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#101828]/8 bg-white px-6 py-5">
          <div>
            <p className="font-display text-[11px] font-bold tracking-[0.14em] text-[#FF5A0A] uppercase">
              BUILD BENCH PREORDER
            </p>
            <h2
              id="preorder-modal-title"
              className="mt-0.5 font-display text-xl font-bold text-[#101828]"
            >
              Send your build bench ({totalCount}{' '}
              {totalCount === 1 ? 'kit' : 'kits'})
            </h2>
          </div>

          <button
            type="button"
            onClick={closePreorder}
            aria-label="Close preorder form"
            className="rounded-full p-2 text-[#475467] transition-colors hover:bg-[#101828]/6 hover:text-[#101828] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
          {/* Bench items preview */}
          <div className="rounded-2xl border border-[#101828]/8 bg-white p-3.5">
            <p className="font-display text-[11px] font-bold tracking-wider text-[#667085] uppercase">
              Selected builds
            </p>
            <ul className="mt-2 max-h-28 space-y-1 overflow-y-auto text-sm text-[#101828]">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="truncate font-medium">• {item.name}</span>
                  <span className="shrink-0 font-display text-xs font-bold text-[#FF5A0A]">
                    × {item.quantity}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="bench-preorder-name"
                className="block font-display text-xs font-semibold text-[#101828]"
              >
                Your name <span className="text-[#FF5A0A]">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="bench-preorder-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                }}
                aria-invalid={Boolean(errors.name)}
                placeholder="Aarav Sharma"
                className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 ${
                  errors.name
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                    : 'border-[#101828]/12 focus:border-[#FF5A0A] focus:ring-[#FF5A0A]/20'
                }`}
              />
              {errors.name && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="bench-preorder-phone"
                className="block font-display text-xs font-semibold text-[#101828]"
              >
                Phone number <span className="text-[#FF5A0A]">*</span>
              </label>
              <input
                ref={phoneInputRef}
                id="bench-preorder-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                }}
                aria-invalid={Boolean(errors.phone)}
                placeholder="+91 98765 43210"
                className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 ${
                  errors.phone
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                    : 'border-[#101828]/12 focus:border-[#FF5A0A] focus:ring-[#FF5A0A]/20'
                }`}
              />
              {errors.phone && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="bench-preorder-email"
              className="block font-display text-xs font-semibold text-[#101828]"
            >
              Email address
            </label>
            <input
              ref={emailInputRef}
              id="bench-preorder-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
              }}
              aria-invalid={Boolean(errors.email)}
              placeholder="you@example.com"
              className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 ${
                errors.email
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-[#101828]/12 focus:border-[#FF5A0A] focus:ring-[#FF5A0A]/20'
              }`}
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="bench-preorder-message"
              className="block font-display text-xs font-semibold text-[#101828]"
            >
              Message (optional)
            </label>
            <textarea
              id="bench-preorder-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Buying for a school, club, or curious kid? Tell us anything useful."
              className="mt-1.5 w-full rounded-xl border border-[#101828]/12 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#101828] placeholder:text-[#98A2B3] focus:border-[#FF5A0A] focus:outline-none focus:ring-2 focus:ring-[#FF5A0A]/20"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closePreorder}
              className="rounded-full px-4 py-2.5 font-display text-sm font-semibold text-[#475467] transition-colors hover:bg-[#101828]/6 hover:text-[#101828] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF5A0A] px-6 py-2.5 font-display text-sm font-bold text-white shadow-md transition-all hover:bg-[#E04800] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828] focus-visible:ring-offset-2"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {isSubmitting ? 'Opening WhatsApp...' : 'Send on WhatsApp'}
              </span>
              {!isSubmitting && <Send className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
