import AserData from '../models/AserData.js';

// GET /api/data — return all records
export const getAllData = async (req, res) => {
  try {
    const data = await AserData.find({}).lean();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/data/filter — filters: state, year, grade, category
export const getFilteredData = async (req, res) => {
  try {
    const { state, year, grade, category } = req.query;
    const query = {};

    if (state && state !== 'all') query.state = state;
    if (year && year !== 'all') query.year = Number(year);
    if (grade && grade !== 'all') query.grade = grade;
    if (category && category !== 'all') query.category = category;

    const data = await AserData.find(query).lean();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/data/meta — distinct values for filter dropdowns
export const getFilterMeta = async (req, res) => {
  try {
    const [states, years, grades] = await Promise.all([
      AserData.distinct('state'),
      AserData.distinct('year'),
      AserData.distinct('grade'),
    ]);

    res.json({
      success: true,
      meta: {
        states: states.sort(),
        years: years.sort((a, b) => b - a),
        grades: grades.sort(),
        categories: ['Reading', 'Arithmetic'],
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/analytics/kpi
export const getKPIs = async (req, res) => {
  try {
    const { state, year, grade } = req.query;
    const query = {};
    if (state && state !== 'all') query.state = state;
    if (year && year !== 'all') query.year = Number(year);
    if (grade && grade !== 'all') query.grade = grade;

    const [readingAgg, arithmeticAgg, belowGradeAgg] = await Promise.all([
      AserData.aggregate([
        { $match: { ...query, category: 'Reading' } },
        { $group: { _id: null, avg: { $avg: '$percentage' } } },
      ]),
      AserData.aggregate([
        { $match: { ...query, category: 'Arithmetic' } },
        { $group: { _id: null, avg: { $avg: '$percentage' } } },
      ]),
      AserData.aggregate([
        { $match: query },
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            belowGrade: {
              $sum: {
                $cond: [{ $in: ['$gradeScore', ['D', 'F']] }, 1, 0],
              },
            },
          },
        },
      ]),
    ]);

    const avgReading = readingAgg[0]?.avg ?? 0;
    const avgArithmetic = arithmeticAgg[0]?.avg ?? 0;
    const belowGradePercentage =
      belowGradeAgg[0]
        ? (belowGradeAgg[0].belowGrade / belowGradeAgg[0].total) * 100
        : 0;

    res.json({
      success: true,
      kpis: {
        avgReading: parseFloat(avgReading.toFixed(2)),
        avgArithmetic: parseFloat(avgArithmetic.toFixed(2)),
        belowGradePercentage: parseFloat(belowGradePercentage.toFixed(2)),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/analytics/risk — classify states: High / Medium / Low
export const getRiskAnalysis = async (req, res) => {
  try {
    const stateAgg = await AserData.aggregate([
      {
        $group: {
          _id: '$state',
          avgPercentage: { $avg: '$percentage' },
          totalRecords: { $sum: 1 },
          belowGrade: {
            $sum: {
              $cond: [{ $in: ['$gradeScore', ['D', 'F']] }, 1, 0],
            },
          },
        },
      },
      {
        $addFields: {
          belowGradeRate: {
            $multiply: [
              { $divide: ['$belowGrade', '$totalRecords'] },
              100,
            ],
          },
        },
      },
      { $sort: { belowGradeRate: -1 } },
    ]);

    const classified = stateAgg.map((s) => {
      let riskLevel;
      if (s.belowGradeRate >= 50 || s.avgPercentage < 40) {
        riskLevel = 'High';
      } else if (s.belowGradeRate >= 25 || s.avgPercentage < 65) {
        riskLevel = 'Medium';
      } else {
        riskLevel = 'Low';
      }

      return {
        state: s._id,
        avgPercentage: parseFloat(s.avgPercentage.toFixed(2)),
        belowGradeRate: parseFloat(s.belowGradeRate.toFixed(2)),
        riskLevel,
      };
    });

    res.json({ success: true, data: classified });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/analytics/trends — year-over-year by category
export const getTrends = async (req, res) => {
  try {
    const { state } = req.query;
    const matchQuery = {};
    if (state && state !== 'all') matchQuery.state = state;

    const trends = await AserData.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: { year: '$year', category: '$category' },
          avgPercentage: { $avg: '$percentage' },
        },
      },
      { $sort: { '_id.year': 1 } },
    ]);

    // Reshape for recharts
    const yearMap = {};
    trends.forEach(({ _id, avgPercentage }) => {
      const { year, category } = _id;
      if (!yearMap[year]) yearMap[year] = { year };
      yearMap[year][category] = parseFloat(avgPercentage.toFixed(2));
    });

    res.json({
      success: true,
      data: Object.values(yearMap).sort((a, b) => a.year - b.year),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/analytics/grade-distribution
export const getGradeDistribution = async (req, res) => {
  try {
    const { state, year } = req.query;
    const query = {};
    if (state && state !== 'all') query.state = state;
    if (year && year !== 'all') query.year = Number(year);

    const dist = await AserData.aggregate([
      { $match: query },
      { $group: { _id: '$gradeScore', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      success: true,
      data: dist.map((d) => ({ grade: d._id, count: d.count })),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
