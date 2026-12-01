import { ArrowRight, Cpu, Lightbulb, Sparkles, Wrench } from 'lucide-react';
import Reveal from './Reveal';

const HIGHLIGHTS = [
  { icon: Sparkles, label: 'Hands-on learning' },
  { icon: Wrench, label: 'Build-it-yourself' },
  { icon: Cpu, label: 'STEM education' },
  { icon: Lightbulb, label: 'Young innovators' },
];

export default function LandingHero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      aria-labelledby="landing-hero-heading"
      className="relative overflow-hidden bg-[#FFF8EE] pt-10 pb-16 sm:pt-14 sm:pb-20"
    >
      {/* Subtle warm yellow radial glow on top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-[#FFC800]/25 blur-3xl"
      />

      <Reveal className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-[#FF5A0A]"
                aria-hidden="true"
              />
              <span className="font-display text-[11px] font-bold tracking-[0.16em] text-[#FF5A0A] uppercase">
                BUILD. LEARN. EXPLORE. INNOVATE.
              </span>
            </div>

            <h1
              id="landing-hero-heading"
              className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-[58px] lg:leading-[1.06]"
            >
              <span className="block text-[#101828]">The future</span>
              <span className="block text-[#101828]">isn&apos;t just built.</span>
              <span className="block text-[#FF5A0A]">It&apos;s built by</span>
              <span className="relative inline-block text-[#FF5A0A]">
                you.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 140 16"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 w-full"
                >
                  <path
                    d="M3 11.5C38 4.5 96 3.5 137 9.5"
                    stroke="#FFC800"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#475467] sm:text-[17px]">
              Discover hands-on robotics kits that turn curiosity into
              creativity. Build real robots, explore engineering and bring your
              ideas to life.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('diy-kits')}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A0A] px-6 py-3.5 font-display text-sm font-bold text-white shadow-md transition-all hover:bg-[#E04800] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828] focus-visible:ring-offset-2"
              >
                <span>Explore DIY kits</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#101828]/8 pt-6">
              {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-xs font-medium text-[#475467]"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#FF5A0A]"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: showcase card */}
          <div className="relative lg:col-span-6 lg:pl-4">
            <div className="relative rounded-3xl border-[6px] border-white bg-white shadow-[0_24px_64px_-16px_rgba(16,24,40,0.16)]">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#F5EDE0]">
                <img
                  src="/images/kit-1.png"
                  alt="Build It Robotics starter collection of 12 STEM DIY robot kits"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Top-left floating dark badge */}
              <div className="absolute top-6 -left-3 rounded-2xl bg-[#101828] px-4 py-2.5 text-white shadow-xl sm:-left-5">
                <p className="font-display text-[10px] font-bold tracking-[0.14em] text-[#FFC800] uppercase">
                  12 WAYS TO
                </p>
                <p className="font-display text-sm font-bold text-white sm:text-base">
                  start building
                </p>
              </div>

              {/* Bottom floating white card */}
              <div className="absolute right-4 bottom-4 left-4 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur-sm sm:right-6 sm:bottom-5 sm:left-6">
                <p className="font-display text-[10px] font-bold tracking-[0.16em] text-[#FF5A0A] uppercase">
                  THE STARTER COLLECTION
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-[#101828] sm:text-lg">
                  Real parts. Real builds.
                </p>
              </div>

              {/* Bottom-right red circular badge */}
              <div className="absolute -right-3 -bottom-4 flex h-20 w-20 -rotate-6 flex-col items-center justify-center rounded-full bg-[#E5242B] p-2 text-center font-display text-[10px] font-bold leading-tight tracking-wide text-white uppercase shadow-xl sm:h-22 sm:w-22">
                MADE FOR
                <br />
                CURIOUS
                <br />
                MINDS
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
