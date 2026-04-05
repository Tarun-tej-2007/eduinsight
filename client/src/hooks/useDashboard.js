import { useState, useEffect, useCallback } from 'react';
import {
  fetchKPIs,
  fetchRisk,
  fetchTrends,
  fetchGradeDistribution,
  fetchFilterMeta,
  fetchFilteredData,
} from '../utils/api';

export function useDashboard() {
  const [filters, setFilters] = useState({
    state: 'all',
    year: 'all',
    grade: 'all',
    category: 'all',
  });

  const [meta, setMeta] = useState({ states: [], years: [], grades: [], categories: [] });
  const [kpis, setKpis] = useState(null);
  const [riskData, setRiskData] = useState([]);
  const [trends, setTrends] = useState([]);
  const [gradeDistribution, setGradeDistribution] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch filter options once
  useEffect(() => {
    fetchFilterMeta()
      .then((res) => setMeta(res.data.meta))
      .catch(() => {});
  }, []);

  // Fetch all dashboard data when filters change
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);

    const params = Object.fromEntries(
      Object.entries(filters).filter(([, v]) => v !== 'all')
    );

    try {
      const [kpiRes, riskRes, trendRes, gradeRes, rawRes] = await Promise.all([
        fetchKPIs(params),
        fetchRisk(),
        fetchTrends({ state: params.state }),
        fetchGradeDistribution({ state: params.state, year: params.year }),
        fetchFilteredData(params),
      ]);

      setKpis(kpiRes.data.kpis);
      setRiskData(riskRes.data.data);
      setTrends(trendRes.data.data);
      setGradeDistribution(gradeRes.data.data);

      // Build chart data from raw filtered data
      const byLevel = {};
      rawRes.data.data.forEach((r) => {
        if (!byLevel[r.level]) byLevel[r.level] = { level: r.level, values: [], category: r.category };
        byLevel[r.level].values.push(r.percentage);
      });

      const transformed = Object.values(byLevel).map((l) => ({
        level: l.level,
        category: l.category,
        avgPercentage: parseFloat(
          (l.values.reduce((a, b) => a + b, 0) / l.values.length).toFixed(1)
        ),
      }));
      setChartData(transformed);
    } catch (err) {
      setError('Failed to load dashboard data. Ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return {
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
    refetch: loadData,
  };
}
