import { Search } from 'lucide-react';

export default function EmptyState({ onReset }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[24px] border-2 border-dashed border-[#101828]/15 bg-white/60 px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FF5A0A]/10 text-[#FF5A0A]">
        <Search className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="font-display text-lg font-semibold text-[#101828]">
        No builds match that search.
      </p>
      <p className="mt-1 text-sm text-[#475467]">
        Try a different keyword or switch back to all builds.
      </p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-5 rounded-full border border-[#101828]/15 bg-white px-4 py-2 font-display text-xs font-semibold tracking-wide text-[#101828] uppercase transition-colors hover:border-[#FF5A0A] hover:text-[#FF5A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
        >
          Show all builds
        </button>
      )}
    </div>
  );
}
