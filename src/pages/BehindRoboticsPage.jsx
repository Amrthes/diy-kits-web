import { useEffect, useMemo, useState } from 'react';
import { KITS } from '../data/kits';
import Hero from '../components/Hero';
import SearchBar from '../components/SearchBar';
import KitGrid from '../components/KitGrid';
import LandingHero from '../components/LandingHero';
import WhyBehind from '../components/WhyBehind';
import LearningCards from '../components/LearningCards';
import BuildGuideCenter from '../components/BuildGuideCenter';
import PreorderSection from '../components/PreorderSection';
import FAQ from '../components/FAQ';

export default function BehindRoboticsPage({ onShowToast }) {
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
    <div className="animate-page-enter bg-[#FFF8EE]">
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
    </div>
  );
}
