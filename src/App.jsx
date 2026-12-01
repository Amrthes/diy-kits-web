import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';
import { KITS } from './data/kits';
import { BenchProvider } from './context/BenchContext';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import KitGrid from './components/KitGrid';
import LandingHero from './components/LandingHero';
import WhyBehind from './components/WhyBehind';
import LearningCards from './components/LearningCards';
import BuildGuideCenter from './components/BuildGuideCenter';
import PreorderSection from './components/PreorderSection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import BenchDrawer from './components/BenchDrawer';
import PreorderModal from './components/PreorderModal';
import KitDetail from './pages/KitDetail';

function ScrollHandler() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    if (pathname === '/' && state?.scrollTo) {
      const targetId = state.scrollTo;
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, state]);

  return null;
}

function LandingPage({ onShowToast }) {
  const [searchInput, setSearchInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim().toLowerCase());
    }, 180);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const filteredKits = useMemo(() => {
    return KITS.filter((kit) => {
      const matchesFilter =
        activeFilter === 'all' || kit.category === activeFilter;

      if (!matchesFilter) return false;
      if (!debouncedQuery) return true;

      return (
        kit.name.toLowerCase().includes(debouncedQuery) ||
        kit.description.toLowerCase().includes(debouncedQuery)
      );
    });
  }, [activeFilter, debouncedQuery]);

  const handleResetFilters = () => {
    setSearchInput('');
    setDebouncedQuery('');
    setActiveFilter('all');
  };

  return (
    <>
      {/* Landing Hero */}
      <LandingHero />

      {/* Demo catalog strip */}
      <div className="border-y border-[#101828]/10 bg-[#101828] py-3 text-center text-[10px] font-bold tracking-[0.22em] text-white/80 uppercase">
        Demo catalog · every price is editable · currently shown as price on request
      </div>

      {/* 1. Catalog Section (Cream) */}
      <section id="diy-kits" className="bg-[#FFF8EE] pb-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Hero visibleCount={filteredKits.length} />

          <SearchBar
            searchQuery={searchInput}
            onSearchChange={setSearchInput}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />

          <KitGrid kits={filteredKits} onResetFilters={handleResetFilters} />
        </div>
      </section>

      {/* 2. Why Behind Robotics? Section (Cream) */}
      <WhyBehind />

      {/* 3. From Curiosity to Capability Section (White) */}
      <LearningCards />

      {/* 4. Build Guide Center Section (Cream) */}
      <BuildGuideCenter onShowToast={onShowToast} />

      {/* 5. Pre-order Section (Yellow) */}
      <PreorderSection
        selectedKitName="Motorized Snail"
        onShowToast={onShowToast}
      />

      {/* 6. FAQ Section (Cream) */}
      <FAQ />
    </>
  );
}

function AppShell() {
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 4500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF8EE] text-[#101828]">
      <ScrollHandler />
      <Header />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={<LandingPage onShowToast={setToastMessage} />}
          />
          <Route
            path="/kit/:id"
            element={<KitDetail onShowToast={setToastMessage} />}
          />
          <Route
            path="*"
            element={<KitDetail onShowToast={setToastMessage} />}
          />
        </Routes>
      </main>

      {/* 8. Footer (Dark Navy) */}
      <Footer />

      <BenchDrawer />

      <PreorderModal onSuccess={(msg) => setToastMessage(msg)} />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-2xl bg-[#101828] px-5 py-3.5 text-sm font-medium text-white shadow-xl sm:right-6 sm:bottom-6"
        >
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-[#FFC800]"
            aria-hidden="true"
          />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage('')}
            aria-label="Dismiss notification"
            className="ml-1 rounded-full p-1 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <BenchProvider>
        <AppShell />
      </BenchProvider>
    </BrowserRouter>
  );
}
