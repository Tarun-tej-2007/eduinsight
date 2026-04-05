import { motion } from 'framer-motion';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';

function Select({ label, value, onChange, options, allLabel = 'All' }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-white/40 font-mono text-xs tracking-widest uppercase">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white/5 border border-white/10 text-white/80 rounded-xl px-4 py-2.5
                   font-body text-sm focus:outline-none focus:border-white/30 focus:bg-white/8
                   transition-all duration-200 appearance-none cursor-pointer
                   hover:border-white/20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.3)' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 12px center',
          paddingRight: '36px',
        }}
      >
        <option value="all" style={{ background: '#111' }}>
          {allLabel}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt} style={{ background: '#111' }}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function Filters({ filters, updateFilter, meta }) {
  const hasActiveFilters = Object.values(filters).some((v) => v !== 'all');

  const resetAll = () => {
    updateFilter('state', 'all');
    updateFilter('year', 'all');
    updateFilter('grade', 'all');
    updateFilter('category', 'all');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="glass-card p-4 sm:p-5 lg:p-6"
    >
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-white/40" />
          <span className="font-mono text-xs sm:text-sm text-white/40 tracking-widest uppercase">
            Filters
          </span>
          {hasActiveFilters && (
            <span className="px-2 py-0.5 bg-white/10 rounded-full text-white/60 text-xs font-mono">
              Active
            </span>
          )}
        </div>
        {hasActiveFilters && (
          <button
            onClick={resetAll}
            className="flex items-center gap-1.5 text-white/40 hover:text-white/70 transition-colors text-xs font-body"
          >
            <RotateCcw size={12} />
            Reset
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Select
          label="State"
          value={filters.state}
          onChange={(v) => updateFilter('state', v)}
          options={meta.states}
          allLabel="All States"
        />
        <Select
          label="Year"
          value={filters.year}
          onChange={(v) => updateFilter('year', v)}
          options={meta.years.map(String)}
          allLabel="All Years"
        />
        <Select
          label="Grade"
          value={filters.grade}
          onChange={(v) => updateFilter('grade', v)}
          options={meta.grades}
          allLabel="All Grades"
        />
        <Select
          label="Category"
          value={filters.category}
          onChange={(v) => updateFilter('category', v)}
          options={['Reading', 'Arithmetic']}
          allLabel="All Categories"
        />
      </div>
    </motion.div>
  );
}
