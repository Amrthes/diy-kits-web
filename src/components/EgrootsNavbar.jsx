import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Bot, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Engineering Services' },
  { to: '/products', label: 'STEM Products' },
  { to: '/institutions', label: 'Institutional Solutions' },
  { to: '/projects', label: 'Projects & Achievements' },
  { to: '/contact', label: 'Contact Us' },
];

export function EgrootsLogo({ dark = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#56A61D]/25 bg-[#F2F7EB] p-1">
        <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
          <circle cx="20" cy="20" r="18" fill="#1E3F16" />
          <path
            d="M20 31V18M20 22l-5-4M20 20l5-4M20 15l-3-4M20 15l3-4"
            stroke="#8CE03B"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="15" cy="18" r="1.8" fill="#8CE03B" />
          <circle cx="25" cy="16" r="1.8" fill="#8CE03B" />
          <circle cx="17" cy="11" r="1.6" fill="#8CE03B" />
          <circle cx="23" cy="11" r="1.6" fill="#8CE03B" />
          <circle cx="20" cy="9.5" r="1.8" fill="#FFFFFF" />
        </svg>
      </div>
      <div className="leading-none">
        <div
          className={`font-display text-base font-black tracking-tight ${
            dark ? 'text-white' : 'text-[#23140D]'
          }`}
        >
          E-GROOTS
        </div>
        <div className="mt-0.5 text-[8px] font-bold tracking-[0.2em] text-[#56A61D] uppercase">
          FROM IDEAS TO
          <br />
          INNOVATION
        </div>
      </div>
    </div>
  );
}

export default function EgrootsNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isBehindRobotics =
    pathname.startsWith('/behind-robotics') || pathname.startsWith('/kit/');

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-[1440px] px-3 sm:px-6">
      <div className="flex items-center justify-between gap-2 rounded-full border border-[#23140D]/8 bg-white/95 px-4 py-2 shadow-[0_10px_35px_-12px_rgba(35,20,13,0.16)] backdrop-blur-md">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="shrink-0 whitespace-nowrap py-0.5 pr-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#56A61D]"
        >
          <EgrootsLogo />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 xl:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`whitespace-nowrap px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  active
                    ? 'border-b-2 border-[#56A61D] text-[#3C7C10]'
                    : 'rounded-full text-[#23140D]/80 hover:bg-[#23140D]/5 hover:text-[#23140D]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/behind-robotics"
            onClick={() => setMobileOpen(false)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all sm:px-4 ${
              isBehindRobotics
                ? 'bg-[#EA580C] ring-2 ring-[#FF5A0A]/40 ring-offset-1'
                : 'bg-[#F97316] hover:bg-[#EA580C]'
            }`}
          >
            <Bot className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Behind Robotics</span>
          </Link>

          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-[#56A61D] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#488E16] sm:inline-flex"
          >
            <span>Let&apos;s Build Together</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#23140D]/10 text-[#23140D] transition-colors hover:bg-[#23140D]/5 xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mt-2 rounded-3xl border border-[#23140D]/10 bg-white/98 p-4 shadow-2xl backdrop-blur-md xl:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#F2F7EB] text-[#3C7C10]'
                      : 'text-[#23140D] hover:bg-[#23140D]/5'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#56A61D] px-4 py-2.5 text-sm font-bold text-white"
            >
              <span>Let&apos;s Build Together</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
