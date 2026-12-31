import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Facebook,
  GraduationCap,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Printer,
  Search,
  Send,
  Sparkles,
  Target,
  Trophy,
  Wifi,
  Wrench,
  Youtube,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import {
  ALL_STEM_PRODUCTS,
  APPROACH_STEPS,
  DISCIPLINES,
  PROJECTS_ACHIEVEMENTS,
} from '../data/egrootsData';
import { WHATSAPP_NUMBER } from '../config';

const ABOUT_STATS = [
  { num: '01', target: 1000, suffix: '+', label: 'Students Trained' },
  { num: '02', target: 25, suffix: '+', label: 'Schools Benefited' },
  { num: '03', target: 170, suffix: '+', label: 'National Robotics Champions' },
  { num: '04', target: 30, suffix: '+', label: 'Hackathons' },
];

function CountUpNumber({ target, suffix }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1500;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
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

function PageBanner({ eyebrow, title, accent, subtitle }) {
  return (
    <section className="border-b border-[#23140D]/8 bg-[#F2F7EB] py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#65B724]" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-black leading-[0.98] tracking-[-0.025em] text-[#23140D] sm:text-5xl lg:text-6xl">
            {title}{' '}
            {accent && <span className="text-[#65B724]">{accent}</span>}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-[#4A403A]">
              {subtitle}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function CtaStrip() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#2F6F16] px-8 py-12 text-white shadow-xl sm:flex-row sm:items-center sm:px-12">
            <h2 className="max-w-xl font-display text-3xl font-black leading-[1.05] tracking-tight sm:text-5xl">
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
  );
}

export function AboutPage() {
  const principles = [
    { num: '01', text: 'Learning by doing' },
    { num: '02', text: 'Engineering by experimentation' },
    { num: '03', text: 'Innovation through practical implementation' },
  ];

  return (
    <div className="animate-page-enter">
      {/* Hero Banner with Circuit Traces */}
      <section className="relative overflow-hidden border-b border-[#23140D]/8 bg-[#F2F7EB] py-16 sm:py-24">
        <svg
          viewBox="0 0 1200 340"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          aria-hidden="true"
        >
          <g stroke="#C7D8B6" strokeWidth="1.2" fill="none">
            <path d="M720 40 V120 L780 180 H1100" />
            <path d="M640 160 H880 L940 100 H1200" />
            <path d="M980 280 V220 L1040 180" />
            <circle cx="780" cy="180" r="3.5" fill="#C7D8B6" />
            <circle cx="940" cy="100" r="3.5" fill="#C7D8B6" />
            <circle cx="1040" cy="180" r="3.5" fill="#C7D8B6" />
          </g>
        </svg>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
              About Us
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-black leading-[1.0] tracking-[-0.025em] text-[#23140D] sm:text-5xl lg:text-[60px]">
              Engineering the Future
              <br />
              Through{' '}
              <span className="text-[#65B724]">Innovation and Education.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Main Story + 3 Principles */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="/images/about-stem-kids.jpg"
                  alt="Students building robotics kits with E-GROOTS"
                  className="h-[420px] w-full object-cover sm:h-[460px]"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <h2 className="font-display text-2xl font-black leading-[1.2] tracking-tight text-[#23140D] sm:text-3xl">
                E-GROOTS is focused on bridging the gap between theoretical
                knowledge and practical engineering.
              </h2>

              <div className="mt-6 space-y-4 text-sm font-medium leading-relaxed text-[#4A403A] sm:text-base">
                <p>
                  We bring together engineering design, product development and
                  experiential STEM education to help students, educators,
                  startups and innovators transform ideas into real-world
                  solutions.
                </p>
                <p>
                  From designing custom electronic circuits and mechanical
                  components to developing educational robotics kits and
                  establishing STEM learning environments, E-GROOTS provides
                  end-to-end technical support.
                </p>
                <p>
                  Our approach is based on learning by doing, engineering by
                  experimentation and innovation through practical
                  implementation.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {principles.map((p, idx) => (
                  <Reveal key={p.num} delay={140 + idx * 70}>
                    <div className="h-full rounded-2xl bg-[#F2F7EB] p-5">
                      <div className="font-mono text-xs font-bold text-[#56A61D]">
                        {p.num}
                      </div>
                      <div className="mt-2 font-display text-sm font-extrabold leading-snug text-[#23140D]">
                        {p.text}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Mission & Our Vision */}
      <section className="bg-[#F2F7EB] py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-[#23140D] p-8 text-white shadow-lg sm:p-10">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#74C427] text-[#23140D]">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-black sm:text-3xl">
                  Our Mission
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                  To make engineering and technology accessible through
                  affordable innovation, practical education and real-world
                  product development.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#23140D]/8 bg-white p-8 text-[#23140D] shadow-sm sm:p-10">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3C7C10] text-white">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-black sm:text-3xl">
                  Our Vision
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A403A] sm:text-base">
                  To build an ecosystem where every learner, institution and
                  innovator has the opportunity to explore, design, experiment
                  and create technology.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Measured Impact */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
              Measured Impact
            </div>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-black leading-[1.03] tracking-[-0.025em] text-[#23140D] sm:text-5xl">
              Numbers built on the workbench, not in a classroom.
            </h2>
          </Reveal>

          <div className="mt-12 grid divide-y divide-[#23140D]/10 border-t border-[#23140D]/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {ABOUT_STATS.map((stat, idx) => (
              <Reveal
                key={stat.num}
                delay={idx * 90}
                className="px-0 py-8 sm:px-6 lg:first:pl-0"
              >
                <div className="font-mono text-xs font-bold text-[#56A61D]">
                  [{stat.num}]
                </div>
                <div className="mt-3 font-display text-5xl font-black tracking-tight text-[#65B724] sm:text-6xl">
                  <CountUpNumber target={stat.target} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-base font-bold text-[#23140D]">
                  {stat.label}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip />
    </div>
  );
}

export function ServicesPage() {
  const [activeStep, setActiveStep] = useState(0);

  const serviceATasks = [
    'Electronic circuit design',
    'Schematic development',
    'PCB layout designing',
    'Component selection',
    'Single-layer and multilayer PCB design',
    'Embedded hardware integration',
    'Prototype PCB development',
    'Design validation and testing',
  ];

  const serviceBTasks = [
    'Mechanical CAD modelling',
    'Product enclosure design',
    'Functional component modelling',
    'Robotics chassis design',
    '3D-print-ready STL development',
    'Design optimization',
    'Assembly and fitment design',
  ];

  const serviceCSteps = [
    { num: '01', title: 'Idea Discussion' },
    { num: '02', title: 'Concept Development' },
    { num: '03', title: 'Mechanical Design' },
    { num: '04', title: 'Electronic Design' },
    { num: '05', title: 'Prototype Development' },
    { num: '06', title: 'Assembly and Integration' },
    { num: '07', title: 'Testing and Validation' },
    { num: '08', title: 'Final Product' },
  ];

  const serviceDTasks = [
    'Arduino development',
    'ESP32 development',
    'IoT prototyping',
    'Sensor integration',
    'Motor control systems',
    'Embedded firmware development',
    'Robotics system integration',
    'Hardware troubleshooting',
  ];

  const scrollToService = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="animate-page-enter">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#23140D]/8 bg-[#F2F7EB] py-16 sm:py-24">
        <svg
          viewBox="0 0 1200 340"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          aria-hidden="true"
        >
          <g stroke="#C7D8B6" strokeWidth="1.2" fill="none">
            <path d="M720 40 V120 L780 180 H1100" />
            <path d="M640 160 H880 L940 100 H1200" />
            <path d="M980 280 V220 L1040 180" />
            <circle cx="780" cy="180" r="3.5" fill="#C7D8B6" />
            <circle cx="940" cy="100" r="3.5" fill="#C7D8B6" />
            <circle cx="1040" cy="180" r="3.5" fill="#C7D8B6" />
          </g>
        </svg>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
              Engineering Services
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-black leading-[1.0] tracking-[-0.025em] text-[#23140D] sm:text-5xl lg:text-[60px]">
              Circuits, CAD and code,
              <br />
              <span className="text-[#65B724]">engineered end-to-end.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#4A403A] sm:text-lg">
              Custom PCB design, 3D design, design-to-product development and
              embedded robotics, delivered by one technical team.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Quick-Jump Service Tabs */}
      <div className="sticky top-[64px] z-30 border-b border-[#23140D]/8 bg-white/95 py-3.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-2.5 px-4 sm:px-6 lg:px-8">
          {[
            { id: 'service-a', letter: 'A', label: 'Custom PCB Designing' },
            { id: 'service-b', letter: 'B', label: '3D Designing' },
            { id: 'service-c', letter: 'C', label: 'Design to Product' },
            { id: 'service-d', letter: 'D', label: 'Embedded Systems & Robotics' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => scrollToService(tab.id)}
              className="inline-flex items-center gap-2 rounded-full border border-[#23140D]/12 bg-white px-4 py-1.5 text-xs font-semibold text-[#23140D] transition-colors hover:border-[#56A61D] hover:bg-[#F2F7EB]"
            >
              <span className="font-mono text-[11px] font-bold text-[#56A61D]">
                {tab.letter}
              </span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* SERVICE A: Custom PCB Designing */}
      <section id="service-a" className="scroll-mt-32 bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="/images/service-pcb.jpg"
                  alt="Custom PCB Designing"
                  className="h-[420px] w-full object-cover"
                />
                <span className="absolute top-4 left-5 font-display text-5xl font-black text-white drop-shadow">
                  A
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
                Service A
              </div>
              <h2 className="mt-2 font-display text-3xl font-black text-[#23140D] sm:text-4xl">
                Custom PCB Designing
              </h2>
              <p className="mt-3 max-w-xl text-base font-medium leading-relaxed text-[#4A403A]">
                From schematic to a validated board, we design electronics that
                are built to work.
              </p>

              <div className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {serviceATasks.map((task) => (
                  <div
                    key={task}
                    className="flex items-center gap-2.5 border-b border-[#23140D]/8 pb-2.5 text-sm font-medium text-[#23140D]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#56A61D]"
                      aria-hidden="true"
                    />
                    <span>{task}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/contact?service=Custom%20PCB%20Designing"
                  className="inline-flex items-center gap-2 rounded-full bg-[#56A61D] px-6 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#488E16]"
                >
                  <span>Request PCB Design</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICE B: 3D Designing */}
      <section id="service-b" className="scroll-mt-32 bg-[#F2F7EB] py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <Reveal delay={80}>
              <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
                Service B
              </div>
              <h2 className="mt-2 font-display text-3xl font-black text-[#23140D] sm:text-4xl">
                3D Designing
              </h2>
              <p className="mt-3 max-w-xl text-base font-medium leading-relaxed text-[#4A403A]">
                Mechanical CAD that fits, moves and prints right the first time.
              </p>

              <div className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {serviceBTasks.map((task) => (
                  <div
                    key={task}
                    className="flex items-center gap-2.5 border-b border-[#23140D]/10 pb-2.5 text-sm font-medium text-[#23140D]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#56A61D]"
                      aria-hidden="true"
                    />
                    <span>{task}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/contact?service=3D%20Designing%20%26%20Engineering"
                  className="inline-flex items-center gap-2 rounded-full bg-[#56A61D] px-6 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#488E16]"
                >
                  <span>Start Your 3D Design</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="/images/service-3d.jpg"
                  alt="3D Designing and Prototyping"
                  className="h-[420px] w-full object-cover"
                />
                <span className="absolute top-4 left-5 font-display text-5xl font-black text-white drop-shadow">
                  B
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICE C: Design to Product */}
      <section id="service-c" className="scroll-mt-32 bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="/images/service-d2p.jpg"
                  alt="Design to Product hardware assembly"
                  className="h-[420px] w-full object-cover"
                />
                <span className="absolute top-4 left-5 font-display text-5xl font-black text-white drop-shadow">
                  C
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
                Service C
              </div>
              <h2 className="mt-2 font-display text-3xl font-black text-[#23140D] sm:text-4xl">
                Design to Product
              </h2>
              <p className="mt-3 max-w-xl text-base font-medium leading-relaxed text-[#4A403A]">
                An end-to-end product development service: one partner from the
                first sketch to the final product.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {serviceCSteps.map((step) => (
                  <div
                    key={step.num}
                    className="flex items-center gap-3 rounded-xl border border-[#23140D]/8 bg-[#F9FBF7] px-4 py-3 text-sm font-semibold text-[#23140D]"
                  >
                    <span className="font-mono text-xs font-bold text-[#56A61D]">
                      {step.num}
                    </span>
                    <span>{step.title}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/contact?service=Design%20to%20Product"
                  className="inline-flex items-center gap-2 rounded-full bg-[#56A61D] px-6 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#488E16]"
                >
                  <span>Develop Your Product</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICE D: Embedded Systems & Robotics */}
      <section id="service-d" className="scroll-mt-32 bg-[#F2F7EB] py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <Reveal delay={80}>
              <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
                Service D
              </div>
              <h2 className="mt-2 font-display text-3xl font-black text-[#23140D] sm:text-4xl">
                Embedded Systems &amp; Robotics
              </h2>
              <p className="mt-3 max-w-xl text-base font-medium leading-relaxed text-[#4A403A]">
                Firmware, sensors and motors brought together into systems that
                think and move.
              </p>

              <div className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {serviceDTasks.map((task) => (
                  <div
                    key={task}
                    className="flex items-center gap-2.5 border-b border-[#23140D]/10 pb-2.5 text-sm font-medium text-[#23140D]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#56A61D]"
                      aria-hidden="true"
                    />
                    <span>{task}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/contact?service=Embedded%20Systems%20%26%20Robotics"
                  className="inline-flex items-center gap-2 rounded-full bg-[#56A61D] px-6 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#488E16]"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="/images/service-embedded.jpg"
                  alt="Embedded Systems and Robotics hardware"
                  className="h-[420px] w-full object-cover"
                />
                <span className="absolute top-4 left-5 font-display text-5xl font-black text-white drop-shadow">
                  D
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Approach · Design to Product */}
      <section className="bg-[#2B1910] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <Reveal>
              <div className="text-[11px] font-bold tracking-[0.2em] text-[#8CE03B] uppercase">
                Our Approach · Design to Product
              </div>
              <h2 className="mt-3 font-display text-3xl font-black sm:text-4xl lg:text-5xl">
                From a spark of an idea
                <br />
                <span className="text-[#8CE03B]">to a product in hand.</span>
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="font-mono text-xs font-semibold tracking-wider text-white/75 uppercase">
                IDEA → DESIGN → PROTOTYPE → BUILD → TEST → PRODUCT
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {APPROACH_STEPS.map((s, idx) => {
              const active = activeStep === idx;
              return (
                <Reveal key={s.num} delay={idx * 70}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    className={`h-full w-full rounded-2xl border p-5 text-left transition-all duration-500 ${
                      active
                        ? '-translate-y-1 border-[#8CE03B] bg-[#56A61D] shadow-xl'
                        : 'border-white/10 bg-[#362015]/70 hover:border-[#8CE03B]/40'
                    }`}
                  >
                    <div
                      className={`font-mono text-xs font-bold ${
                        active ? 'text-white' : 'text-[#8CE03B]'
                      }`}
                    >
                      {s.num}
                    </div>
                    <div className="mt-3 font-display text-lg font-black">
                      {s.title}
                    </div>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        active ? 'text-white/95' : 'text-white/75'
                      }`}
                    >
                      {s.description}
                    </p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaStrip />
    </div>
  );
}

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All Kits');
  const categories = [
    'All Kits',
    'Robotics Kits',
    'Mechanical Kits',
    'Motion & Mechanism Kits',
    'Engineering Kits',
  ];

  const filtered = useMemo(() => {
    if (activeCategory === 'All Kits') return ALL_STEM_PRODUCTS;
    return ALL_STEM_PRODUCTS.filter((k) =>
      k.categories?.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <div className="animate-page-enter">
      {/* Hero Banner with Circuit Traces */}
      <section className="relative overflow-hidden border-b border-[#23140D]/8 bg-[#F2F7EB] py-16 sm:py-24">
        <svg
          viewBox="0 0 1200 340"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          aria-hidden="true"
        >
          <g stroke="#C7D8B6" strokeWidth="1.2" fill="none">
            <path d="M720 40 V120 L780 180 H1100" />
            <path d="M640 160 H880 L940 100 H1200" />
            <path d="M980 280 V220 L1040 180" />
            <circle cx="780" cy="180" r="3.5" fill="#C7D8B6" />
            <circle cx="940" cy="100" r="3.5" fill="#C7D8B6" />
            <circle cx="1040" cy="180" r="3.5" fill="#C7D8B6" />
          </g>
        </svg>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
              STEM Products · DIY Kits
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-black leading-[1.0] tracking-[-0.025em] text-[#23140D] sm:text-5xl lg:text-[60px]">
              Build it. Break it.{' '}
              <span className="text-[#65B724]">Understand it.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#4A403A] sm:text-lg">
              E-GROOTS STEM DIY kits turn mechanisms, motion and robotics into
              something students assemble with their own hands.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills + Kit Count */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-5 py-2 text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-[#3C7C10] text-white shadow-sm'
                        : 'bg-[#F2F7EB] text-[#23140D] hover:bg-[#E4F0D6]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="font-mono text-xs font-semibold text-[#5C534E]">
              {filtered.length} {filtered.length === 1 ? 'kit' : 'kits'}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((kit, idx) => (
              <Reveal key={kit.slug} delay={idx * 60}>
                <div className="group relative h-full">
                  {/* Shaded Green Smoke Glow on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 rounded-[32px] bg-[radial-gradient(circle_at_center,rgba(101,183,36,0.34)_0%,rgba(101,183,36,0.14)_45%,transparent_75%)] opacity-0 blur-xl transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />

                  <article className="relative flex h-full flex-col justify-between rounded-3xl border border-[#23140D]/10 bg-white p-4 shadow-sm transition-all duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.02] group-hover:border-[#65B724]/55 group-hover:shadow-[0_22px_50px_-12px_rgba(86,166,29,0.35)]">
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
                      <h2 className="mt-4 font-display text-xl font-black text-[#23140D]">
                        {kit.name}
                      </h2>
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
                            className="rounded-full bg-[#E8F4DC] px-2.5 py-0.5 text-[10px] font-bold text-[#3C7C10]"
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
                        className="inline-flex items-center justify-center rounded-full border border-[#23140D]/15 px-3.5 py-2 text-xs font-bold text-[#23140D] transition-colors hover:border-[#56A61D] hover:bg-[#F2F7EB]"
                      >
                        Enquire
                      </Link>
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip />
    </div>
  );
}

export function ProductDetailPage() {
  const { slug } = useParams();
  const product =
    ALL_STEM_PRODUCTS.find((p) => p.slug === slug) || ALL_STEM_PRODUCTS[0];

  return (
    <div className="animate-page-enter bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#56A61D] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to STEM Products</span>
          </Link>
        </Reveal>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="rounded-3xl border border-[#23140D]/10 bg-[#F9FBF7] p-6 shadow-sm">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-80 w-full object-contain"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <span className="inline-block rounded-full bg-[#E8F4DC] px-3.5 py-1 text-xs font-bold text-[#3C7C10]">
                STEM DIY Kit · Designed In-House
              </span>
              <h1 className="mt-3 font-display text-4xl font-black text-[#23140D] sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 text-base font-medium leading-relaxed text-[#4A403A] sm:text-lg">
                {product.description}
              </p>

              <div className="mt-6">
                <h2 className="font-mono text-xs font-bold tracking-wider text-[#56A61D] uppercase">
                  You Will Learn
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm font-medium text-[#23140D]">
                  {product.learn.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#56A61D]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={`/contact?service=${encodeURIComponent(
                    'STEM DIY Kits'
                  )}&product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#56A61D] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#488E16]"
                >
                  <span>Enquire for Kit / Bulk Orders</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/kit/${product.kitId}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#EA580C]"
                >
                  <span>Open in Behind Robotics</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

export function InstitutionsPage() {
  const labItems = [
    { num: '01', title: 'STEM lab planning and setup', dark: false },
    { num: '02', title: 'Robotics laboratory equipment', dark: false },
    { num: '03', title: 'Electronics learning kits', dark: false },
    { num: '04', title: '3D printing facilities', dark: false },
    { num: '05', title: 'DIY project-based learning', dark: false },
    { num: '06', title: 'STEM curriculum support', dark: false },
    { num: '07', title: 'Trainer and teacher orientation', dark: false },
    { num: '08', title: 'Laboratory activity planning', dark: false },
    { num: '09', title: 'Project demonstrations', dark: false },
    { num: '10', title: 'Ongoing technical assistance', dark: true },
  ];

  const trainingMarquee = [
    { label: 'Drone Technology', outlined: true },
    { label: 'Robotics and Automation', outlined: false },
    { label: 'Arduino and Embedded Systems', outlined: true },
    { label: 'PCB Designing', outlined: false },
    { label: '3D Designing and Printing', outlined: true },
    { label: 'ESP32 and IoT', outlined: false },
  ];

  const trainingTopics = [
    { icon: GraduationCap, title: 'Robotics and Automation', green: false },
    { icon: Cpu, title: 'Arduino and Embedded Systems', green: false },
    { icon: Wifi, title: 'ESP32 and IoT', green: false },
    { icon: Box, title: 'PCB Designing', green: false },
    { icon: Printer, title: '3D Designing and Printing', green: false },
    { icon: Plane, title: 'Drone Technology', green: false },
    { icon: Sparkles, title: 'Artificial Intelligence', green: false },
    { icon: Wrench, title: 'Electronics and Prototyping', green: false },
    { icon: Trophy, title: 'Innovation and Hackathon Preparation', green: true },
  ];

  const formats = [
    { code: 'F/01', title: 'School workshops' },
    { code: 'F/02', title: 'College technical workshops' },
    { code: 'F/03', title: 'Faculty development programs' },
    { code: 'F/04', title: 'Hands-on bootcamps' },
    { code: 'F/05', title: 'Project-based learning' },
    { code: 'F/06', title: 'Hackathon mentoring' },
    { code: 'F/07', title: 'Technical certification programs' },
  ];

  return (
    <div className="animate-page-enter">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#23140D]/8 bg-[#F2F7EB] py-16 sm:py-24">
        <svg
          viewBox="0 0 1200 340"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          aria-hidden="true"
        >
          <g stroke="#C7D8B6" strokeWidth="1.2" fill="none">
            <path d="M720 40 V120 L780 180 H1100" />
            <path d="M640 160 H880 L940 100 H1200" />
            <path d="M980 280 V220 L1040 180" />
            <circle cx="780" cy="180" r="3.5" fill="#C7D8B6" />
            <circle cx="940" cy="100" r="3.5" fill="#C7D8B6" />
            <circle cx="1040" cy="180" r="3.5" fill="#C7D8B6" />
          </g>
        </svg>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
              Institutional Solutions · School STEM Lab Support
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-black leading-[1.0] tracking-[-0.025em] text-[#23140D] sm:text-5xl lg:text-[60px]">
              Transform Your School Into an{' '}
              <span className="text-[#65B724]">Innovation Hub.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#4A403A] sm:text-lg">
              E-GROOTS supports educational institutions in developing practical
              STEM learning environments where students can explore robotics,
              electronics, engineering and emerging technologies.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Photo Bento Collage + What We Set Up */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="overflow-hidden rounded-3xl shadow-md lg:col-span-6">
                <img
                  src="/images/about-egroots.jpg"
                  alt="Students building robotics in school STEM lab"
                  className="h-[400px] w-full object-cover sm:h-[520px]"
                />
              </div>
              <div className="grid gap-6 lg:col-span-6">
                <div className="overflow-hidden rounded-3xl shadow-md">
                  <img
                    src="/images/lab-electronics.jpg"
                    alt="Arduino and electronics learning kits"
                    className="h-[220px] w-full object-cover sm:h-[248px]"
                  />
                </div>
                <div className="overflow-hidden rounded-3xl shadow-md">
                  <img
                    src="/images/service-3d.jpg"
                    alt="3D printing facilities for schools"
                    className="h-[220px] w-full object-cover sm:h-[248px]"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
                  What We Set Up
                </div>
                <h2 className="mt-3 font-display text-3xl font-black leading-[1.08] text-[#23140D] sm:text-4xl">
                  A complete lab, from floor plan to first project.
                </h2>
                <Link
                  to="/contact?service=School%20STEM%20%26%20Robotics%20Labs"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#56A61D] px-6 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#488E16]"
                >
                  <span>Set Up Your STEM Lab</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
              {labItems.map((item, idx) => (
                <Reveal key={item.num} delay={idx * 45}>
                  <div
                    className={`flex items-center gap-3.5 rounded-2xl px-5 py-4 text-sm font-bold transition-transform hover:-translate-y-0.5 ${
                      item.dark
                        ? 'bg-[#23140D] text-white shadow-md'
                        : 'bg-[#F2F7EB] text-[#23140D]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold ${
                        item.dark ? 'text-[#8CE03B]' : 'text-[#56A61D]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <span>{item.title}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Espresso Marquee Strip */}
      <section className="overflow-hidden bg-[#23140D] py-5 text-white">
        <div className="animate-marquee items-center">
          {[...trainingMarquee, ...trainingMarquee, ...trainingMarquee].map(
            (item, idx) => (
              <div key={idx} className="flex items-center">
                <span
                  className={`mx-6 font-display text-xl font-black tracking-tight whitespace-nowrap sm:text-2xl ${
                    item.outlined ? 'text-outline-green' : 'text-white'
                  }`}
                >
                  {item.label}
                </span>
                <span
                  className="h-2 w-2 rotate-45 bg-[#65B724]"
                  aria-hidden="true"
                />
              </div>
            )
          )}
        </div>
      </section>

      {/* Technical Training for Schools and Colleges */}
      <section id="training" className="scroll-mt-24 bg-[#F2F7EB] py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
              Technical Training for Schools and Colleges
            </div>
            <h2 className="mt-3 font-display text-3xl font-black leading-[1.05] text-[#23140D] sm:text-4xl lg:text-5xl">
              Building Technical Skills
              <br />
              <span className="text-[#65B724]">
                Through Practical Learning.
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-base font-medium text-[#4A403A]">
              Hands-on technical training programs for schools, colleges and
              educational institutions.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trainingTopics.map(({ icon: Icon, title, green }, idx) => (
              <Reveal key={title} delay={idx * 55}>
                <div className="flex items-center gap-4 rounded-2xl border border-[#23140D]/8 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      green
                        ? 'bg-[#56A61D] text-white'
                        : 'bg-[#23140D] text-[#8CE03B]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-display text-sm font-bold text-[#23140D] sm:text-base">
                    {title}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Training Formats Dark Espresso Card */}
          <Reveal delay={120}>
            <div className="mt-12 grid gap-8 rounded-3xl bg-[#23140D] p-8 text-white shadow-xl sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="text-[11px] font-bold tracking-[0.2em] text-[#8CE03B] uppercase">
                  Training Formats
                </div>
                <h3 className="mt-3 font-display text-2xl font-black leading-tight sm:text-3xl">
                  Delivered the way your institution learns best.
                </h3>
                <Link
                  to="/contact?service=Technical%20Training%20%26%20Hackathons"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#56A61D] px-6 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#488E16]"
                >
                  <span>Request Institutional Training</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:col-span-7">
                {formats.map((f) => (
                  <div
                    key={f.code}
                    className="flex items-center justify-between border-b border-white/12 pb-3 text-sm font-semibold"
                  >
                    <span>{f.title}</span>
                    <span className="font-mono text-xs font-bold text-[#8CE03B]">
                      {f.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export function ProjectsPage() {
  const showcaseCards = [
    {
      tag: 'STUDENTS',
      title: 'Student robotics projects',
      image: '/images/about-egroots.jpg',
    },
    {
      tag: 'COMPETITIONS',
      title: 'National-level robotics competitions',
      image: '/images/kit-mini-dog.webp',
    },
    {
      tag: 'HACKATHONS',
      title: 'Hackathon projects',
      image: '/images/lab-electronics.jpg',
    },
    {
      tag: 'PROTOTYPES',
      title: 'Embedded systems prototypes',
      image: '/images/service-embedded.jpg',
    },
    {
      tag: 'ELECTRONICS',
      title: 'Custom electronic products',
      image: '/images/service-pcb.jpg',
    },
    {
      tag: 'STEM KITS',
      title: 'STEM DIY kit developments',
      image: '/images/kit-quad-leg-walker.webp',
    },
  ];

  const galleryItems = [
    { label: 'Hands-on robotics activity', image: '/images/about-stem-kids.jpg' },
    { label: 'Prototype mechanism', image: '/images/gallery-prototype.jpg' },
    { label: 'PCB assembly', image: '/images/service-d2p.jpg' },
    { label: 'DIY Bipedal Robot', image: '/images/kit-bipedal-robot.webp' },
    { label: 'Students building a robot', image: '/images/about-egroots.jpg' },
    { label: 'Engineering lab session', image: '/images/gallery-lab-session.jpg' },
    { label: '3D printing in progress', image: '/images/service-3d.jpg' },
    { label: 'Two Wheel Tanker kit', image: '/images/kit-two-wheel-tanker.webp' },
  ];

  return (
    <div className="animate-page-enter">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#23140D]/8 bg-[#F2F7EB] py-16 sm:py-24">
        <svg
          viewBox="0 0 1200 340"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          aria-hidden="true"
        >
          <g stroke="#C7D8B6" strokeWidth="1.2" fill="none">
            <path d="M720 40 V120 L780 180 H1100" />
            <path d="M640 160 H880 L940 100 H1200" />
            <path d="M980 280 V220 L1040 180" />
            <circle cx="780" cy="180" r="3.5" fill="#C7D8B6" />
            <circle cx="940" cy="100" r="3.5" fill="#C7D8B6" />
            <circle cx="1040" cy="180" r="3.5" fill="#C7D8B6" />
          </g>
        </svg>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
              Projects &amp; Achievements
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-black leading-[1.0] tracking-[-0.025em] text-[#23140D] sm:text-5xl lg:text-[60px]">
              Turning Learning Into{' '}
              <span className="text-[#65B724]">Real-World Innovation.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#4A403A] sm:text-lg">
              Student robotics, competition builds, hackathon ideas, embedded
              prototypes and the STEM kits we design in-house.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Dark Espresso Measured Impact */}
      <section className="bg-[#23140D] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#74C427] uppercase">
              Measured Impact
            </div>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-black leading-[1.03] tracking-[-0.025em] sm:text-5xl">
              Numbers built on the workbench, not in a classroom.
            </h2>
          </Reveal>

          <div className="mt-12 grid divide-y divide-white/10 border-t border-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {ABOUT_STATS.map((stat, idx) => (
              <Reveal
                key={stat.num}
                delay={idx * 90}
                className="px-0 py-8 sm:px-6 lg:first:pl-0"
              >
                <div className="font-mono text-xs font-bold text-[#74C427]">
                  [{stat.num}]
                </div>
                <div className="mt-3 font-display text-5xl font-black tracking-tight text-[#74C427] sm:text-6xl">
                  <CountUpNumber target={stat.target} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-sm font-semibold text-white/90">
                  {stat.label}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What We Showcase: Work that left the workbench. */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
              What We Showcase
            </div>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-[#23140D] sm:text-4xl lg:text-5xl">
              Work that left the workbench.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {showcaseCards.map((card, idx) => (
              <Reveal key={card.title} delay={idx * 75}>
                <div className="group relative h-64 overflow-hidden rounded-3xl bg-[#23140D] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#23140D]/90 via-[#23140D]/30 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[#23140D]">
                    {card.tag}
                  </span>
                  <h3 className="absolute right-5 bottom-5 left-5 font-display text-xl font-black leading-snug text-white">
                    {card.title}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery: Students, prototypes and builds. */}
      <section className="bg-[#F2F7EB] py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
              Gallery
            </div>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-[#23140D] sm:text-4xl lg:text-5xl">
              Students, prototypes and builds.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 65}>
                <div className="group relative h-[420px] overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:h-[460px]">
                  <img
                    src={item.image}
                    alt={item.label}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#23140D] shadow-sm">
                    {item.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 font-mono text-xs text-[#5C534E]">
            Some gallery photos are representative stock images until E-GROOTS
            project photos are added.
          </p>
        </div>
      </section>

      <CtaStrip />
    </div>
  );
}

export function ContactPage({ onShowToast }) {
  const [searchParams] = useSearchParams();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [service, setService] = useState(
    searchParams.get('service') || ''
  );
  const [product, setProduct] = useState(searchParams.get('product') || '');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const s = searchParams.get('service');
    const p = searchParams.get('product');
    if (s) setService(s);
    if (p) setProduct(p);
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const chosenService = service || 'General Enquiry';
    const text = `Hello E-GROOTS!\nName: ${name}\nEmail: ${email}\nPhone: ${phone}${
      organization ? `\nOrganization: ${organization}` : ''
    }\nService: ${chosenService}${
      product ? ` (${product})` : ''
    }\nDetails: ${message}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    if (onShowToast) {
      onShowToast('Opening WhatsApp with your E-GROOTS project enquiry!');
    }
  };

  return (
    <div className="animate-page-enter">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#23140D]/8 bg-[#F2F7EB] py-16 sm:py-24">
        <svg
          viewBox="0 0 1200 340"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          aria-hidden="true"
        >
          <g stroke="#C7D8B6" strokeWidth="1.2" fill="none">
            <path d="M720 40 V120 L780 180 H1100" />
            <path d="M640 160 H880 L940 100 H1200" />
            <path d="M980 280 V220 L1040 180" />
            <circle cx="780" cy="180" r="3.5" fill="#C7D8B6" />
            <circle cx="940" cy="100" r="3.5" fill="#C7D8B6" />
            <circle cx="1040" cy="180" r="3.5" fill="#C7D8B6" />
          </g>
        </svg>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
              Contact &amp; Enquiry
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-black leading-[1.0] tracking-[-0.025em] text-[#23140D] sm:text-5xl lg:text-[60px]">
              Have an Idea?{' '}
              <span className="text-[#65B724]">Let&apos;s Engineer It.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#4A403A] sm:text-lg">
              Tell us what you want to build, teach or set up. Our engineering
              team will get back to you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: White Form Card */}
          <div className="lg:col-span-7">
            <Reveal>
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-[#23140D]/10 bg-white p-8 shadow-sm sm:p-10"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono text-[10px] font-bold tracking-[0.16em] text-[#5C534E] uppercase">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#23140D]/12 bg-white px-4 py-3 text-sm text-[#23140D] focus:border-[#56A61D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold tracking-[0.16em] text-[#5C534E] uppercase">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#23140D]/12 bg-white px-4 py-3 text-sm text-[#23140D] focus:border-[#56A61D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold tracking-[0.16em] text-[#5C534E] uppercase">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#23140D]/12 bg-white px-4 py-3 text-sm text-[#23140D] focus:border-[#56A61D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold tracking-[0.16em] text-[#5C534E] uppercase">
                      Organization
                    </label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#23140D]/12 bg-white px-4 py-3 text-sm text-[#23140D] focus:border-[#56A61D] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label className="block font-mono text-[10px] font-bold tracking-[0.16em] text-[#5C534E] uppercase">
                    Service Required
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#23140D]/12 bg-white px-4 py-3 text-sm text-[#23140D] focus:border-[#56A61D] focus:outline-none"
                  >
                    <option value="">Choose a service</option>
                    <option value="Custom PCB Designing">Custom PCB Designing</option>
                    <option value="3D Designing & Engineering">3D Designing &amp; Engineering</option>
                    <option value="Design to Product">Design to Product</option>
                    <option value="Embedded Systems & Robotics">Embedded Systems &amp; Robotics</option>
                    <option value="STEM DIY Kits">STEM DIY Kits</option>
                    <option value="School STEM & Robotics Labs">School STEM &amp; Robotics Labs</option>
                    <option value="Technical Training & Hackathons">Technical Training &amp; Hackathons</option>
                  </select>
                </div>

                {product && (
                  <div className="mt-5">
                    <label className="block font-mono text-[10px] font-bold tracking-[0.16em] text-[#5C534E] uppercase">
                      Selected Kit / Product
                    </label>
                    <input
                      type="text"
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#56A61D]/30 bg-[#F9FBF7] px-4 py-3 text-sm font-semibold text-[#23140D] focus:border-[#56A61D] focus:outline-none"
                    />
                  </div>
                )}

                <div className="mt-5">
                  <label className="block font-mono text-[10px] font-bold tracking-[0.16em] text-[#5C534E] uppercase">
                    Project Description
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your idea, requirement or institution."
                    className="mt-2 w-full rounded-xl border border-[#23140D]/12 bg-white px-4 py-3 text-sm text-[#23140D] focus:border-[#56A61D] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#56A61D] px-7 py-3.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#488E16]"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Submit Enquiry</span>
                </button>
              </form>
            </Reveal>
          </div>

          {/* Right: Lab Image + Dark Espresso Reach E-GROOTS Card */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-3xl shadow-md">
                <img
                  src="/images/gallery-lab-session.jpg"
                  alt="E-GROOTS Engineering Lab"
                  className="h-64 w-full object-cover sm:h-72"
                />
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="rounded-3xl bg-[#23140D] p-7 text-white shadow-xl sm:p-8">
                <h2 className="font-display text-2xl font-black">
                  Reach E-GROOTS
                </h2>

                <div className="mt-6 divide-y divide-white/10">
                  <a
                    href="mailto:egroots.in@gmail.com"
                    className="flex items-center gap-4 py-4 transition-colors hover:text-[#8CE03B]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#74C427] text-[#23140D]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#8CE03B] uppercase">
                        Official Email
                      </div>
                      <div className="mt-0.5 text-sm font-semibold underline decoration-white/30 underline-offset-4">
                        egroots.in@gmail.com
                      </div>
                    </div>
                  </a>

                  <a
                    href="tel:+918015221905"
                    className="flex items-center gap-4 py-4 transition-colors hover:text-[#8CE03B]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#74C427] text-[#23140D]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#8CE03B] uppercase">
                        Phone Number
                      </div>
                      <div className="mt-0.5 text-sm font-semibold">
                        +91 80152 21905
                      </div>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 py-4 transition-colors hover:text-[#8CE03B]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#74C427] text-[#23140D]">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#8CE03B] uppercase">
                        WhatsApp
                      </div>
                      <div className="mt-0.5 text-sm font-semibold">
                        +91 80152 21905
                      </div>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 py-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#74C427] text-[#23140D]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#8CE03B] uppercase">
                        Office Address
                      </div>
                      <div className="mt-0.5 text-sm font-semibold">
                        Chennai, Tamil Nadu, India
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2.5">
                  {[
                    { icon: Instagram, label: 'Instagram', href: '#instagram' },
                    { icon: Linkedin, label: 'LinkedIn', href: '#linkedin' },
                    { icon: Youtube, label: 'YouTube', href: '#youtube' },
                    { icon: Facebook, label: 'Facebook', href: '#facebook' },
                  ].map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-[#74C427] hover:text-[#74C427]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#56A61D] px-6 py-3.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#488E16]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
