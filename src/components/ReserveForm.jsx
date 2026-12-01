import { useEffect, useRef, useState } from 'react';
import { Loader2, Mail, MessageCircle, Send } from 'lucide-react';
import { CONTACT_EMAIL } from '../config';
import { RESERVE_KIT_OPTIONS } from '../data/kits';
import { buildWhatsAppLink, openWhatsAppUrl } from '../utils/whatsapp';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ReserveForm({ initialKitName, pulseKey = 0, onSuccess }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedKit, setSelectedKit] = useState(
    initialKitName || RESERVE_KIT_OPTIONS[0].name
  );
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submittingVia, setSubmittingVia] = useState(null); // 'primary' | 'whatsapp' | null

  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const emailRef = useRef(null);
  const qtyRef = useRef(null);

  useEffect(() => {
    if (initialKitName) {
      setSelectedKit(initialKitName);
    }
  }, [initialKitName]);

  const validate = () => {
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    const digits = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (digits.length < 10) {
      nextErrors.phone = 'Phone number must have at least 10 digits.';
    }

    if (email.trim() && !EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const parsedQty = Number(quantity);
    if (!Number.isFinite(parsedQty) || parsedQty < 1) {
      nextErrors.quantity = 'Quantity must be at least 1.';
    }

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return false;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return false;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return false;
    }
    if (nextErrors.quantity) {
      qtyRef.current?.focus();
      return false;
    }

    return true;
  };

  const triggerWhatsAppFlow = (source) => {
    if (submittingVia) return;
    if (!validate()) return;

    setSubmittingVia(source);

    const url = buildWhatsAppLink({
      name,
      phone,
      email,
      items: [{ name: selectedKit, quantity: Number(quantity) }],
      message,
    });

    setTimeout(() => {
      setSubmittingVia(null);
      openWhatsAppUrl(url);
      onSuccess?.(
        "Opening WhatsApp… we'll confirm availability and pricing directly."
      );
    }, 600);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    triggerWhatsAppFlow('primary');
  };

  return (
    <section
      id="reserve-build"
      aria-labelledby="reserve-heading"
      className="mx-auto max-w-[600px]"
    >
      <div
        key={pulseKey}
        className={`rounded-3xl border border-[#101828]/8 bg-white p-6 shadow-[0_12px_36px_-12px_rgba(16,24,40,0.12)] sm:p-8 ${
          pulseKey > 0 ? 'animate-highlight-pulse' : ''
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-[11px] font-bold tracking-[0.16em] text-[#FF5A0A] uppercase">
              NO PAYMENT NEEDED
            </p>
            <h2
              id="reserve-heading"
              className="mt-1 font-display text-2xl font-bold text-[#101828] sm:text-3xl"
            >
              Reserve your build
            </h2>
          </div>

          <button
            type="button"
            onClick={() => nameRef.current?.focus()}
            aria-label="Jump to reservation form"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFC800] text-[#101828] shadow-xs transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
          >
            <Send className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#475467]">
          Tell us what you want to build. We&apos;ll confirm availability and
          pricing directly.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reserve-name"
                className="block font-display text-xs font-semibold text-[#101828]"
              >
                Your name <span className="text-[#FF5A0A]">*</span>
              </label>
              <input
                ref={nameRef}
                id="reserve-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'reserve-name-error' : undefined}
                placeholder="Aarav Sharma"
                className={`mt-1.5 w-full rounded-xl border bg-[#FFF8EE]/50 px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.name
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                    : 'border-[#101828]/12 focus:border-[#FF5A0A] focus:ring-[#FF5A0A]/20'
                }`}
              />
              {errors.name && (
                <p
                  id="reserve-name-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-red-600"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reserve-phone"
                className="block font-display text-xs font-semibold text-[#101828]"
              >
                Phone number <span className="text-[#FF5A0A]">*</span>
              </label>
              <input
                ref={phoneRef}
                id="reserve-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone ? 'reserve-phone-error' : undefined
                }
                placeholder="+91 98765 43210"
                className={`mt-1.5 w-full rounded-xl border bg-[#FFF8EE]/50 px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.phone
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                    : 'border-[#101828]/12 focus:border-[#FF5A0A] focus:ring-[#FF5A0A]/20'
                }`}
              />
              {errors.phone && (
                <p
                  id="reserve-phone-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-red-600"
                >
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="reserve-email"
              className="block font-display text-xs font-semibold text-[#101828]"
            >
              Email address
            </label>
            <input
              ref={emailRef}
              id="reserve-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? 'reserve-email-error' : undefined
              }
              placeholder="you@example.com"
              className={`mt-1.5 w-full rounded-xl border bg-[#FFF8EE]/50 px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:bg-white focus:outline-none focus:ring-2 ${
                errors.email
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-[#101828]/12 focus:border-[#FF5A0A] focus:ring-[#FF5A0A]/20'
              }`}
            />
            {errors.email && (
              <p
                id="reserve-email-error"
                role="alert"
                className="mt-1 text-xs font-medium text-red-600"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-1">
              <label
                htmlFor="reserve-kit"
                className="block font-display text-xs font-semibold text-[#101828]"
              >
                Choose a kit
              </label>
              <select
                id="reserve-kit"
                value={selectedKit}
                onChange={(e) => setSelectedKit(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#101828]/12 bg-[#FFF8EE]/50 px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#FF5A0A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF5A0A]/20"
              >
                {RESERVE_KIT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.name}>
                    {opt.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-24 shrink-0 sm:w-28">
              <label
                htmlFor="reserve-quantity"
                className="block font-display text-xs font-semibold text-[#101828]"
              >
                Quantity
              </label>
              <input
                ref={qtyRef}
                id="reserve-quantity"
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  if (errors.quantity) {
                    setErrors((prev) => ({ ...prev, quantity: '' }));
                  }
                }}
                aria-invalid={Boolean(errors.quantity)}
                aria-describedby={
                  errors.quantity ? 'reserve-quantity-error' : undefined
                }
                className={`mt-1.5 w-full rounded-xl border bg-[#FFF8EE]/50 px-3.5 py-2.5 text-sm text-[#101828] focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.quantity
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                    : 'border-[#101828]/12 focus:border-[#FF5A0A] focus:ring-[#FF5A0A]/20'
                }`}
              />
              {errors.quantity && (
                <p
                  id="reserve-quantity-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-red-600"
                >
                  {errors.quantity}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="reserve-message"
              className="block font-display text-xs font-semibold text-[#101828]"
            >
              Message (optional)
            </label>
            <textarea
              id="reserve-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Buying for a school, club, or curious kid? Tell us anything useful."
              className="mt-1.5 w-full rounded-xl border border-[#101828]/12 bg-[#FFF8EE]/50 px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:border-[#FF5A0A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF5A0A]/20"
            />
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button
              type="submit"
              disabled={Boolean(submittingVia)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FF5A0A] px-5 py-3 font-display text-sm font-bold text-white shadow-md transition-all hover:bg-[#E04800] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828] focus-visible:ring-offset-2"
            >
              {submittingVia === 'primary' ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {submittingVia === 'primary'
                  ? 'Opening WhatsApp...'
                  : 'Send preorder enquiry ➤'}
              </span>
            </button>

            <button
              type="button"
              disabled={Boolean(submittingVia)}
              onClick={() => triggerWhatsAppFlow('whatsapp')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#DCFCE7] px-5 py-3 font-display text-sm font-bold text-[#166534] transition-all hover:bg-[#BBF7D0] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] focus-visible:ring-offset-2"
            >
              {submittingVia === 'whatsapp' ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {submittingVia === 'whatsapp' ? 'Opening...' : 'WhatsApp us'}
              </span>
            </button>
          </div>
        </form>

        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#475467]">
          <Mail className="h-3.5 w-3.5 text-[#FF5A0A]" aria-hidden="true" />
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium underline decoration-[#101828]/20 underline-offset-4 transition-colors hover:text-[#FF5A0A]"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </section>
  );
}
