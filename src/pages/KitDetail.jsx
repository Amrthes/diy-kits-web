import { ArrowLeft, MessageCircle, Shield, Sparkles } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { KITS } from '../data/kits';
import { useBench } from '../context/BenchContext';
import InfoCards from '../components/InfoCards';
import ReserveForm from '../components/ReserveForm';
import { buildWhatsAppLink, openWhatsAppUrl } from '../utils/whatsapp';

export default function KitDetail({ onShowToast }) {
  const { id } = useParams();
  const { addItem } = useBench();

  const kit = KITS.find((item) => item.id === id);

  if (!kit) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <Link
          to="/behind-robotics"
          className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#101828] transition-colors hover:text-[#FF5A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All kits</span>
        </Link>

        <div className="mt-8 rounded-3xl border border-[#101828]/10 bg-white p-10 text-center shadow-sm">
          <h1 className="font-display text-2xl font-bold text-[#101828]">
            Kit not found
          </h1>
          <p className="mt-2 text-sm text-[#475467]">
            We couldn&apos;t find a robot kit matching that link.
          </p>
          <Link
            to="/behind-robotics"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF5A0A] px-5 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[#E04800]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all kits</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleAskOnWhatsApp = () => {
    const customText = `Hi! I'm interested in the ${kit.name} kit. Could you share availability and pricing?`;
    const url = buildWhatsAppLink({ customText });
    openWhatsAppUrl(url);
    onShowToast?.(
      "Opening WhatsApp… we'll confirm availability and pricing directly."
    );
  };

  return (
    <div className="mx-auto max-w-[1200px] animate-fade-up px-4 pt-6 pb-20 sm:px-6 sm:pt-8 lg:px-8">
      <Link
        to="/behind-robotics"
        className="inline-flex items-center gap-2 rounded-full py-1 font-display text-sm font-semibold text-[#101828] transition-colors hover:text-[#FF5A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>All kits</span>
      </Link>

      {/* Two-column Hero */}
      <section className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Left: Image card */}
        <div className="relative overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_16px_40px_-14px_rgba(16,24,40,0.14)]">
          <div className="aspect-[4/3] w-full bg-[#F5EDE0]">
            <img
              src={kit.image}
              alt={kit.name}
              onError={(e) => {
                if (!e.currentTarget.dataset.fallback) {
                  e.currentTarget.dataset.fallback = '1';
                  e.currentTarget.src = '/images/kit-1.png';
                }
              }}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#101828]/90 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
            <Shield className="h-3.5 w-3.5 text-[#FFC800]" aria-hidden="true" />
            <span>Hands-on learning</span>
          </div>
        </div>

        {/* Right: Kit info & CTAs */}
        <div>
          <p className="font-display text-xs font-bold tracking-[0.16em] text-[#FF5A0A] uppercase">
            {kit.eyebrow || 'STEM DIY KIT'}
          </p>

          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#101828] sm:text-5xl">
            {kit.name}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#475467] sm:text-lg">
            {kit.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#FFC800] px-3.5 py-1.5 font-display text-xs font-bold text-[#101828]">
              Age {kit.age}
            </span>
            <span className="rounded-full border border-[#101828]/12 bg-white px-3.5 py-1.5 font-display text-xs font-semibold text-[#101828]">
              {kit.price}
            </span>
            <span className="rounded-full border border-[#101828]/12 bg-white px-3.5 py-1.5 font-display text-xs font-semibold text-[#101828]">
              Build it yourself
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => addItem(kit)}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF5A0A] px-6 py-3.5 font-display text-sm font-bold text-white shadow-md transition-all hover:bg-[#E04800] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828] focus-visible:ring-offset-2"
            >
              <span>Add to build bench</span>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleAskOnWhatsApp}
              className="inline-flex items-center gap-2 rounded-full border border-[#101828]/15 bg-white px-5 py-3.5 font-display text-sm font-bold text-[#101828] transition-all hover:border-[#166534]/40 hover:bg-[#DCFCE7]/50 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
            >
              <MessageCircle
                className="h-4 w-4 text-[#16A34A]"
                aria-hidden="true"
              />
              <span>Ask on WhatsApp</span>
            </button>
          </div>
        </div>
      </section>

      {/* Three Info Cards */}
      <InfoCards kit={kit} />

      {/* Reserve your build form */}
      <ReserveForm initialKitName={kit.name} onSuccess={onShowToast} />
    </div>
  );
}
