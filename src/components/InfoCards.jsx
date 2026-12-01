import { CheckCircle2, PlayCircle, Sparkles } from 'lucide-react';
import { DEFAULT_KIT_INFO } from '../data/kits';

export default function InfoCards({ kit }) {
  const exploreText = kit?.info?.explore || DEFAULT_KIT_INFO.explore;
  const insideText = kit?.info?.inside || DEFAULT_KIT_INFO.inside;
  const guideText = kit?.info?.guide || DEFAULT_KIT_INFO.guide;

  return (
    <section aria-label="Kit highlights" className="my-12 sm:my-16">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* Dark navy card */}
        <div className="rounded-[24px] bg-[#101828] p-6 text-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#FFC800]">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-lg font-bold">
            What you&apos;ll explore
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            {exploreText}
          </p>
        </div>

        {/* White bordered card */}
        <div className="rounded-[24px] border border-[#101828]/10 bg-white p-6 text-[#101828] shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF5A0A]/10 text-[#FF5A0A]">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-lg font-bold">What&apos;s inside</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475467]">
            {insideText}
          </p>
        </div>

        {/* Yellow card */}
        <div className="rounded-[24px] bg-[#FFC800] p-6 text-[#101828] shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#101828]/10 text-[#101828]">
            <PlayCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-lg font-bold">Build guide</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#101828]/85">
            {guideText}
          </p>
        </div>
      </div>
    </section>
  );
}
