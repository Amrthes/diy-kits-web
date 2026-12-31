import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Box,
  Cpu,
  Lightbulb,
  MessageSquare,
  PackageCheck,
  Wrench,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import {
  APPROACH_STEPS,
  DISCIPLINES,
  FEATURED_STEM_KITS,
  MARQUEE_ITEMS,
} from '../data/egrootsData';

const ANIMATED_STATS = [
  { num: '01', target: 1000, suffix: '+', label: 'Students Trained' },
  { num: '02', target: 25, suffix: '+', label: 'Schools Benefited' },
  { num: '03', target: 170, suffix: '+', label: 'National Robotics Champions' },
  { num: '04', target: 30, suffix: '+', label: 'Hackathons' },
];

function CountUpStat({ target, suffix }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const hasStarted = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          const duration = 1600;
          const startTime = performance.now();

          const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

function StepIcon({ type, active }) {
  const cls = `h-7 w-7 transition-colors duration-500 ${
    active ? 'text-[#8CE03B]' : 'text-[#8CE03B]/75'
  }`;
  switch (type) {
    case 'idea':
      return <Lightbulb className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case 'design':
      return <Box className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case 'prototype':
      return <Cpu className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case 'build':
      return <Wrench className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case 'test':
      return <Activity className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case 'product':
      return <PackageCheck className={cls} strokeWidth={1.7} aria-hidden="true" />;
    default:
      return <Lightbulb className={cls} strokeWidth={1.7} aria-hidden="true" />;
  }
}

function DisciplineCardBg({ theme }) {
  if (theme === 'pcb') {
    return (
      <svg
        viewBox="0 0 600 400"
        className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <pattern id="pcbGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M0 30h22l8-10h30M30 0v18l10 12v30" stroke="#B67B3E" strokeWidth="1.6" fill="none" />
            <circle cx="22" cy="30" r="3" fill="#E3A85B" />
            <circle cx="40" cy="30" r="2.5" fill="#E3A85B" />
            <rect x="44" y="14" width="8" height="8" rx="1.5" fill="none" stroke="#E3A85B" strokeWidth="1.3" />
          </pattern>
        </defs>
        <rect width="600" height="400" fill="#23140D" />
        <rect width="600" height="400" fill="url(#pcbGrid)" />
      </svg>
    );
  }
  if (theme === 'cad') {
    return (
      <svg
        viewBox="0 0 600 400"
        className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
        aria-hidden="true"
      >
        <rect width="600" height="400" fill="#1C1411" />
        <g stroke="#74C427" strokeOpacity="0.55" fill="none">
          <path d="M120 320 L300 120 L480 320 Z" strokeWidth="2.2" />
          <path d="M210 320 L300 200 L390 320" strokeWidth="1.6" />
          <rect x="255" y="70" width="90" height="45" rx="6" strokeWidth="2" stroke="#F97316" strokeOpacity="0.75" />
          <line x1="80" y1="320" x2="520" y2="320" strokeWidth="1.5" />
        </g>
      </svg>
    );
  }
  if (theme === 'd2p') {
    return (
      <svg
        viewBox="0 0 600 400"
        className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
        aria-hidden="true"
      >
        <rect width="600" height="400" fill="#1E1815" />
        <g transform="rotate(-18 300 220)">
          <rect x="170" y="150" width="240" height="130" rx="8" fill="#1B4D2E" stroke="#65B724" strokeWidth="2" />
          <rect x="255" y="190" width="52" height="52" rx="4" fill="#111827" stroke="#9CA3AF" strokeWidth="1.5" />
          <circle cx="195" cy="175" r="5" fill="#FBBF24" />
          <circle cx="385" cy="255" r="5" fill="#FBBF24" />
        </g>
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 600 400"
      className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
      aria-hidden="true"
    >
      <rect width="600" height="400" fill="#2A1C15" />
      <circle cx="430" cy="140" r="115" fill="#56A61D" fillOpacity="0.22" />
      <circle cx="200" cy="240" r="90" fill="#F97316" fillOpacity="0.2" />
      <path d="M100 290 Q300 170 500 260" stroke="#8CE03B" strokeOpacity="0.45" strokeWidth="2.2" fill="none" />
    </svg>
  );
}

export default function EgrootsHome() {
  const [activeStep, setActiveStep] = useState(0);
  const [isStepPaused, setIsStepPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Gentle auto-advance for the 6-step Design to Product timeline
  useEffect(() => {
    if (isStepPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % APPROACH_STEPS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isStepPaused]);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: normX, y: normY });
  };

  const handleHeroMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className="animate-page-enter">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-white pt-10 pb-20 sm:pt-14 sm:pb-24">
        {/* Subtle Circuit Trace Lines */}
        <svg
          viewBox="0 0 1440 700"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          aria-hidden="true"
        >
          <g stroke="#DCE8D0" strokeWidth="1.2" fill="none">
            <path d="M0 440 H150 L210 500 H420" />
            <path d="M0 520 H110 L170 580 H560 L610 530" />
            <path d="M240 650 V560 L300 500" />
            <path d="M460 120 V260 L520 320 H660" />
            <circle cx="150" cy="440" r="3.5" fill="#DCE8D0" />
            <circle cx="420" cy="500" r="3.5" fill="#DCE8D0" />
            <circle cx="520" cy="320" r="3.5" fill="#DCE8D0" />
            <circle cx="610" cy="530" r="3.5" fill="#DCE8D0" />
          </g>
        </svg>

        <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#65B724]" />
                <span>Engineering · Robotics · STEM · Product Design</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-5 font-display text-[52px] font-black leading-[0.95] tracking-[-0.03em] text-[#23140D] sm:text-[70px] lg:text-[84px]">
                Engineering
                <br />
                <span className="text-[#65B724]">Ideas.</span>
                <br />
                Building
                <br />
                <span className="text-[#65B724]">Innovations.</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-lg text-lg font-medium leading-relaxed text-[#4A403A] sm:text-xl">
                Empowering the next generation of innovators through engineering
                design, robotics, STEM education and hands-on technology
                development.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#56A61D] px-7 py-4 text-sm font-bold text-white shadow-md shadow-[#56A61D]/20 transition-all hover:-translate-y-0.5 hover:bg-[#488E16]"
                >
                  <span>Explore Our Solutions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#23140D]/15 bg-white px-7 py-4 text-sm font-bold text-[#23140D] transition-all hover:-translate-y-0.5 hover:border-[#23140D]/35 hover:bg-[#F2F7EB]/50"
                >
                  <span>Start Your Project</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Fanned Kit Showcase with Rotating Dotted Orbit + 3D Mouse Tilt */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            <Reveal delay={180} className="relative w-full max-w-[540px]">
              <div
                onMouseMove={handleHeroMouseMove}
                onMouseLeave={handleHeroMouseLeave}
                style={{
                  transform: `perspective(1100px) rotateX(${(-tilt.y * 9).toFixed(
                    2
                  )}deg) rotateY(${(tilt.x * 11).toFixed(2)}deg)`,
                  transformStyle: 'preserve-3d',
                }}
                className="relative mx-auto aspect-square w-full max-w-[490px] p-6 transition-transform duration-200 ease-out"
              >
                {/* Dynamically Rotating Dotted Outer Orbit Ring */}
                <svg
                  viewBox="0 0 400 400"
                  className="pointer-events-none absolute inset-0 h-full w-full animate-[spin_42s_linear_infinite]"
                  aria-hidden="true"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="192"
                    fill="none"
                    stroke="#A3C784"
                    strokeWidth="2.2"
                    strokeDasharray="2 12"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Counter-Rotating Inner Subtle Ring */}
                <svg
                  viewBox="0 0 400 400"
                  className="pointer-events-none absolute inset-8 h-[calc(100%-4rem)] w-[calc(100%-4rem)] animate-[spin_60s_linear_infinite_reverse]"
                  aria-hidden="true"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="190"
                    fill="none"
                    stroke="#DCE8D0"
                    strokeWidth="1.2"
                    strokeDasharray="28 18"
                  />
                </svg>

                {/* Top-left card: DIY Bipedal Robot */}
                <Link
                  to="/products/bipedal-robot"
                  style={{
                    transform: `translate3d(${(tilt.x * -10).toFixed(1)}px, ${(
                      tilt.y * -10
                    ).toFixed(1)}px, 24px) rotate(-6deg)`,
                  }}
                  className="group absolute top-10 left-0 z-10 w-[44%] rounded-2xl border border-[#23140D]/10 bg-white p-2 shadow-xl transition-transform duration-300 hover:z-30 hover:scale-105"
                >
                  <img
                    src="/images/kit-bipedal-robot.webp"
                    alt="DIY Bipedal Robot STEM Kit"
                    className="h-auto w-full rounded-xl object-contain"
                  />
                </Link>

                {/* Top-right card: Two Wheel Tanker */}
                <Link
                  to="/products/two-wheel-tanker"
                  style={{
                    transform: `translate3d(${(tilt.x * 12).toFixed(1)}px, ${(
                      tilt.y * -8
                    ).toFixed(1)}px, 32px) rotate(6deg)`,
                  }}
                  className="group absolute top-4 right-0 z-10 w-[44%] rounded-2xl border border-[#23140D]/10 bg-white p-2 shadow-xl transition-transform duration-300 hover:z-30 hover:scale-105"
                >
                  <img
                    src="/images/kit-two-wheel-tanker.webp"
                    alt="Two Wheel Tanker STEM Kit"
                    className="h-auto w-full rounded-xl object-contain"
                  />
                </Link>

                {/* Center-front card: Quad Leg Walker */}
                <Link
                  to="/products/quad-leg-walker"
                  style={{
                    transform: `translate3d(${(tilt.x * 16).toFixed(1)}px, ${(
                      tilt.y * 14
                    ).toFixed(1)}px, 60px)`,
                  }}
                  className="group relative z-20 mx-auto mt-16 block w-[58%] rounded-2xl border border-[#23140D]/12 bg-white p-2.5 shadow-2xl transition-transform duration-300 hover:scale-105"
                >
                  <img
                    src="/images/kit-quad-leg-walker.webp"
                    alt="Quad Leg Walker STEM Kit"
                    className="h-auto w-full rounded-xl object-contain"
                  />
                </Link>

                {/* Floating Dark Badge */}
                <div
                  style={{
                    transform: `translate3d(${(tilt.x * 20).toFixed(1)}px, ${(
                      tilt.y * 18
                    ).toFixed(1)}px, 80px)`,
                  }}
                  className="absolute bottom-6 left-4 z-30 rounded-2xl bg-[#23140D] px-5 py-3 text-white shadow-xl transition-transform duration-300 sm:left-6"
                >
                  <div className="text-[10px] font-bold tracking-[0.18em] text-[#74C427] uppercase">
                    Designed In-House
                  </div>
                  <div className="mt-0.5 font-display text-base font-extrabold">
                    8 STEM DIY Kits
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. BIGGER MARQUEE TICKER BAR */}
      <section className="overflow-hidden bg-[#23140D] py-6 text-white sm:py-8">
        <div className="animate-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <div key={idx} className="flex items-center">
                <span
                  className={`mx-7 font-display text-2xl font-black tracking-tight whitespace-nowrap sm:text-4xl ${
                    item.outlined ? 'text-outline-green' : 'text-white'
                  }`}
                >
                  {item.label}
                </span>
                <span
                  className="h-2.5 w-2.5 rotate-45 bg-[#65B724]"
                  aria-hidden="true"
                />
              </div>
            )
          )}
        </div>
      </section>

      {/* 3. MEASURED IMPACT SECTION (Numbers count up from 0) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
              Measured Impact
            </div>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-black leading-[1.03] tracking-[-0.025em] text-[#23140D] sm:text-5xl lg:text-[54px]">
              Numbers built on the workbench, not in a classroom.
            </h2>
          </Reveal>

          <div className="mt-12 grid divide-y divide-[#23140D]/10 border-t border-[#23140D]/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {ANIMATED_STATS.map((stat, idx) => (
              <Reveal
                key={stat.num}
                delay={idx * 90}
                className="px-0 py-8 sm:px-6 lg:first:pl-0"
              >
                <div className="font-mono text-xs font-bold text-[#56A61D]">
                  [{stat.num}]
                </div>
                <div className="mt-3 font-display text-5xl font-black tracking-tight text-[#65B724] sm:text-6xl">
                  <CountUpStat target={stat.target} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-base font-bold text-[#23140D]">
                  {stat.label}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO SECTION (Asymmetric 7/5 & 5/7 Bento Grid) */}
      <section className="bg-[#F2F7EB] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
                What We Do
              </div>
              <h2 className="mt-3 font-display text-4xl font-black leading-[1.03] tracking-[-0.025em] text-[#23140D] sm:text-5xl lg:text-[52px]">
                Four disciplines.
                <br />
                <span className="text-[#65B724]">One engineering partner.</span>
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <p className="max-w-md text-sm font-medium leading-relaxed text-[#4A403A] sm:text-base">
                From the first circuit to the final product, and from the first
                robot a student builds to a full school lab.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {DISCIPLINES.map((item, idx) => {
              const spanClass =
                idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <Reveal key={item.code} delay={idx * 100} className={spanClass}>
                  <Link
                    to="/services"
                    className="group relative flex min-h-[310px] flex-col justify-between overflow-hidden rounded-3xl bg-[#23140D] p-7 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  >
                    <DisciplineCardBg theme={item.theme} />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="rounded-full bg-white/95 px-3.5 py-1 font-mono text-[11px] font-bold text-[#23140D]">
                        {item.code}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#74C427] text-[#23140D] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="relative z-10 mt-16">
                      <h3 className="font-display text-2xl font-black tracking-tight sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 max-w-md text-sm font-medium leading-relaxed text-white/85 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. OUR APPROACH · DESIGN TO PRODUCT (Warm Espresso Brown + Smooth Transition) */}
      <section
        onMouseEnter={() => setIsStepPaused(true)}
        onMouseLeave={() => setIsStepPaused(false)}
        className="bg-[#2B1910] py-20 text-white sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <div className="text-[11px] font-bold tracking-[0.2em] text-[#8CE03B] uppercase">
                Our Approach · Design to Product
              </div>
              <h2 className="mt-3 font-display text-4xl font-black leading-[1.03] tracking-[-0.025em] sm:text-5xl lg:text-[52px]">
                From a spark of an idea
                <br />
                <span className="text-[#8CE03B]">to a product in hand.</span>
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <p className="font-mono text-xs font-semibold tracking-wider text-white/75 uppercase">
                IDEA → DESIGN → PROTOTYPE → BUILD → TEST → PRODUCT
              </p>
            </Reveal>
          </div>

          {/* Smooth Sliding Progress Line with Active Dot */}
          <div className="relative mt-12 mb-6 hidden h-0.5 bg-[#5C3A28] lg:block">
            <div
              className="h-full bg-[#8CE03B] transition-all duration-700 ease-out"
              style={{
                width: `calc(${(activeStep / 6) * 100}% + ${100 / 12}%)`,
              }}
            />
            <div
              className="absolute -top-1.5 h-3.5 w-3.5 rounded-full bg-[#8CE03B] shadow-[0_0_16px_4px_rgba(140,224,59,0.7)] transition-all duration-700 ease-out"
              style={{
                left: `calc(${(activeStep / 6) * 100}% + ${100 / 12}%)`,
                transform: 'translateX(-50%)',
              }}
            />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-4 lg:grid-cols-6">
            {APPROACH_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <Reveal key={step.num} delay={idx * 70}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    className={`flex h-full w-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-700 ease-out ${
                      isActive
                        ? '-translate-y-1.5 border-[#8CE03B] bg-[#593522] shadow-xl shadow-black/35'
                        : 'border-white/10 bg-[#362015]/70 hover:-translate-y-0.5 hover:border-[#8CE03B]/45 hover:bg-[#46291B]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-xs font-bold transition-colors duration-500 ${
                            isActive ? 'text-[#8CE03B]' : 'text-[#8CE03B]/70'
                          }`}
                        >
                          {step.num}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full transition-colors duration-500 ${
                            isActive ? 'bg-[#8CE03B]' : 'bg-white/25'
                          }`}
                        />
                      </div>

                      <div className="mt-6">
                        <StepIcon type={step.icon} active={isActive} />
                      </div>

                      <h3 className="mt-5 font-display text-lg font-black tracking-wide uppercase">
                        {step.title}
                      </h3>
                      <p
                        className={`mt-2 text-xs leading-relaxed transition-colors duration-500 ${
                          isActive ? 'text-white/95' : 'text-white/70'
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ABOUT E-GROOTS (With 5th Uploaded Workbench Image) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative">
                <img
                  src="/images/about-egroots.jpg"
                  alt="Students engineering robotics projects at E-GROOTS"
                  className="h-[380px] w-full rounded-3xl object-cover shadow-xl sm:h-[430px]"
                />
                <div className="absolute -right-3 -bottom-4 rounded-2xl bg-[#74C427] px-6 py-3.5 font-display text-lg font-black text-[#23140D] shadow-lg">
                  Learn by doing
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
                About E-GROOTS
              </div>
              <h2 className="mt-3 font-display text-4xl font-black leading-[1.03] tracking-[-0.025em] text-[#23140D] sm:text-5xl lg:text-[52px]">
                Engineering the Future
                <br />
                <span className="text-[#65B724]">Through Innovation</span>
                <br />
                and Education.
              </h2>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#4A403A] sm:text-lg">
                E-GROOTS is focused on bridging the gap between theoretical
                knowledge and practical engineering. We bring together
                engineering design, product development and experiential STEM
                education to help students, educators, startups and innovators
                transform ideas into real-world solutions.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <Link
                to="/about"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#23140D]/15 bg-white px-7 py-3.5 text-sm font-bold text-[#23140D] transition-all hover:-translate-y-0.5 hover:border-[#56A61D] hover:bg-[#F2F7EB]"
              >
                <span>More about us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. STEM DIY KITS */}
      <section className="bg-[#F2F7EB] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <Reveal>
              <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
                STEM DIY Kits
              </div>
              <h2 className="mt-3 font-display text-4xl font-black leading-[1.03] tracking-[-0.025em] text-[#23140D] sm:text-5xl lg:text-[52px]">
                Kits that walk, jump,
                <br />
                <span className="text-[#65B724]">crawl and fly.</span>
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#56A61D] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#488E16]"
              >
                <span>Explore All STEM Kits</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_STEM_KITS.map((kit, idx) => (
              <Reveal key={kit.slug} delay={idx * 90}>
                <div className="group relative h-full">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 rounded-[32px] bg-[radial-gradient(circle_at_center,rgba(101,183,36,0.34)_0%,rgba(101,183,36,0.14)_45%,transparent_75%)] opacity-0 blur-xl transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <article className="relative flex h-full flex-col justify-between rounded-3xl border border-[#23140D]/8 bg-white p-4 shadow-sm transition-all duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.02] group-hover:border-[#65B724]/55 group-hover:shadow-[0_22px_50px_-12px_rgba(86,166,29,0.35)]">
                    <div>
                      <Link
                        to={`/products/${kit.slug}`}
                        className="block overflow-hidden rounded-2xl bg-[#F9FBF7]"
                      >
                        <img
                          src={kit.image}
                          alt={kit.name}
                          className="h-56 w-full object-contain transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                      </Link>

                    <h3 className="mt-4 font-display text-xl font-black text-[#23140D]">
                      {kit.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C534E]">
                      {kit.description}
                    </p>

                    <div className="mt-4">
                      <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#56A61D] uppercase">
                        You Will Learn
                      </div>
                      <ul className="mt-2 space-y-1 text-xs text-[#23140D]/85">
                        {kit.learn.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#65B724]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {kit.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#E8F4DC] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#3C7C10]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2 pt-2">
                    <Link
                      to={`/products/${kit.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#23140D] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#56A61D]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                      <Link
                        to={`/contact?service=${encodeURIComponent(
                          'STEM DIY Kits'
                        )}&product=${encodeURIComponent(kit.name)}`}
                        className="inline-flex items-center justify-center gap-1 rounded-full border border-[#23140D]/15 px-3.5 py-2 text-xs font-bold text-[#23140D] transition-colors hover:border-[#56A61D] hover:bg-[#F2F7EB]"
                      >
                        <MessageSquare className="h-3 w-3" aria-hidden="true" />
                        <span>Enquire</span>
                      </Link>
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA BANNER SECTION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#2F6F16] px-8 py-12 text-white shadow-xl sm:flex-row sm:items-center sm:px-12">
              <h2 className="max-w-xl font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
                Have an Idea?{' '}
                <span className="text-[#23140D]">Let&apos;s Engineer It.</span>
              </h2>

              <div className="flex flex-col gap-3 sm:items-end">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#23140D] px-7 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-black"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/20"
                >
                  Explore All STEM Kits
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
