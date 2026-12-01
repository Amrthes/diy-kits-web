import { Minus, Plus, Trash2 } from 'lucide-react';
import { useBench } from '../context/BenchContext';

export default function BenchItem({ item }) {
  const { incrementItem, decrementItem, removeItem } = useBench();

  return (
    <div className="relative flex items-center gap-3.5 rounded-2xl border border-[#101828]/8 bg-white p-3.5 shadow-xs">
      <img
        src={item.image}
        alt={item.name}
        className="h-16 w-16 shrink-0 rounded-xl bg-[#F5EDE0] object-cover"
      />

      <div className="min-w-0 flex-1 pr-7">
        <h3 className="truncate font-display text-sm font-bold text-[#101828]">
          {item.name}
        </h3>
        <p className="mt-0.5 text-xs font-semibold text-[#FF5A0A]">
          {item.price}
        </p>

        <div className="mt-2.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => decrementItem(item.id)}
            aria-label={`Decrease quantity of ${item.name}`}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#101828]/15 text-[#101828] transition-colors hover:border-[#FF5A0A] hover:bg-[#FF5A0A]/5 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <span
            aria-label={`Quantity: ${item.quantity}`}
            className="min-w-[20px] text-center font-display text-sm font-bold text-[#101828]"
          >
            {item.quantity}
          </span>

          <button
            type="button"
            onClick={() => incrementItem(item.id)}
            aria-label={`Increase quantity of ${item.name}`}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#101828]/15 text-[#101828] transition-colors hover:border-[#FF5A0A] hover:bg-[#FF5A0A]/5 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => removeItem(item.id)}
        aria-label={`Remove ${item.name} from build bench`}
        className="absolute top-3 right-3 rounded-lg p-1.5 text-[#667085] transition-colors hover:bg-[#FF5A0A]/10 hover:text-[#FF5A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
