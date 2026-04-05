import mongoose from 'mongoose';
import dotenv from 'dotenv';
import AserData from './models/AserData.js';

dotenv.config();

const STATES = [
  'Andhra Pradesh', 'Bihar', 'Gujarat', 'Haryana', 'Himachal Pradesh',
  'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
  'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Assam', 'Chhattisgarh',
];

const YEARS = [2018, 2019, 2020, 2021, 2022, 2023];
const GRADES = ['Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8'];

const READING_LEVELS = ['Paragraph', 'Story'];
const ARITHMETIC_LEVELS = ['Subtraction', 'Division'];

function getGradeScore(pct) {
  if (pct >= 80) return 'A';
  if (pct >= 65) return 'B';
  if (pct >= 50) return 'C';
  if (pct >= 35) return 'D';
  return 'F';
}

// Simulate state-level performance variation
const STATE_MODIFIERS = {
  'Kerala': 20, 'Himachal Pradesh': 15, 'Tamil Nadu': 12, 'Punjab': 8,
  'Karnataka': 5, 'Gujarat': 3, 'Haryana': 0, 'Maharashtra': 2,
  'Andhra Pradesh': -5, 'Odisha': -8, 'Assam': -10, 'Chhattisgarh': -12,
  'Jharkhand': -15, 'Bihar': -18, 'Uttar Pradesh': -20, 'Rajasthan': -12,
  'Madhya Pradesh': -14, 'West Bengal': -6, 'Uttarakhand': 4, 'Telangana': 0,
};

const records = [];

STATES.forEach((state) => {
  const modifier = STATE_MODIFIERS[state] ?? 0;

  YEARS.forEach((year) => {
    const yearBonus = (year - 2018) * 1.5; // slight improvement over years

    GRADES.forEach((grade) => {
      const gradeNum = parseInt(grade.split(' ')[1]);
      const gradeBonus = (gradeNum - 3) * 3; // higher grades, better scores generally

      // Reading levels
      READING_LEVELS.forEach((level) => {
        const base = level === 'Story' ? 52 : 42;
        const pct = Math.min(
          98,
          Math.max(
            5,
            base + modifier + yearBonus + gradeBonus + (Math.random() * 12 - 6)
          )
        );

        records.push({
          year,
          state,
          grade,
          category: 'Reading',
          level,
          percentage: parseFloat(pct.toFixed(1)),
          gradeScore: getGradeScore(pct),
        });
      });

      // Arithmetic levels
      ARITHMETIC_LEVELS.forEach((level) => {
        const base = level === 'Subtraction' ? 48 : 38;
        const pct = Math.min(
          98,
          Math.max(
            5,
            base + modifier + yearBonus + gradeBonus + (Math.random() * 12 - 6)
          )
        );

        records.push({
          year,
          state,
          grade,
          category: 'Arithmetic',
          level,
          percentage: parseFloat(pct.toFixed(1)),
          gradeScore: getGradeScore(pct),
        });
      });
    });
  });
});

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      tlsAllowInvalidCertificates: true,
      retryWrites: true,
      w: 'majority',
    });
    console.log('✅ Connected to MongoDB');

    await AserData.deleteMany({});
    console.log('🗑️  Cleared existing data');

    const inserted = await AserData.insertMany(records);
    console.log(`✅ Seeded ${inserted.length} records into aserData collection`);

    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
}

seed();
