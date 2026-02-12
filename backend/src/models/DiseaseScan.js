import mongoose from 'mongoose';
const diseaseScanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  plant: {
    type: String,
    required: true,
  },
  disease: {
    type: String,
    required: true,
  },
  diseaseKn: {
    type: String,
    required: true,
  },
  confidence: {
    type: Number,
    required: true,
  },
  severity: {
    level: String,
    levelKn: String,
    color: String,
  },
  treatment: {
    organic: [String],
    organicKn: [String],
    chemical: [String],
    chemicalKn: [String],
    prevention: [String],
    preventionKn: [String],
  },
  isHealthy: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

const DiseaseScan = mongoose.model('DiseaseScan', diseaseScanSchema);

export default DiseaseScan;