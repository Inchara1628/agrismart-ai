import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

export const register = async (req, res) => {
  try {
    const { name, phone, pin, location, soilType, soilDetectionMethod, farmSize, mainCrop, language } = req.body;

    console.log('Registration attempt:', { name, phone, hasPin: !!pin });

    const userExists = await User.findOne({ phone });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'Phone number already registered',
      });
    }

    if (pin && (pin.length !== 4 || !/^[0-9]{4}$/.test(pin))) {
      return res.status(400).json({
        success: false,
        message: 'PIN must be exactly 4 digits',
      });
    }

    const userData = {
      name,
      phone,
      location,
      soilType,
      soilDetectionMethod: soilDetectionMethod || 'MANUAL',
      farmSize,
      mainCrop,
      language: language || 'kn',
      totalPoints: 100,
      lastLogin: new Date(),
    };

    // Hash PIN BEFORE creating user
    if (pin) {
      userData.pin = await bcrypt.hash(pin, 10);
    }

    const user = await User.create(userData);

    console.log('User created successfully:', user._id);

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Registration successful! You earned 100 points!',
      token,
      user: {
        id: user._id,
        name: user.name,
        phone: user.phone,
        totalPoints: user.totalPoints,
        level: user.level,
        language: user.language,
        location: user.location,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { phone, pin } = req.body;

    const user = await User.findOne({ phone }).select('+pin');
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid phone number or PIN',
      });
    }

    if (!user.pin) {
      return res.status(401).json({
        success: false,
        message: 'No PIN set for this account',
      });
    }

    const isPinCorrect = await user.matchPin(pin);
    if (!isPinCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Invalid phone number or PIN',
      });
    }

    const today = new Date().setHours(0, 0, 0, 0);
    const lastLogin = user.lastLogin ? new Date(user.lastLogin).setHours(0, 0, 0, 0) : null;
    const daysDiff = lastLogin ? Math.floor((today - lastLogin) / (1000 * 60 * 60 * 24)) : 0;

    let streakBonus = 0;
    if (daysDiff === 1) {
      user.streak += 1;
      user.totalPoints += 10;
      if (user.streak === 7) {
        user.totalPoints += 200;
        streakBonus = 200;
        user.streak = 0;
      }
    } else if (daysDiff > 1) {
      user.streak = 1;
      user.totalPoints += 10;
    }

    user.lastLogin = new Date();
    user.level = Math.floor(user.totalPoints / 500) + 1;
    await user.save();

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Login successful!',
      token,
      streakBonus,
      user: {
        id: user._id,
        name: user.name,
        phone: user.phone,
        totalPoints: user.totalPoints,
        level: user.level,
        streak: user.streak,
        language: user.language,
        location: user.location,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message,
    });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching profile',
      error: error.message,
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const allowedUpdates = ['name', 'location', 'farmSize', 'mainCrop', 'language'];
    const updates = {};
    
    Object.keys(req.body).forEach(key => {
      if (allowedUpdates.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true, runValidators: true });

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error.message,
    });
  }
};

export const logout = async (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully',
  });
};