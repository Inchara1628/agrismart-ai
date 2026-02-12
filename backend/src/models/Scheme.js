import mongoose from 'mongoose';
const schemeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  nameKn: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  descriptionKn: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['loan', 'subsidy', 'insurance', 'training', 'equipment', 'irrigation'],
    required: true,
  },
  eligibility: {
    minLandSize: {
      type: Number,
      default: 0,
    },
    maxLandSize: {
      type: Number,
      default: 1000,
    },
    cropTypes: [String],
    states: [String],
    maxIncome: Number,
  },
  benefits: {
    type: String,
    required: true,
  },
  benefitsKn: {
    type: String,
    required: true,
  },
  amount: {
    type: String,
    required: true,
  },
  applicationLink: {
    type: String,
    required: true,
  },
  deadline: Date,
  isActive: {
    type: Boolean,
    default: true,
  },
  authority: {
    type: String,
    required: true,
  },
  documents: [String],
}, {
  timestamps: true,
});

const Scheme = mongoose.model('Scheme', schemeSchema);

export default Scheme;