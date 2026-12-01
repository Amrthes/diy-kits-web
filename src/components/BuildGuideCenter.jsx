import { useState } from 'react';
import { ArrowRight, CirclePlay } from 'lucide-react';
import Reveal from './Reveal';

const STEPS = [
  {
    num: '01',
    title: 'UNBOX',
    description: 'Discover your kit and sort the parts.',
  },
  {
    num: '02',
    title: 'BUILD',
    description: 'Assemble components step by step.',
  },
  {
    num: '03',
    title: 'EXPLORE',
    description: 'Power on and understand the motion.',
  },
  {
    num: '04',
    title: 'CREATE',
    description: 'Modify the idea and make it yours.',
  },
];

export default function BuildGuideCenter({ onShowToast }) {
  const [activeStep, setActiveStep] = useState(STEPS[0]);

  return (
    <section
      id="build-guides"
      aria-labelledby="build-guide-heading"
      className="bg-[#FFF8EE] py-16 sm:py-24"
    >
      <Reveal className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left: heading + 4 step rows */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-[#FF5A0A]"
                aria-hidden="true"
              />
              <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#FF5A0A] uppercase">
                BUILD GUIDE CENTER
              </span>
            </div>

            <h2
              id="build-guide-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              From parts to
              <br />
              possibilities<span className="text-[#FF5A0A]">.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#475467] sm:text-base">
              Every great build starts with one small step. Your future guide
              library will bring together video walkthroughs, safety notes and
              troubleshooting tips.
            </p>

            <div className="mt-7 space-y-3">
              {STEPS.map((step) => {
                const isSelected = activeStep.num === step.num;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(step)}
                    aria-pressed={isSelected}
                    className={`group flex w-full items-center justify-between gap-4 rounded-2xl border bg-white px-5 py-4 text-left transition-all duration-200 ease-out hover:translate-x-1.5 hover:border-[#101828]/30 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A] ${
                      isSelected
                        ? 'border-[#FF5A0A] shadow-md'
                        : 'border-[#101828]/10 shadow-xs'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-display text-sm font-bold text-[#FF5A0A]">
                        {step.num}
                      </span>
                      <div>
                        <span className="block font-display text-xs font-bold tracking-[0.14em] text-[#101828] uppercase">
                          {step.title}
                        </span>
                        <span className="mt-0.5 block text-sm text-[#475467]">
                          {step.description}
                        </span>
                      </div>
                    </div>

                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#FFC800] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: dark navy video preview card */}
          <div className="group relative overflow-hidden rounded-[2rem] bg-[#101828] p-3 shadow-xl">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-[#1B2538]">
              <img
                src="/images/build-guide.jpg"
                alt="Build guide video preview"
                className="h-full w-full object-cover opacity-85 transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Play button */}
              <button
                type="button"
                onClick={() =>
                  onShowToast?.('Build guide videos are coming soon.')
                }
                aria-label="Play build guide preview"
                className="absolute top-1/2 left-1/2 flex h-18 w-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFC800] text-[#101828] shadow-xl transition-transform duration-300 ease-out hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                <CirclePlay className="h-8 w-8" aria-hidden="true" />
              </button>

              {/* Bottom-left overlay card */}
              <div className="absolute bottom-4 left-4 rounded-2xl bg-[#101828]/88 px-4 py-3 text-white backdrop-blur-md sm:max-w-sm">
                <p className="font-display text-[10px] font-bold tracking-[0.17em] text-[#FFC800] uppercase">
                  COMING SOON · STEP {activeStep.num} {activeStep.title}
                </p>
                <p className="mt-1 font-display text-base font-bold text-white">
                  Your build, one clear step at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
