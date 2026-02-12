import mongoose from 'mongoose';
const marketPriceSchema = new mongoose.Schema({
  crop: {
    type: String,
    required: true,
  },
  prices: [{
    date: {
      type: Date,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    market: {
      type: String,
      default: 'Average',
    },
    state: {
      type: String,
      default: 'Karnataka',
    },
  }],
  predictions: [{
    date: {
      type: Date,
      required: true,
    },
    predictedPrice: {
      type: Number,
      required: true,
    },
    confidence: {
      type: Number,
      default: 80,
    },
  }],
  trend: {
    type: String,
    enum: ['rising', 'falling', 'stable'],
    default: 'stable',
  },
  changePercent: {
    type: Number,
    default: 0,
  },
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

const MarketPrice = mongoose.model('MarketPrice', marketPriceSchema);

export default MarketPrice;