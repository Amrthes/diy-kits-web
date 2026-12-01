import EmptyState from './EmptyState';
import KitCard from './KitCard';

export default function KitGrid({ kits, onResetFilters }) {
  if (kits.length === 0) {
    return <EmptyState onReset={onResetFilters} />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {kits.map((kit, index) => (
        <KitCard key={kit.id} kit={kit} index={index} />
      ))}
    </div>
  );
}
