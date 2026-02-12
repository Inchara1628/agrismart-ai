import mongoose from 'mongoose';
const sustainabilitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  practices: [{
    type: {
      type: String,
      enum: ['organic', 'water_conservation', 'renewable_energy', 'no_till', 'crop_rotation', 'composting'],
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    carbonSaved: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    description: String,
  }],
  monthlyData: [{
    month: {
      type: String,
      required: true,
    },
    totalCarbonSaved: {
      type: Number,
      default: 0,
    },
    practicesCount: {
      type: Number,
      default: 0,
    },
  }],
  totalCarbonSaved: {
    type: Number,
    default: 0,
  },
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced', 'expert'],
    default: 'beginner',
  },
  badges: [{
    name: String,
    earnedAt: {
      type: Date,
      default: Date.now,
    },
    icon: String,
  }],
}, {
  timestamps: true,
});

sustainabilitySchema.methods.updateLevel = function() {
  if (this.totalCarbonSaved >= 1000) {
    this.level = 'expert';
  } else if (this.totalCarbonSaved >= 500) {
    this.level = 'advanced';
  } else if (this.totalCarbonSaved >= 200) {
    this.level = 'intermediate';
  } else {
    this.level = 'beginner';
  }
};

sustainabilitySchema.methods.checkBadges = function() {
  const milestones = [
    { carbon: 100, name: 'Eco Warrior', icon: '🌱' },
    { carbon: 250, name: 'Green Champion', icon: '🌿' },
    { carbon: 500, name: 'Carbon Hero', icon: '🏆' },
    { carbon: 1000, name: 'Planet Savior', icon: '🌍' },
  ];

  milestones.forEach(milestone => {
    if (this.totalCarbonSaved >= milestone.carbon) {
      const hasBadge = this.badges.some(b => b.name === milestone.name);
      if (!hasBadge) {
        this.badges.push({
          name: milestone.name,
          icon: milestone.icon,
        });
      }
    }
  });
};

const Sustainability = mongoose.model('Sustainability', sustainabilitySchema);

export default Sustainability;