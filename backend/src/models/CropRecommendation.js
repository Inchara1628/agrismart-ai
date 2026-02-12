import mongoose from 'mongoose';
const cropRecommendationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  soilData: {
    nitrogen: {
      type: Number,
      required: true,
    },
    phosphorus: {
      type: Number,
      required: true,
    },
    potassium: {
      type: Number,
      required: true,
    },
    ph: {
      type: Number,
      required: true,
    },
  },
  climateData: {
    temperature: {
      type: Number,
      required: true,
    },
    humidity: {
      type: Number,
      required: true,
    },
    rainfall: {
      type: Number,
      required: true,
    },
  },
  recommendations: [{
    crop: String,
    confidence: Number,
    nameKn: String,
    season: String,
    seasonKn: String,
    duration: String,
    durationKn: String,
    avgYield: String,
    avgYieldKn: String,
    profitRange: String,
    profitRangeKn: String,
    waterReq: String,
    waterReqKn: String,
    image: String,
  }],
  topRecommendation: {
    type: String,
    required: true,
  },
  suitabilityScore: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

const CropRecommendation = mongoose.model('CropRecommendation', cropRecommendationSchema);

export default CropRecommendation;