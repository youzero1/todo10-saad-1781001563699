import clsx from 'clsx';
import { FilterType } from '@/types';

type TodoFiltersProps = {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
};

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function TodoFilters({ filter, setFilter, activeCount, completedCount }: TodoFiltersProps) {
  return (
    <div className="flex items-center gap-1 px-5 py-3 border-b border-gray-100 bg-gray-50">
      {filters.map((f) => {
        const count = f.value === 'active' ? activeCount : f.value === 'completed' ? completedCount : activeCount + completedCount;
        return (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={clsx(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all',
              filter === f.value
                ? 'bg-indigo-500 text-white shadow'
                : 'text-gray-500 hover:bg-gray-200'
            )}
          >
            {f.label}
            <span
              className={clsx(
                'rounded-full px-1.5 py-0.5 text-xs font-bold',
                filter === f.value ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-500'
              )}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
