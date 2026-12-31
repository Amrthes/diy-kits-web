import { Link } from 'react-router-dom';
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
  Facebook,
} from 'lucide-react';
import Reveal from './Reveal';

export default function EgrootsFooter() {
  return (
    <footer className="bg-[#23140D] pt-16 pb-8 text-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-4">
              <Link
                to="/"
                className="inline-flex flex-col items-center justify-center rounded-2xl bg-white px-4 py-3 text-center shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F7EB] p-1">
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
                    <circle cx="20" cy="9.5" r="1.8" fill="#FFFFFF" />
                  </svg>
                </div>
                <span className="mt-1 font-display text-xs font-bold tracking-wide text-[#23140D]">
                  E-GROOTS
                </span>
              </Link>

              <p className="mt-5 max-w-xs text-xs leading-relaxed text-white/70">
                E-GROOTS is an engineering, robotics, STEM education and product
                development company, helping students, schools, colleges, startups
                and innovators turn ideas into real-world solutions.
              </p>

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
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-[#65B724] hover:text-[#65B724]"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigate */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#65B724] uppercase">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-white/80">
                <li><Link to="/" className="hover:text-[#65B724]">Home</Link></li>
                <li><Link to="/about" className="hover:text-[#65B724]">About Us</Link></li>
                <li><Link to="/services" className="hover:text-[#65B724]">Engineering Services</Link></li>
                <li><Link to="/products" className="hover:text-[#65B724]">STEM Products</Link></li>
                <li><Link to="/institutions" className="hover:text-[#65B724]">Institutional Solutions</Link></li>
                <li><Link to="/projects" className="hover:text-[#65B724]">Projects &amp; Achievements</Link></li>
                <li><Link to="/behind-robotics" className="text-[#F97316] hover:text-[#FB923C]">Behind Robotics</Link></li>
                <li><Link to="/contact" className="hover:text-[#65B724]">Contact Us</Link></li>
              </ul>
            </div>

            {/* Engineering */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#65B724] uppercase">
                Engineering
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-white/80">
                <li><Link to="/services" className="hover:text-[#65B724]">Custom PCB Designing</Link></li>
                <li><Link to="/services" className="hover:text-[#65B724]">3D Designing</Link></li>
                <li><Link to="/services" className="hover:text-[#65B724]">Design to Product</Link></li>
                <li><Link to="/services" className="hover:text-[#65B724]">Embedded Systems &amp; Robotics</Link></li>
              </ul>
            </div>

            {/* STEM Products */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#65B724] uppercase">
                STEM Products
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-white/80">
                <li><Link to="/products/quad-leg-walker" className="hover:text-[#65B724]">Quad Leg Walker</Link></li>
                <li><Link to="/products/mini-dog" className="hover:text-[#65B724]">Mini Dog</Link></li>
                <li><Link to="/products/jumping-robot" className="hover:text-[#65B724]">DIY Jumping Robot</Link></li>
                <li><Link to="/products/wind-powered-car" className="hover:text-[#65B724]">Wind Powered Car</Link></li>
                <li><Link to="/products/motorized-butterfly" className="hover:text-[#65B724]">Motorized Butterfly</Link></li>
                <li><Link to="/products/bipedal-robot" className="hover:text-[#65B724]">DIY Bipedal Robot</Link></li>
                <li>
                  <Link to="/products" className="font-semibold text-[#65B724] hover:underline">
                    All STEM kits →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Institutions & Contact */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#65B724] uppercase">
                Institutions &amp; Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-white/80">
                <li><Link to="/institutions" className="hover:text-[#65B724]">School STEM Labs</Link></li>
                <li><Link to="/institutions#training" className="hover:text-[#65B724]">Technical Training</Link></li>
                <li className="pt-1">
                  <a
                    href="mailto:egroots.in@gmail.com"
                    className="inline-flex items-center gap-2 hover:text-[#65B724]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#65B724]" aria-hidden="true" />
                    <span>egroots.in@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+918015221905"
                    className="inline-flex items-center gap-2 hover:text-[#65B724]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#65B724]" aria-hidden="true" />
                    <span>+91 80152 21905</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/918015221905"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#65B724]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#65B724]" aria-hidden="true" />
                    <span>+91 80152 21905</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2 text-white/70">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#65B724]" aria-hidden="true" />
                  <span>Chennai, Tamil Nadu, India</span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Giant Outlined Display Text */}
        <Reveal delay={100}>
          <div className="mt-14 select-none overflow-hidden border-b border-white/10 pb-8">
            <p className="text-outline-green font-display text-6xl font-black leading-[0.94] tracking-tight sm:text-8xl lg:text-[108px]">
              From Ideas to
              <br />
              Innovation.
            </p>
          </div>
        </Reveal>

        {/* Bottom Copyright */}
        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>© 2026 E-GROOTS. All Rights Reserved.</p>
          <p className="font-semibold text-[#65B724]">From Ideas to Innovation.</p>
        </div>
      </div>
    </footer>
  );
}
