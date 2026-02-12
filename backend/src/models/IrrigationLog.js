import mongoose from 'mongoose';

const irrigationLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    cropType: {
      type: String,
      required: true,
    },
    farmSize: {
      type: Number,
      required: true,
    },
    soilType: {
      type: String,
      required: true,
    },
    weatherData: {
      temperature: Number,
      humidity: Number,
      rainfall: Number,
      forecast: [
        {
          date: Date,
          precipitation: Number,
          temp: Number,
        },
      ],
    },
    waterNeeded: {
      type: Number,
      required: true,
    },
    waterPerAcre: Number,
    irrigationRecommended: {
      type: Boolean,
      required: true,
    },
    reason: {
      type: String,
      required: true,
    },
    bestTime: String,
    cost: {
      estimated: Number,
      dripCost: Number,
      floodCost: Number,
    },
    scheduledDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    completedAt: Date,
  },
  {
    timestamps: true,
  }
);

// Indexes
irrigationLogSchema.index({ userId: 1, scheduledDate: -1 });
irrigationLogSchema.index({ userId: 1, completed: 1 });

const IrrigationLog = mongoose.model('IrrigationLog', irrigationLogSchema);
export default IrrigationLog;
