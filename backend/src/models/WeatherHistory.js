import mongoose from 'mongoose';

const weatherHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  location: {
    city: {
      type: String,
      required: true,
    },
    country: String,
    coordinates: {
      lat: Number,
      lon: Number,
    },
  },
  current: {
    temp: Number,
    feelsLike: Number,
    humidity: Number,
    pressure: Number,
    windSpeed: Number,
    visibility: Number,
    uvIndex: Number,
    weather: String,
    description: String,
    icon: String,
  },
  forecast: [{
    date: Date,
    tempMin: Number,
    tempMax: Number,
    weather: String,
    description: String,
    icon: String,
    precipitation: Number,
    humidity: Number,
    windSpeed: Number,
  }],
  fetchedAt: {
    type: Date,
    default: Date.now,   // ⬅️ removed `index: true` here
  },
}, {
  timestamps: true,
});

// Index for efficient querying
weatherHistorySchema.index({ userId: 1, fetchedAt: -1 });

// TTL index - auto delete records older than 7 days
weatherHistorySchema.index({ fetchedAt: 1 }, { expireAfterSeconds: 604800 });

export default mongoose.model('WeatherHistory', weatherHistorySchema);
