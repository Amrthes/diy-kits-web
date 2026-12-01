import { ArrowRight, AtSign, MessageCircle } from 'lucide-react';
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '../config';
import ReserveForm from './ReserveForm';
import Reveal from './Reveal';

export default function PreorderSection({
  selectedKitName,
  pulseKey,
  onShowToast,
}) {
  return (
    <section
      id="preorder"
      aria-labelledby="preorder-section-heading"
      className="bg-[#FFC800] py-16 sm:py-24"
    >
      <Reveal className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-[#FF5A0A]"
                aria-hidden="true"
              />
              <p className="font-display text-xs font-bold tracking-[0.16em] text-[#FF5A0A] uppercase">
                03 / PRE-ORDER
              </p>
            </div>

            <h2
              id="preorder-section-heading"
              className="mt-2 font-display text-4xl font-bold tracking-tight text-[#101828] sm:text-5xl lg:leading-[1.08]"
            >
              Be among the first to build
              <span className="text-[#FF5A0A]">.</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#101828]/85">
              Get your hands on the Behind Robotics STEM DIY Kits. No payment
              today — just tell us what you want to explore.
            </p>

            <div className="mt-8 flex max-w-md flex-col gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between gap-3 rounded-2xl bg-[#101828] py-3 pr-5 pl-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF5A0A] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-display">WhatsApp · 9344262677</span>
                </span>
                <ArrowRight
                  className="h-4 w-4 text-white/80 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-[#101828]/10 bg-[#FFE885] py-3 pr-5 pl-3.5 text-sm font-semibold text-[#101828] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF5A0A] text-white">
                    <AtSign className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-display">{CONTACT_EMAIL}</span>
                </span>
                <ArrowRight
                  className="h-4 w-4 text-[#101828]/70 transition-transform group-hover:translate-x-0.5 group-hover:text-[#101828]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right: Shared ReserveForm */}
          <div className="lg:col-span-7">
            <ReserveForm
              initialKitName={selectedKitName}
              pulseKey={pulseKey}
              onSuccess={onShowToast}
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
