import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error('[API Error]', err?.response?.data?.message ?? err.message);
    return Promise.reject(err);
  }
);

export const fetchAllData = () => api.get('/data');
export const fetchFilteredData = (params) => api.get('/data/filter', { params });
export const fetchFilterMeta = () => api.get('/data/meta');
export const fetchKPIs = (params) => api.get('/analytics/kpi', { params });
export const fetchRisk = () => api.get('/analytics/risk');
export const fetchTrends = (params) => api.get('/analytics/trends', { params });
export const fetchGradeDistribution = (params) =>
  api.get('/analytics/grade-distribution', { params });

export default api;
