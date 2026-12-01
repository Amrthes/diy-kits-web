import { useEffect, useRef } from 'react';
import { ArrowRight, ShoppingBag, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBench } from '../context/BenchContext';
import BenchItem from './BenchItem';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function BenchDrawer() {
  const {
    items,
    totalCount,
    isDrawerOpen,
    closeDrawer,
    clearBench,
    openPreorder,
  } = useBench();

  const navigate = useNavigate();
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isDrawerOpen) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(FOCUSABLE_SELECTOR);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [isDrawerOpen, closeDrawer]);

  const handleStartPreorder = () => {
    if (items.length === 0) return;
    const firstId = items[0].id;
    closeDrawer();
    navigate(`/kit/${firstId}`);
    openPreorder();
  };

  return (
    <div
      className={`fixed inset-0 z-50 ${
        isDrawerOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-hidden={!isDrawerOpen}
    >
      {/* Dark blurred overlay */}
      <div
        onClick={closeDrawer}
        className={`fixed inset-0 bg-[#101828]/50 backdrop-blur-xs transition-opacity duration-300 ease-out ${
          isDrawerOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Right-side drawer */}
      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your build bench"
        className={`fixed top-0 right-0 flex h-full w-full flex-col bg-[#FFF8EE] shadow-2xl transition-transform duration-300 ease-out sm:w-[440px] ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="border-b border-[#101828]/8 bg-white px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#101828]">
                Your build bench{' '}
                <span className="text-[#FF5A0A]">({totalCount})</span>
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#475467]">
                Save your favourite builds, then send a preorder enquiry when
                you&apos;re ready.
              </p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeDrawer}
              aria-label="Close build bench"
              className="rounded-full p-2 text-[#475467] transition-colors hover:bg-[#101828]/6 hover:text-[#101828] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF5A0A]/10 text-[#FF5A0A]">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="font-display text-lg font-bold text-[#101828]">
                Your build bench is empty
              </p>
              <p className="mt-1 text-sm text-[#475467]">
                Add a kit to get started
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <BenchItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        <div className="border-t border-[#101828]/8 bg-white px-6 py-5">
          <button
            type="button"
            disabled={items.length === 0}
            onClick={handleStartPreorder}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A0A] px-6 py-3.5 font-display text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-[#E04800] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-[#FF5A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828] focus-visible:ring-offset-2"
          >
            <span>Start preorder</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearBench}
              className="mt-3 block w-full py-1 text-center font-display text-[11px] font-bold tracking-[0.14em] text-[#667085] uppercase transition-colors hover:text-[#FF5A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
            >
              CLEAR BUILD BENCH
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
