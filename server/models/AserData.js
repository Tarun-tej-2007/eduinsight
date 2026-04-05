import mongoose from 'mongoose';

const aserDataSchema = new mongoose.Schema(
  {
    year: {
      type: Number,
      required: true,
      index: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    grade: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Reading', 'Arithmetic'],
    },
    level: {
      type: String,
      required: true,
      enum: ['Paragraph', 'Story', 'Subtraction', 'Division'],
    },
    percentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    gradeScore: {
      type: String,
      required: true,
      enum: ['A', 'B', 'C', 'D', 'F'],
    },
  },
  {
    timestamps: true,
    collection: 'aserData',
  }
);

// Compound indexes for common query patterns
aserDataSchema.index({ state: 1, year: 1 });
aserDataSchema.index({ category: 1, grade: 1 });

const AserData = mongoose.model('AserData', aserDataSchema);

export default AserData;
