import { ArrowUpRight, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBench } from '../context/BenchContext';

export default function KitCard({ kit, index = 0 }) {
  const { addItem } = useBench();
  const navigate = useNavigate();

  const goToDetail = () => {
    navigate(`/kit/${kit.id}`);
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    addItem(kit);
  };

  return (
    <article
      style={{ animationDelay: `${Math.min(index * 45, 450)}ms` }}
      className="group animate-fade-up flex flex-col overflow-hidden rounded-[24px] border border-[#101828]/8 bg-white shadow-[0_4px_20px_-6px_rgba(16,24,40,0.08)] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_22px_44px_-14px_rgba(16,24,40,0.2)]"
    >
      <div
        onClick={goToDetail}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            goToDetail();
          }
        }}
        aria-label={`View details for ${kit.name}`}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-t-[24px] bg-[#F5EDE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5A0A]"
      >
        <img
          src={kit.image}
          alt={kit.name}
          loading="lazy"
          onError={(e) => {
            if (!e.currentTarget.dataset.fallback) {
              e.currentTarget.dataset.fallback = '1';
              e.currentTarget.src = '/images/kit-1.png';
            }
          }}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />

        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 font-display text-[11px] font-bold tracking-wider text-[#101828] uppercase backdrop-blur-sm">
          {kit.badgeLabel || 'STEM DIY KIT'}
        </span>

        <span className="absolute top-3 right-3 rounded-full bg-[#101828] px-3 py-1 font-display text-[11px] font-semibold text-white">
          Age {kit.age}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goToDetail();
          }}
          aria-label={`Explore ${kit.name}`}
          className="absolute right-3 bottom-3 flex h-10 w-10 scale-75 items-center justify-center rounded-full bg-[#FFC800] text-[#101828] opacity-0 shadow-md transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 hover:bg-[#FFD426] focus:scale-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
        >
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="font-display text-lg font-bold tracking-tight text-[#101828]">
          <button
            type="button"
            onClick={goToDetail}
            className="text-left transition-colors hover:text-[#FF5A0A] focus:outline-none focus-visible:underline"
          >
            {kit.name}
          </button>
        </h2>

        <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-[#475467]">
          {kit.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div>
            <p className="font-display text-[10px] font-bold tracking-[0.14em] text-[#FF5A0A] uppercase">
              DEMO CATALOG
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#101828]">
              {kit.price}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${kit.name} to build bench`}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FF5A0A] px-4 py-2 font-display text-sm font-semibold text-white shadow-xs transition-all duration-200 ease-out group-hover:scale-105 group-hover:bg-[#E04800] hover:bg-[#D94200] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828] focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            <span>Add</span>
          </button>
        </div>

        <div className="mt-4 border-t border-[#101828]/6 pt-3">
          <button
            type="button"
            onClick={goToDetail}
            className="inline-flex items-center gap-1 font-display text-xs font-bold tracking-[0.1em] text-[#101828] uppercase underline decoration-[#FFC800] decoration-2 underline-offset-4 transition-colors hover:text-[#FF5A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
          >
            <span>EXPLORE KIT</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
