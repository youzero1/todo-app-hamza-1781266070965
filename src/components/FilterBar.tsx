import clsx from 'clsx';
import type { Filter } from '@/types';

type FilterBarProps = {
  filter: Filter;
  onChange: (f: Filter) => void;
  remaining: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const FILTERS: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function FilterBar({
  filter,
  onChange,
  remaining,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mt-4 px-2 text-sm text-slate-600">
      <span>
        {remaining} {remaining === 1 ? 'item' : 'items'} left
      </span>
      <div className="flex gap-1 bg-white/80 backdrop-blur rounded-lg p-1 border border-slate-200">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => onChange(f.value)}
            className={clsx(
              'px-3 py-1 rounded-md transition-colors',
              filter === f.value
                ? 'bg-brand text-white'
                : 'text-slate-600 hover:bg-slate-100'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <button
        onClick={onClearCompleted}
        disabled={completedCount === 0}
        className="text-slate-500 hover:text-red-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Clear completed
      </button>
    </div>
  );
}
