import Sustainability from '../models/Sustainability.js';
import User from '../models/User.js';

const CARBON_SAVINGS = {
  organic: 50,
  water_conservation: 30,
  renewable_energy: 100,
  no_till: 40,
  crop_rotation: 35,
  composting: 25,
};

export const getSustainability = async (req, res) => {
  try {
    let sustainability = await Sustainability.findOne({ userId: req.user.id });

    if (!sustainability) {
      sustainability = await Sustainability.create({
        userId: req.user.id,
        practices: [],
        monthlyData: [],
        totalCarbonSaved: 0,
      });
    }

    res.json({
      success: true,
      data: sustainability,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const addPractice = async (req, res) => {
  try {
    const { type, name, description } = req.body;

    if (!type || !name) {
      return res.status(400).json({
        success: false,
        message: 'Practice type and name are required',
      });
    }

    let sustainability = await Sustainability.findOne({ userId: req.user.id });

    if (!sustainability) {
      sustainability = await Sustainability.create({
        userId: req.user.id,
        practices: [],
        monthlyData: [],
        totalCarbonSaved: 0,
      });
    }

    const carbonSaved = CARBON_SAVINGS[type] || 20;

    const practice = {
      type,
      name,
      carbonSaved,
      date: new Date(),
      description,
    };

    sustainability.practices.push(practice);
    sustainability.totalCarbonSaved += carbonSaved;

    const currentMonth = new Date().toISOString().slice(0, 7);
    const monthData = sustainability.monthlyData.find(m => m.month === currentMonth);

    if (monthData) {
      monthData.totalCarbonSaved += carbonSaved;
      monthData.practicesCount += 1;
    } else {
      sustainability.monthlyData.push({
        month: currentMonth,
        totalCarbonSaved: carbonSaved,
        practicesCount: 1,
      });
    }

    sustainability.updateLevel();
    sustainability.checkBadges();

    await sustainability.save();

    const user = await User.findById(req.user.id);
    const pointsEarned = 30;
    user.totalPoints += pointsEarned;
    await user.save();

    res.json({
      success: true,
      data: sustainability,
      pointsEarned,
      message: 'Sustainable practice added successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMonthlyData = async (req, res) => {
  try {
    const sustainability = await Sustainability.findOne({ userId: req.user.id });

    if (!sustainability) {
      return res.json({
        success: true,
        data: [],
      });
    }

    const monthlyData = sustainability.monthlyData
      .sort((a, b) => new Date(a.month) - new Date(b.month))
      .slice(-12);

    res.json({
      success: true,
      data: monthlyData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await Sustainability.find()
      .populate('userId', 'name farmName')
      .sort({ totalCarbonSaved: -1 })
      .limit(10);

    const formattedLeaderboard = leaderboard.map((item, index) => ({
      rank: index + 1,
      name: item.userId.name,
      farmName: item.userId.farmName,
      carbonSaved: item.totalCarbonSaved,
      level: item.level,
      badges: item.badges.length,
    }));

    res.json({
      success: true,
      data: formattedLeaderboard,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTips = async (req, res) => {
  try {
    const tips = [
      {
        id: 1,
        title: 'Switch to Organic Farming',
        titleKn: 'ಸಾವಯವ ಕೃಷಿಗೆ ಬದಲಾಯಿಸಿ',
        description: 'Reduce chemical usage and improve soil health naturally',
        descriptionKn: 'ರಾಸಾಯನಿಕ ಬಳಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಿ ಮತ್ತು ಮಣ್ಣಿನ ಆರೋಗ್ಯವನ್ನು ನೈಸರ್ಗಿಕವಾಗಿ ಸುಧಾರಿಸಿ',
        carbonSavings: 50,
        difficulty: 'Medium',
        icon: '🌱',
      },
      {
        id: 2,
        title: 'Install Drip Irrigation',
        titleKn: 'ಡ್ರಿಪ್ ನೀರಾವರಿ ಸ್ಥಾಪಿಸಿ',
        description: 'Save 50% water and reduce energy consumption',
        descriptionKn: '50% ನೀರು ಉಳಿಸಿ ಮತ್ತು ಶಕ್ತಿ ಬಳಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಿ',
        carbonSavings: 30,
        difficulty: 'Easy',
        icon: '💧',
      },
      {
        id: 3,
        title: 'Use Solar Pumps',
        titleKn: 'ಸೌರ ಪಂಪ್ಗಳನ್ನು ಬಳಸಿ',
        description: 'Switch to renewable energy and reduce electricity bills',
        descriptionKn: 'ನವೀಕರಿಸಬಹುದಾದ ಶಕ್ತಿಗೆ ಬದಲಾಯಿಸಿ ಮತ್ತು ವಿದ್ಯುತ್ ಬಿಲ್ಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಿ',
        carbonSavings: 100,
        difficulty: 'Hard',
        icon: '☀️',
      },
      {
        id: 4,
        title: 'Practice Crop Rotation',
        titleKn: 'ಬೆಳೆ ಸರದಿ ಅಭ್ಯಾಸ ಮಾಡಿ',
        description: 'Improve soil fertility and reduce pest problems',
        descriptionKn: 'ಮಣ್ಣಿನ ಫಲವತ್ತತೆ ಸುಧಾರಿಸಿ ಮತ್ತು ಕೀಟ ಸಮಸ್ಯೆಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಿ',
        carbonSavings: 35,
        difficulty: 'Easy',
        icon: '🔄',
      },
      {
        id: 5,
        title: 'Start Composting',
        titleKn: 'ಕಂಪೋಸ್ಟಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ',
        description: 'Convert farm waste into valuable organic fertilizer',
        descriptionKn: 'ಕೃಷಿ ತ್ಯಾಜ್ಯವನ್ನು ಬೆಲೆಬಾಳುವ ಸಾವಯವ ಗೊಬ್ಬರವಾಗಿ ಪರಿವರ್ತಿಸಿ',
        carbonSavings: 25,
        difficulty: 'Easy',
        icon: '♻️',
      },
      {
        id: 6,
        title: 'Adopt No-Till Farming',
        titleKn: 'ನೋ-ಟಿಲ್ ಕೃಷಿಯನ್ನು ಅಳವಡಿಸಿಕೊಳ್ಳಿ',
        description: 'Reduce soil erosion and carbon emissions from tilling',
        descriptionKn: 'ಮಣ್ಣಿನ ಸವೆತ ಮತ್ತು ಉಳುಮೆಯಿಂದ ಕಾರ್ಬನ್ ಹೊರಸೂಸುವಿಕೆ ಕಡಿಮೆ ಮಾಡಿ',
        carbonSavings: 40,
        difficulty: 'Medium',
        icon: '🚜',
      },
    ];

    res.json({
      success: true,
      data: tips,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
