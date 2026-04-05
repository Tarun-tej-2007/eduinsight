import { motion } from 'framer-motion';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { Loader2 } from 'lucide-react';

// ─── Shared theme ───────────────────────────────────────────
const COLORS = {
  reading: '#6366f1',
  arithmetic: '#a78bfa',
  lineReading: '#38bdf8',
  lineArithmetic: '#fb923c',
  donut: ['#6366f1', '#a78bfa', '#38bdf8', '#fb923c', '#f43f5e'],
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-black/90 border border-white/10 rounded-xl px-4 py-3 shadow-2xl">
      {label && <p className="font-mono text-xs text-white/40 mb-2 uppercase tracking-widest">{label}</p>}
      {payload.map((entry, i) => (
        <p key={i} className="font-body text-sm" style={{ color: entry.color }}>
          {entry.name}: <span className="font-mono font-medium">{Number(entry.value).toFixed(1)}%</span>
        </p>
      ))}
    </div>
  );
};

// ─── Loading state ───────────────────────────────────────────
function ChartLoading() {
  return (
    <div className="flex items-center justify-center h-48 gap-2 text-white/30">
      <Loader2 size={18} className="animate-spin" />
      <span className="font-mono text-sm">Loading chart…</span>
    </div>
  );
}

function ChartEmpty() {
  return (
    <div className="flex items-center justify-center h-48 text-white/20 font-mono text-sm">
      No data for selected filters
    </div>
  );
}

function ChartWrapper({ title, subtitle, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card p-5 flex flex-col gap-4"
    >
      <div>
        <p className="font-display font-semibold text-white/90 text-base">{title}</p>
        {subtitle && <p className="font-body text-xs text-white/40 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </motion.div>
  );
}

// ─── Reading Bar Chart ────────────────────────────────────────
export function ReadingBarChart({ data, loading }) {
  const chartData = data?.filter((d) => d.category === 'Reading') ?? [];

  return (
    <ChartWrapper
      title="Reading Proficiency"
      subtitle="Avg % by level — Paragraph & Story"
    >
      {loading ? <ChartLoading /> : chartData.length === 0 ? <ChartEmpty /> : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} barCategoryGap="35%">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="level" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="avgPercentage" name="Avg %" fill={COLORS.reading} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </ChartWrapper>
  );
}

// ─── Arithmetic Bar Chart ─────────────────────────────────────
export function ArithmeticBarChart({ data, loading }) {
  const chartData = data?.filter((d) => d.category === 'Arithmetic') ?? [];

  return (
    <ChartWrapper
      title="Arithmetic Proficiency"
      subtitle="Avg % by level — Subtraction & Division"
    >
      {loading ? <ChartLoading /> : chartData.length === 0 ? <ChartEmpty /> : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} barCategoryGap="35%">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="level" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="avgPercentage" name="Avg %" fill={COLORS.arithmetic} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </ChartWrapper>
  );
}

// ─── Trend Line Chart ─────────────────────────────────────────
export function TrendLineChart({ data, loading }) {
  return (
    <ChartWrapper
      title="Year-over-Year Trends"
      subtitle="Reading vs Arithmetic performance trajectory"
    >
      {loading ? <ChartLoading /> : !data?.length ? <ChartEmpty /> : (
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="year" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(v) => (
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, fontFamily: 'JetBrains Mono' }}>{v}</span>
              )}
            />
            <Line
              type="monotone"
              dataKey="Reading"
              stroke={COLORS.lineReading}
              strokeWidth={2}
              dot={{ r: 3, fill: COLORS.lineReading, strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="Arithmetic"
              stroke={COLORS.lineArithmetic}
              strokeWidth={2}
              dot={{ r: 3, fill: COLORS.lineArithmetic, strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </ChartWrapper>
  );
}

// ─── Grade Distribution Donut ─────────────────────────────────
const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
  if (percent < 0.06) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      fontSize={11} fontFamily="JetBrains Mono" fontWeight="500">
      {name}
    </text>
  );
};

export function GradeDonutChart({ data, loading }) {
  return (
    <ChartWrapper
      title="Grade Score Distribution"
      subtitle="Proportion of A–F scores across all records"
    >
      {loading ? <ChartLoading /> : !data?.length ? <ChartEmpty /> : (
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={90}
              dataKey="count"
              nameKey="grade"
              labelLine={false}
              label={renderCustomLabel}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS.donut[i % COLORS.donut.length]} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const { name, value } = payload[0];
                return (
                  <div className="bg-black/90 border border-white/10 rounded-xl px-4 py-3">
                    <p className="font-mono text-xs text-white/40 mb-1">Grade {name}</p>
                    <p className="font-mono text-white font-medium">{value} records</p>
                  </div>
                );
              }}
            />
            <Legend
              formatter={(v) => (
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, fontFamily: 'JetBrains Mono' }}>
                  Grade {v}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </ChartWrapper>
  );
}
