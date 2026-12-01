import { Lightbulb } from 'lucide-react';
import Reveal from './Reveal';

const REASONS = [
  {
    num: '01',
    title: 'Build it yourself',
    description:
      'Assemble real robotic structures and feel the satisfaction of making something move.',
    variant: 'navy',
  },
  {
    num: '02',
    title: 'Learn by doing',
    description:
      'Move beyond textbooks with mechanics, electronics and engineering you can touch.',
    variant: 'white',
  },
  {
    num: '03',
    title: 'Creative thinking',
    description:
      'Explore, modify and create an idea that is uniquely yours.',
    variant: 'white',
  },
  {
    num: '04',
    title: 'Engineering made fun',
    description:
      'Make big concepts approachable through joyful, starter-friendly challenges.',
    variant: 'orange',
  },
  {
    num: '05',
    title: 'Starter-friendly',
    description:
      'Clear, tactile builds that invite young makers to begin without fear.',
    variant: 'white',
  },
  {
    num: '06',
    title: 'Explore without limits',
    description:
      'Build, rebuild, experiment and discover a new possibility each time.',
    variant: 'white',
  },
];

export default function WhyBehind() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-behind-heading"
      className="bg-[#FFF8EE] py-16 sm:py-24"
    >
      <Reveal className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-[#FF5A0A]"
                aria-hidden="true"
              />
              <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#FF5A0A] uppercase">
                WHY BEHIND ROBOTICS?
              </span>
            </div>

            <h2
              id="why-behind-heading"
              className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              <span className="block text-[#101828]">More than a kit.</span>
              <span className="mt-1 block text-[#FF5A0A]">
                A hands-on experience.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#475467] sm:text-base">
              The best way to understand technology is to experience it. Our
              builds turn complex ideas into something you can hold, move and
              make your own.
            </p>

            <div className="mt-8 rounded-3xl bg-[#FFC800] p-6 text-[#101828] shadow-xs">
              <Lightbulb className="h-6 w-6" aria-hidden="true" />
              <p className="mt-5 font-display text-xl font-bold">
                Make the idea tangible.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#101828]/80">
                A little tinkering today can become a lifelong love of
                engineering.
              </p>
            </div>
          </div>

          {/* Right: 2x3 grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {REASONS.map((card) => {
              const cardStyles =
                card.variant === 'navy'
                  ? 'bg-[#101828] text-white shadow-md'
                  : card.variant === 'orange'
                    ? 'bg-[#FF5A0A] text-white shadow-md'
                    : 'border border-[#101828]/8 bg-white text-[#101828] shadow-xs';

              const numColor =
                card.variant === 'white' ? 'text-[#FF5A0A]' : 'text-[#FFC800]';

              const descColor =
                card.variant === 'white' ? 'text-[#475467]' : 'text-white/80';

              return (
                <div
                  key={card.num}
                  className={`rounded-3xl p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl ${cardStyles}`}
                >
                  <span
                    className={`font-display text-xs font-bold tracking-[0.14em] ${numColor}`}
                  >
                    {card.num}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold">
                    {card.title}
                  </h3>
                  <p className={`mt-2.5 text-sm leading-relaxed ${descColor}`}>
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
