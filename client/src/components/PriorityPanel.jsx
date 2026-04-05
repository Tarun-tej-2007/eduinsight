import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, ShieldCheck, Shield, Loader2, TrendingDown } from 'lucide-react';

const RISK_CONFIG = {
  High: {
    icon: AlertTriangle,
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    dot: 'bg-rose-400',
    label: 'HIGH RISK',
  },
  Medium: {
    icon: Shield,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    dot: 'bg-amber-400',
    label: 'MEDIUM',
  },
  Low: {
    icon: ShieldCheck,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    label: 'LOW RISK',
  },
};

function RiskRow({ item, index }) {
  const cfg = RISK_CONFIG[item.riskLevel];
  const Icon = cfg.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center gap-4 p-3.5 rounded-xl border ${cfg.border} ${cfg.bg} group hover:brightness-110 transition-all`}
    >
      {/* Rank */}
      <span className="font-mono text-xs text-white/20 w-5 text-right shrink-0">
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* Icon */}
      <Icon size={14} className={`${cfg.color} shrink-0`} />

      {/* State name */}
      <span className="font-body text-white/80 text-sm flex-1 truncate">{item.state}</span>

      {/* Below-grade rate */}
      <div className="flex flex-col items-end shrink-0">
        <span className="font-mono text-xs text-white/40">below grade</span>
        <span className={`font-mono font-semibold text-sm ${cfg.color}`}>
          {item.belowGradeRate.toFixed(1)}%
        </span>
      </div>

      {/* Avg */}
      <div className="flex flex-col items-end shrink-0 hidden sm:flex">
        <span className="font-mono text-xs text-white/40">avg score</span>
        <span className="font-mono text-sm text-white/70">{item.avgPercentage.toFixed(1)}%</span>
      </div>

      {/* Badge */}
      <span className={`font-mono text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-lg border ${cfg.border} ${cfg.color} shrink-0`}>
        {cfg.label}
      </span>
    </motion.div>
  );
}

export default function PriorityPanel({ riskData, loading }) {
  const highRisk = riskData?.filter((d) => d.riskLevel === 'High') ?? [];
  const mediumRisk = riskData?.filter((d) => d.riskLevel === 'Medium') ?? [];
  const lowRisk = riskData?.filter((d) => d.riskLevel === 'Low') ?? [];

  // Show top high-risk first, then medium, then low, max 12 total
  const sorted = [...highRisk, ...mediumRisk, ...lowRisk].slice(0, 12);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass-card p-5 flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <TrendingDown size={15} className="text-rose-400" />
            <p className="font-display font-semibold text-white/90 text-base">
              Priority Risk States
            </p>
          </div>
          <p className="font-body text-xs text-white/40">
            Ranked by below-grade rate · High → Medium → Low
          </p>
        </div>

        {/* Summary pills */}
        {!loading && (
          <div className="hidden sm:flex items-center gap-2">
            {[
              { label: 'High', count: highRisk.length, color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' },
              { label: 'Med', count: mediumRisk.length, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
              { label: 'Low', count: lowRisk.length, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
            ].map(({ label, count, color }) => (
              <span key={label} className={`font-mono text-xs px-2.5 py-1 rounded-lg border ${color}`}>
                {count} {label}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* List */}
      <div className="flex flex-col gap-2">
        {loading ? (
          <div className="flex items-center justify-center h-32 gap-2 text-white/30">
            <Loader2 size={18} className="animate-spin" />
            <span className="font-mono text-sm">Analysing risk…</span>
          </div>
        ) : sorted.length === 0 ? (
          <div className="text-center py-10 text-white/20 font-mono text-sm">
            No risk data available
          </div>
        ) : (
          <AnimatePresence>
            {sorted.map((item, i) => (
              <RiskRow key={item.state} item={item} index={i} />
            ))}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
}
