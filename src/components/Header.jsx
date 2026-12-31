import { useEffect, useRef, useState } from 'react';
import { MessageCircle, ShoppingCart } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { WHATSAPP_NUMBER } from '../config';
import { useBench } from '../context/BenchContext';

const NAV_LINKS = [
  { id: 'diy-kits', label: 'DIY KITS' },
  { id: 'why-us', label: 'WHY US' },
  { id: 'build-guides', label: 'BUILD GUIDES' },
  { id: 'faqs', label: 'FAQ' },
];

export default function Header() {
  const { totalCount, openDrawer } = useBench();
  const [popping, setPopping] = useState(false);
  const prevCountRef = useRef(totalCount);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (prevCountRef.current !== totalCount) {
      setPopping(true);
      const timer = setTimeout(() => setPopping(false), 340);
      prevCountRef.current = totalCount;
      return () => clearTimeout(timer);
    }
  }, [totalCount]);

  const handleSectionLink = (sectionId) => {
    if (location.pathname !== '/behind-robotics') {
      navigate('/behind-robotics', { state: { scrollTo: sectionId } });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="border-b border-[#101828]/6 bg-[#FFF8EE]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/behind-robotics"
          className="flex shrink-0 items-center gap-2 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
        >
          <img
            src="/images/footer_image.png"
            alt="Behind Robotics"
            className="h-9 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleSectionLink(link.id)}
              className="rounded-full px-3 py-1.5 font-display text-xs font-semibold tracking-wider text-[#475467] uppercase transition-colors hover:bg-[#101828]/5 hover:text-[#101828] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#101828] px-4 py-2 font-display text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#FF5A0A] sm:inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Chat with us</span>
          </a>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open build bench (${totalCount} ${totalCount === 1 ? 'item' : 'items'})`}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-[#101828]/12 bg-white text-[#101828] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF5A0A]/40 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
          >
            <ShoppingCart
              className="h-4 w-4 text-[#101828] transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
            {totalCount > 0 && (
              <span
                key={totalCount}
                className={`absolute -top-1 -right-1 inline-flex min-w-[20px] items-center justify-center rounded-full bg-[#FF5A0A] px-1.5 py-0.5 text-[11px] font-bold text-white shadow-xs ${
                  popping ? 'animate-badge-pop' : ''
                }`}
              >
                {totalCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
