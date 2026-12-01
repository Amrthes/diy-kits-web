export default function Hero({ visibleCount }) {
  return (
    <section id="top" className="pt-8 pb-6 sm:pt-12 sm:pb-8">
      <div className="mb-3 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#FF5A0A]" aria-hidden="true" />
        <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#FF5A0A] uppercase">
          01 / STEM DIY ROBOT KITS
        </span>
      </div>

      <h1 className="font-display text-4xl font-bold tracking-tight text-[#101828] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
        Build your own robot<span className="text-[#FF5A0A]">.</span>
      </h1>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-xl text-base leading-relaxed text-[#475467] sm:text-[17px]">
          Every kit is an adventure. From moving robots to mechanical creations,
          explore engineering by building it yourself.
        </p>

        <div className="flex shrink-0 items-center gap-3 self-start sm:self-auto">
          <span
            aria-live="polite"
            className="inline-flex items-center rounded-full bg-[#FFC800] px-3.5 py-1.5 font-display text-sm font-bold text-[#101828] shadow-xs"
          >
            {visibleCount} {visibleCount === 1 ? 'kit' : 'kits'}
          </span>
          <span className="text-sm font-medium text-[#101828]/80">
            For young makers 8+
          </span>
        </div>
      </div>
    </section>
  );
}
