import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [3, 'Name must be at least 3 characters'],
  },
  phone: {
    type: String,
    required: [true, 'Phone is required'],
    unique: true,
    match: [/^[0-9]{10}$/, 'Phone must be 10 digits'],
  },
  pin: {
    type: String,
    required: false,
    select: false,
  },
  location: {
    village: String,
    district: String,
    state: { type: String, default: 'Karnataka' },
    pincode: String,
    coordinates: [Number],
  },
  soilType: String,
  soilDetectionMethod: {
    type: String,
    default: 'MANUAL',
  },
  farmSize: Number,
  mainCrop: String,
  language: {
    type: String,
    default: 'kn',
  },
  totalPoints: {
    type: Number,
    default: 0,
  },
  level: {
    type: Number,
    default: 1,
  },
  badges: {
    type: [String],
    default: [],
  },
  streak: {
    type: Number,
    default: 0,
  },
  lastLogin: Date,
}, {
  timestamps: true,
});

// NO PRE-SAVE HOOK - We'll hash in controller instead

// Compare PIN
userSchema.methods.matchPin = async function(enteredPin) {
  if (!this.pin) return false;
  return await bcrypt.compare(enteredPin, this.pin);
};

export default mongoose.model('User', userSchema);