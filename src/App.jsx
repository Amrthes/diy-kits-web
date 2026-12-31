import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';
import { BenchProvider } from './context/BenchContext';
import EgrootsNavbar from './components/EgrootsNavbar';
import EgrootsFooter from './components/EgrootsFooter';
import Header from './components/Header';
import Footer from './components/Footer';
import BenchDrawer from './components/BenchDrawer';
import PreorderModal from './components/PreorderModal';
import EgrootsHome from './pages/EgrootsHome';
import BehindRoboticsPage from './pages/BehindRoboticsPage';
import KitDetail from './pages/KitDetail';
import {
  AboutPage,
  ContactPage,
  InstitutionsPage,
  ProductDetailPage,
  ProductsPage,
  ProjectsPage,
  ServicesPage,
} from './pages/EgrootsSubpages';

function useSmoothWheelScroll() {
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = null;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const animate = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.6) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: 'instant' });
        rafId = null;
        return;
      }
      currentY += diff * 0.1;
      window.scrollTo({ top: currentY, behavior: 'instant' });
      rafId = requestAnimationFrame(animate);
    };

    const onWheel = (e) => {
      // Allow native scroll inside drawers, modals, textareas, or custom scrollable areas
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        target.closest('textarea, select, [data-native-scroll], .overflow-y-auto')
      ) {
        return;
      }
      if (e.ctrlKey || e.metaKey) return;

      e.preventDefault();
      if (rafId === null) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      targetY = Math.min(getMaxScroll(), Math.max(0, targetY + e.deltaY));
      if (rafId === null) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const onScrollSync = () => {
      if (rafId === null) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScrollSync, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScrollSync);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);
}

function ScrollHandler() {
  const { pathname, hash, state } = useLocation();

  useEffect(() => {
    if (state?.scrollTo) {
      const targetId = state.scrollTo;
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return () => clearTimeout(timer);
    }

    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, state]);

  return null;
}

function AppShell() {
  useSmoothWheelScroll();
  const [toastMessage, setToastMessage] = useState('');
  const { pathname } = useLocation();
  const isBehindRobotics =
    pathname.startsWith('/behind-robotics') || pathname.startsWith('/kit/');

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 4500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  return (
    <div
      className={`flex min-h-screen flex-col ${
        isBehindRobotics
          ? 'bg-[#FFF8EE] text-[#101828]'
          : 'bg-white text-[#23140D]'
      }`}
    >
      <ScrollHandler />
      <EgrootsNavbar />

      {isBehindRobotics && <Header />}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<EgrootsHome />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/institutions" element={<InstitutionsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route
            path="/contact"
            element={<ContactPage onShowToast={setToastMessage} />}
          />
          <Route
            path="/behind-robotics"
            element={<BehindRoboticsPage onShowToast={setToastMessage} />}
          />
          <Route
            path="/kit/:id"
            element={<KitDetail onShowToast={setToastMessage} />}
          />
          <Route path="*" element={<EgrootsHome />} />
        </Routes>
      </main>

      {isBehindRobotics ? <Footer /> : <EgrootsFooter />}

      <BenchDrawer />
      <PreorderModal onSuccess={(msg) => setToastMessage(msg)} />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-2xl bg-[#23140D] px-5 py-3.5 text-sm font-medium text-white shadow-xl sm:right-6 sm:bottom-6"
        >
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-[#74C427]"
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
