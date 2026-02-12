import mongoose from 'mongoose';

const soilTestSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  soilData: {
    nitrogen: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    phosphorus: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    potassium: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    ph: {
      type: Number,
      required: true,
      min: 4,
      max: 9,
    },
    soilType: {
      type: String,
      required: true,
    },
  },
  cropType: {
    type: String,
    required: true,
  },
  healthScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  scoreLevel: {
    type: String,
    enum: ['Poor', 'Fair', 'Good', 'Excellent'],
    required: true,
  },
  scores: {
    nitrogenScore: Number,
    phosphorusScore: Number,
    potassiumScore: Number,
    phScore: Number,
  },
  deficiencies: [{
    nutrient: String,
    severity: String,
    message: String,
  }],
  recommendations: {
    organic: {
      fertilizers: [{
        name: String,
        quantity: String,
        application: String,
        cost: Number,
        benefits: String,
      }],
      amendments: [{
        name: String,
        quantity: String,
        purpose: String,
        cost: Number,
      }],
      totalCost: Number,
    },
    chemical: {
      fertilizers: [{
        name: String,
        quantity: String,
        application: String,
        timing: String,
        cost: Number,
        safety: String,
      }],
      totalCost: Number,
    },
  },
  testDate: {
    type: Date,
    default: Date.now,
    index: true,
  },
}, {
  timestamps: true,
});

// Index for efficient querying
soilTestSchema.index({ userId: 1, testDate: -1 });

export default mongoose.model('SoilTest', soilTestSchema);