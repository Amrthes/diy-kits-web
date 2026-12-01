import { useState } from 'react';
import { ArrowRight, BookOpen, Lightbulb, Search, Wrench } from 'lucide-react';
import Reveal from './Reveal';

const MOMENTS = [
  {
    id: 'build',
    title: 'BUILD',
    short: 'Assemble your own creations.',
    detail:
      'Every kit starts as a set of parts. Snap, screw and assemble them into a working robot, one step at a time.',
    accent: '#FF5A0A',
    washBg: 'rgba(255, 90, 10, 0.06)',
    iconBg: 'bg-[#FF5A0A] text-white',
    icon: Wrench,
  },
  {
    id: 'learn',
    title: 'LEARN',
    short: 'Discover how technology works.',
    detail:
      'See how motors, gears, circuits and sensors really work by building them with your own hands.',
    accent: '#FFC800',
    washBg: 'rgba(255, 200, 0, 0.10)',
    iconBg: 'bg-[#FFC800] text-[#101828]',
    icon: BookOpen,
  },
  {
    id: 'explore',
    title: 'EXPLORE',
    short: 'Experiment with ideas.',
    detail:
      'Change a part, test a new idea and see what happens. Experimenting is how makers learn.',
    accent: '#E5242B',
    washBg: 'rgba(229, 36, 43, 0.06)',
    iconBg: 'bg-[#E5242B] text-white',
    icon: Search,
  },
  {
    id: 'innovate',
    title: 'INNOVATE',
    short: 'Create something of your own.',
    detail:
      'Once it works, make it yours. Modify the design and invent something new.',
    accent: '#101828',
    washBg: 'rgba(16, 24, 40, 0.06)',
    iconBg: 'bg-[#101828] text-white',
    icon: Lightbulb,
  },
];

export default function LearningCards() {
  const [activeId, setActiveId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);

  const activeMoment = MOMENTS.find((m) => m.id === activeId) || null;

  const handleToggle = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('diy-kits');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      aria-labelledby="learning-cards-heading"
      className="bg-white py-16 sm:py-24"
    >
      <Reveal className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xs font-semibold tracking-[0.16em] text-[#FF5A0A] uppercase">
              EXPLORE THE LEARNING EXPERIENCE
            </p>
            <h2
              id="learning-cards-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl lg:text-[42px]"
            >
              From curiosity to capability<span className="text-[#FF5A0A]">.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-relaxed text-[#475467] sm:text-right">
            Four simple moments. A whole new way to see the world.
          </p>
        </div>

        {/* Four cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MOMENTS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            const isHovered = hoveredId === item.id;
            const highlighted = isActive || isHovered;

            return (
              <button
                key={item.id}
                type="button"
                aria-expanded={isActive}
                aria-controls="learning-detail-panel"
                onClick={() => handleToggle(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  borderColor: highlighted ? item.accent : 'rgba(16, 24, 40, 0.1)',
                  backgroundColor: highlighted ? item.washBg : '#FFFFFF',
                }}
                className={`group flex flex-col items-start rounded-3xl border p-6 text-left transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A] focus-visible:ring-offset-2 ${
                  highlighted
                    ? '-translate-y-2 shadow-[0_20px_40px_-14px_rgba(16,24,40,0.16)]'
                    : 'shadow-xs'
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 ease-out ${
                    item.iconBg
                  } ${
                    highlighted
                      ? 'scale-110 -rotate-6'
                      : 'group-hover:scale-110 group-hover:-rotate-6'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-lg font-bold tracking-wide text-[#101828] uppercase">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-[#475467]">
                  {item.short}
                </p>

                <div className="mt-6 flex items-center pt-1">
                  <ArrowRight
                    style={{
                      color: highlighted ? item.accent : '#FF5A0A',
                    }}
                    className={`h-5 w-5 transition-transform duration-300 ease-out ${
                      highlighted ? 'translate-x-1.5' : 'group-hover:translate-x-1.5'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Expandable detail panel */}
        <div
          id="learning-detail-panel"
          className={`grid transition-all duration-300 ease-out ${
            activeMoment
              ? 'mt-6 grid-rows-[1fr] opacity-100'
              : 'mt-0 grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            {activeMoment && (
              <div
                style={{
                  borderColor: activeMoment.accent,
                  backgroundColor: activeMoment.washBg,
                }}
                className="flex flex-col justify-between gap-4 rounded-3xl border-2 p-6 sm:flex-row sm:items-center sm:p-7"
              >
                <div className="max-w-2xl">
                  <span
                    style={{ color: activeMoment.accent }}
                    className="font-display text-xs font-bold tracking-[0.16em] uppercase"
                  >
                    {activeMoment.title}
                  </span>
                  <p className="mt-1.5 text-base leading-relaxed text-[#101828]">
                    {activeMoment.detail}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={scrollToCatalog}
                  style={{ backgroundColor: activeMoment.accent }}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 font-display text-sm font-bold shadow-sm transition-transform hover:scale-105 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828] ${
                    activeMoment.id === 'learn'
                      ? 'text-[#101828]'
                      : 'text-white'
                  }`}
                >
                  <span>Browse kits</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
