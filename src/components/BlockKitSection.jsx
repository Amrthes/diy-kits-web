import { ArrowRight, Box } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

const FEATURE_CHIPS = [
  'Modular building system',
  'Hands-on electronics',
  'Easy-to-connect parts',
  'Multiple projects',
  'Reusable hardware',
  'Learn by experimenting',
];

export default function BlockKitSection({ onPreorderBlockKit }) {
  return (
    <section
      id="block-kit"
      aria-labelledby="block-kit-heading"
      className="bg-[#101828] py-16 text-white sm:py-24"
    >
      <Reveal className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left column */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-[#FFC800]"
                aria-hidden="true"
              />
              <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#FFC800] uppercase">
                02 / BLOCK ROBOTICS KIT
              </span>
            </div>

            <h2
              id="block-kit-heading"
              className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-[54px] lg:leading-[1.06]"
            >
              <span className="block text-white">One kit.</span>
              <span className="block text-[#FFC800]">
                Endless
                <br className="hidden lg:inline" /> possibilities.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-[17px]">
              A modular robotics experience designed to let young makers explore
              electronics, sensors, movement and creativity through a reusable
              block-based hardware system.
            </p>

            {/* 6 feature chips in 3x2 grid */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {FEATURE_CHIPS.map((label) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#FFC800]"
                >
                  <span
                    className="mb-2 block h-2 w-2 rounded-full bg-[#FF5A0A]"
                    aria-hidden="true"
                  />
                  <span className="font-display text-xs font-semibold leading-snug text-white sm:text-[13px]">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onPreorderBlockKit}
                className="inline-flex items-center gap-2 rounded-full bg-[#FFC800] px-6 py-3.5 font-display text-sm font-bold text-[#101828] shadow-md transition-all hover:bg-[#FFD426] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#101828]"
              >
                <span>Preorder the Block Kit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <Link
                to="/kit/block-robotics-kit"
                className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3.5 font-display text-sm font-bold text-white transition-all hover:border-white hover:bg-white/10 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC800]"
              >
                See kit details
              </Link>
            </div>
          </div>

          {/* Right column: framed product image + floating cream card */}
          <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#1B2538] shadow-[0_24px_64px_-12px_rgba(255,90,10,0.35)]">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src="/images/block-kit.png"
                alt="Block Robotics Kit modular hardware system"
                onError={(e) => {
                  if (!e.currentTarget.dataset.fallback) {
                    e.currentTarget.dataset.fallback = '1';
                    e.currentTarget.src = '/images/kit-1.png';
                  }
                }}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 rounded-2xl bg-[#FFF8EE] p-4 text-[#101828] shadow-xl sm:right-6 sm:bottom-6 sm:left-6 sm:p-5">
              <div>
                <p className="font-display text-[10px] font-bold tracking-[0.16em] text-[#FF5A0A] uppercase">
                  THE MODULAR SYSTEM
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-[#101828] sm:text-lg">
                  Connect. Experiment. Rebuild.
                </p>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF5A0A]/12 text-[#FF5A0A]">
                <Box className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
