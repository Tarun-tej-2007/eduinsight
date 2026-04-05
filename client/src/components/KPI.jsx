import { motion } from 'framer-motion';
import { BookOpen, Calculator, TrendingDown, Loader2 } from 'lucide-react';

const CARDS = [
  {
    key: 'avgReading',
    label: 'Avg Reading',
    icon: BookOpen,
    suffix: '%',
    color: 'from-blue-500/20 to-blue-600/5',
    border: 'border-blue-500/20',
    iconColor: 'text-blue-400',
    description: 'Mean reading proficiency across selected cohort',
  },
  {
    key: 'avgArithmetic',
    label: 'Avg Arithmetic',
    icon: Calculator,
    suffix: '%',
    color: 'from-violet-500/20 to-violet-600/5',
    border: 'border-violet-500/20',
    iconColor: 'text-violet-400',
    description: 'Mean arithmetic proficiency across selected cohort',
  },
  {
    key: 'belowGradePercentage',
    label: '% Below Grade',
    icon: TrendingDown,
    suffix: '%',
    color: 'from-rose-500/20 to-rose-600/5',
    border: 'border-rose-500/20',
    iconColor: 'text-rose-400',
    description: 'Students scoring D or F grade level',
    invert: true, // lower is better
  },
];

function KPICard({ card, value, index, loading }) {
  const { label, icon: Icon, suffix, color, border, iconColor, description, invert } = card;

  const displayVal = loading || value === undefined ? null : parseFloat(value).toFixed(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden glass-card border ${border} p-5 sm:p-6 flex flex-col gap-4 group hover:scale-[1.02] transition-transform duration-300`}
    >
      {/* Gradient bg */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-50 pointer-events-none`} />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-white/50 font-mono text-xs tracking-widest uppercase mb-1">
            {label}
          </p>
          <p className="text-white/40 font-body text-xs max-w-[160px] leading-relaxed">
            {description}
          </p>
        </div>
        <div className={`p-2.5 rounded-xl bg-white/5 border border-white/10 ${iconColor}`}>
          <Icon size={18} />
        </div>
      </div>

      <div className="relative">
        {loading ? (
          <div className="flex items-center gap-2 text-white/30">
            <Loader2 size={20} className="animate-spin" />
            <span className="font-mono text-sm">Loading…</span>
          </div>
        ) : (
          <motion.div
            key={displayVal}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex items-end gap-1"
          >
            <span className="font-display font-bold text-white leading-none"
              style={{ fontSize: 'clamp(2.2rem, 6vw, 3.2rem)' }}>
              {displayVal ?? '—'}
            </span>
            <span className="font-mono text-white/50 text-lg mb-1">{suffix}</span>
          </motion.div>
        )}

        {/* Subtle bar indicator */}
        {!loading && displayVal && (
          <div className="mt-3 h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${invert ? 'bg-rose-400' : 'bg-white/40'}`}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(parseFloat(displayVal), 100)}%` }}
              transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function KPI({ kpis, loading }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {CARDS.map((card, i) => (
        <KPICard
          key={card.key}
          card={card}
          value={kpis?.[card.key]}
          index={i}
          loading={loading}
        />
      ))}
    </div>
  );
}
