import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw, Database } from 'lucide-react';
import VideoPlayer from './VideoPlayer';
import KPI from './KPI';
import Filters from './Filters';
import {
  ReadingBarChart,
  ArithmeticBarChart,
  TrendLineChart,
  GradeDonutChart,
} from './ChartComponents';
import PriorityPanel from './PriorityPanel';
import { useDashboard } from '../hooks/useDashboard';

function ErrorBanner({ message, onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between gap-4 p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300"
    >
      <div className="flex items-center gap-3">
        <AlertCircle size={16} className="shrink-0" />
        <span className="font-body text-sm">{message}</span>
      </div>
      <button
        onClick={onRetry}
        className="flex items-center gap-1.5 text-xs font-mono hover:text-white transition-colors shrink-0"
      >
        <RefreshCw size={12} /> Retry
      </button>
    </motion.div>
  );
}

export default function Dashboard() {
  const {
    filters,
    updateFilter,
    meta,
    kpis,
    riskData,
    trends,
    gradeDistribution,
    chartData,
    loading,
    error,
    refetch,
  } = useDashboard();

  return (
    <section id="dashboard" className="relative min-h-screen py-16 px-4 sm:px-6 lg:px-8 xl:px-12 overflow-hidden">
      {/* Background video */}
      <VideoPlayer />
      
      {/* Subtle top gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-48 pointer-events-none z-20"
        style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.8) 100%)',
        }}
      />

      <div className="relative w-full z-30">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 mb-3">
            <Database size={14} className="text-white/30" />
            <span className="font-mono text-xs sm:text-sm text-white/30 tracking-widest uppercase">
              Live Data · ASER India
            </span>
          </div>
          <h2 className="font-display font-bold text-white leading-tight"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Action Intelligence
            <span className="text-white/30"> Dashboard</span>
          </h2>
          <p className="font-body text-white/40 mt-2 max-w-3xl text-sm sm:text-base leading-relaxed">
            District-level learning outcomes from real ASER field surveys — filtered,
            analysed, and ranked for immediate action.
          </p>
        </motion.div>

        {/* Error */}
        {error && <div className="mb-6"><ErrorBanner message={error} onRetry={refetch} /></div>}

        {/* Filters */}
        <div className="mb-6">
          <Filters filters={filters} updateFilter={updateFilter} meta={meta} />
        </div>

        {/* KPI Cards */}
        <div className="mb-6">
          <KPI kpis={kpis} loading={loading} />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-6 mb-8">
          <ReadingBarChart data={chartData} loading={loading} />
          <ArithmeticBarChart data={chartData} loading={loading} />
          <TrendLineChart data={trends} loading={loading} />
          <GradeDonutChart data={gradeDistribution} loading={loading} />
        </div>

        {/* Priority Panel — full width */}
        <PriorityPanel riskData={riskData} loading={loading} />

        {/* Footer note */}
        <motion.p
          className="text-center text-white/15 font-mono text-xs sm:text-sm mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          EduInsight · Data sourced from MongoDB aserData collection · All rights reserved
        </motion.p>
      </div>
    </section>
  );
}
