import express from 'express';
import {
  getAllData,
  getFilteredData,
  getFilterMeta,
  getKPIs,
  getRiskAnalysis,
  getTrends,
  getGradeDistribution,
} from '../controllers/dataController.js';

const router = express.Router();

// Data routes
router.get('/data', getAllData);
router.get('/data/filter', getFilteredData);
router.get('/data/meta', getFilterMeta);

// Analytics routes
router.get('/analytics/kpi', getKPIs);
router.get('/analytics/risk', getRiskAnalysis);
router.get('/analytics/trends', getTrends);
router.get('/analytics/grade-distribution', getGradeDistribution);

export default router;
