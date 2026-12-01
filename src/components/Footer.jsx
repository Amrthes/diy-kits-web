import { useLocation, useNavigate } from 'react-router-dom';
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '../config';

const EXPLORE_LINKS = [
  { id: 'diy-kits', label: 'DIY kits' },
  { id: 'build-guides', label: 'Build guides' },
  { id: 'faqs', label: 'FAQs' },
];

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleScrollTo = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#101828] pt-14 pb-10 text-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Column 1: Logo & Tagline */}
          <div>
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-3.5 py-2 shadow-sm">
              <img
                src="/images/footer_image.png"
                alt="Behind Robotics"
                className="h-10 w-auto object-contain"
              />
            </div>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Build. Learn. Explore. Innovate. Making robotics tangible, one
              build at a time.
            </p>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.16em] text-[#FFC800] uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleScrollTo(link.id)}
                    className="text-sm text-white/75 transition-colors hover:text-[#FFC800] focus:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Say hello */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.16em] text-[#FFC800] uppercase">
              Say hello
            </h3>
            <div className="mt-4 space-y-2.5 text-sm">
              <div>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 transition-colors hover:text-[#FFC800]"
                >
                  WhatsApp: 9344262677
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-white/80 transition-colors hover:text-[#FFC800]"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              {[
                { label: 'ig', name: 'Instagram' },
                { label: 'yt', name: 'YouTube' },
                { label: 'f', name: 'Facebook' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#preorder"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo('preorder');
                  }}
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/6 font-display text-xs font-bold text-white transition-all hover:border-[#FFC800] hover:bg-[#FFC800] hover:text-[#101828]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/50 sm:text-left">
          © 2026 Behind Robotics · Demo catalog — pricing and specifications are
          editable placeholders until supplied.
        </div>
      </div>
    </footer>
  );
}
