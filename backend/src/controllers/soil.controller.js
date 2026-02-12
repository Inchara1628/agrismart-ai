import SoilTest from '../models/SoilTest.js';
import User from '../models/User.js';
import fs from 'fs'; // 👈 ADD THIS

// Optimal NPK and pH values for crops
const CROP_OPTIMAL_VALUES = {
  'Rice': { N: 80, P: 50, K: 40, pH: 6.5 },
  'Wheat': { N: 70, P: 40, K: 30, pH: 6.5 },
  'Cotton': { N: 60, P: 30, K: 50, pH: 7.0 },
  'Maize': { N: 75, P: 45, K: 35, pH: 6.0 },
  'Sugarcane': { N: 85, P: 55, K: 60, pH: 6.5 },
  'Tomato': { N: 75, P: 55, K: 60, pH: 6.5 },
  'Potato': { N: 70, P: 50, K: 55, pH: 5.5 },
  'Onion': { N: 65, P: 45, K: 50, pH: 6.0 },
  'Chili': { N: 70, P: 50, K: 55, pH: 6.5 },
  'Groundnut': { N: 50, P: 60, K: 70, pH: 6.5 },
  'Soybean': { N: 55, P: 55, K: 60, pH: 6.5 },
  'Pulses': { N: 45, P: 50, K: 50, pH: 6.5 },
  'Millets': { N: 50, P: 40, K: 40, pH: 6.0 },
  'Coffee': { N: 65, P: 45, K: 55, pH: 5.5 },
  'Tea': { N: 70, P: 40, K: 50, pH: 5.0 },
};

// @desc    Analyze soil
// @route   POST /api/soil/analyze
// @access  Private
export const analyzeSoil = async (req, res) => {
  try {
    const { nitrogen, phosphorus, potassium, ph, soilType, cropType } = req.body;

    // Validation
    if (
      nitrogen === undefined ||
      phosphorus === undefined ||
      potassium === undefined ||
      ph === undefined ||
      !soilType ||
      !cropType
    ) {
      return res.status(400).json({
        success: false,
        message: 'All soil parameters are required',
      });
    }

    // Get optimal values for crop
    const optimal =
      CROP_OPTIMAL_VALUES[cropType] || { N: 70, P: 50, K: 50, pH: 6.5 };

    // Calculate individual scores
    const nitrogenScore = Math.max(0, 100 - Math.abs(nitrogen - optimal.N));
    const phosphorusScore = Math.max(0, 100 - Math.abs(phosphorus - optimal.P));
    const potassiumScore = Math.max(0, 100 - Math.abs(potassium - optimal.K));
    const phScore = Math.max(0, 100 - Math.abs((ph - optimal.pH) * 20));

    // Overall health score
    const healthScore = Math.round(
      (nitrogenScore + phosphorusScore + potassiumScore + phScore) / 4
    );

    // Determine score level
    let scoreLevel;
    if (healthScore >= 81) scoreLevel = 'Excellent';
    else if (healthScore >= 61) scoreLevel = 'Good';
    else if (healthScore >= 41) scoreLevel = 'Fair';
    else scoreLevel = 'Poor';

    // Identify deficiencies
    const deficiencies = [];

    if (nitrogen < optimal.N - 20) {
      deficiencies.push({
        nutrient: 'Nitrogen',
        severity: 'High',
        message: `Nitrogen is ${
          optimal.N - nitrogen
        } units below optimal. Plants may show yellowing leaves and stunted growth.`,
      });
    } else if (nitrogen < optimal.N - 10) {
      deficiencies.push({
        nutrient: 'Nitrogen',
        severity: 'Moderate',
        message: `Nitrogen is slightly below optimal. Consider supplementation.`,
      });
    }

    if (phosphorus < optimal.P - 15) {
      deficiencies.push({
        nutrient: 'Phosphorus',
        severity: 'High',
        message: `Phosphorus is ${
          optimal.P - phosphorus
        } units below optimal. May affect root development and flowering.`,
      });
    } else if (phosphorus < optimal.P - 8) {
      deficiencies.push({
        nutrient: 'Phosphorus',
        severity: 'Moderate',
        message: `Phosphorus is slightly below optimal.`,
      });
    }

    if (potassium < optimal.K - 15) {
      deficiencies.push({
        nutrient: 'Potassium',
        severity: 'High',
        message: `Potassium is ${
          optimal.K - potassium
        } units below optimal. May affect fruit quality and disease resistance.`,
      });
    } else if (potassium < optimal.K - 8) {
      deficiencies.push({
        nutrient: 'Potassium',
        severity: 'Moderate',
        message: `Potassium is slightly below optimal.`,
      });
    }

    if (ph < 5.5) {
      deficiencies.push({
        nutrient: 'pH',
        severity: 'High',
        message: `Soil is too acidic (pH ${ph}). Nutrient availability is reduced.`,
      });
    } else if (ph > 7.5) {
      deficiencies.push({
        nutrient: 'pH',
        severity: 'High',
        message: `Soil is too alkaline (pH ${ph}). Iron and other nutrients may become unavailable.`,
      });
    }

    // Generate organic recommendations
    const organicFertilizers = [];
    const organicAmendments = [];
    let organicTotalCost = 0;

    if (nitrogen < optimal.N - 10) {
      organicFertilizers.push({
        name: 'Farmyard Compost',
        quantity: '500 kg/acre',
        application: 'Apply during land preparation, mix well with soil',
        cost: 2500,
        benefits:
          'Improves soil structure, water retention, and provides slow-release nitrogen',
      });
      organicFertilizers.push({
        name: 'Neem Cake',
        quantity: '200 kg/acre',
        application: 'Mix with soil 2 weeks before planting',
        cost: 3000,
        benefits:
          'Rich in nitrogen, also acts as natural pest repellent',
      });
      organicTotalCost += 5500;
    }

    if (phosphorus < optimal.P - 10) {
      organicFertilizers.push({
        name: 'Bone Meal',
        quantity: '150 kg/acre',
        application: 'Apply at base during planting',
        cost: 4500,
        benefits: 'Slow-release phosphorus, improves root development',
      });
      organicTotalCost += 4500;
    }

    if (potassium < optimal.K - 10) {
      organicFertilizers.push({
        name: 'Wood Ash',
        quantity: '100 kg/acre',
        application: 'Spread and mix with topsoil',
        cost: 1500,
        benefits:
          'Rich in potassium, also increases soil pH slightly',
      });
      organicTotalCost += 1500;
    }

    if (ph < 5.5) {
      organicAmendments.push({
        name: 'Agricultural Lime',
        quantity: '300 kg/acre',
        purpose: 'Increase soil pH',
        cost: 3000,
      });
      organicTotalCost += 3000;
    } else if (ph > 7.5) {
      organicAmendments.push({
        name: 'Sulfur',
        quantity: '50 kg/acre',
        purpose: 'Decrease soil pH',
        cost: 2000,
      });
      organicTotalCost += 2000;
    }

    // Generate chemical recommendations
    const chemicalFertilizers = [];
    let chemicalTotalCost = 0;

    if (nitrogen < optimal.N - 10) {
      chemicalFertilizers.push({
        name: 'Urea (46% N)',
        quantity: '100 kg/acre',
        application: 'Split application: 50% at sowing, 50% at 30 days',
        timing: 'Apply before irrigation',
        cost: 2200,
        safety:
          'Wear gloves. Avoid skin contact. Store in cool, dry place.',
      });
      chemicalTotalCost += 2200;
    }

    if (phosphorus < optimal.P - 10) {
      chemicalFertilizers.push({
        name: 'DAP (Diammonium Phosphate)',
        quantity: '75 kg/acre',
        application: 'Apply as basal dose during land preparation',
        timing: 'Mix well with soil before sowing',
        cost: 3000,
        safety:
          'Avoid inhalation. Use mask if applying in windy conditions.',
      });
      chemicalTotalCost += 3000;
    }

    if (potassium < optimal.K - 10) {
      chemicalFertilizers.push({
        name: 'MOP (Muriate of Potash)',
        quantity: '50 kg/acre',
        application: 'Apply in 2 splits: 50% basal, 50% at flowering',
        timing: 'Apply before irrigation',
        cost: 1800,
        safety:
          'Store away from moisture. Wear protective gear.',
      });
      chemicalTotalCost += 1800;
    }

    // Create soil test record
    const soilTest = await SoilTest.create({
      userId: req.user.id,
      soilData: {
        nitrogen,
        phosphorus,
        potassium,
        ph,
        soilType,
      },
      cropType,
      healthScore,
      scoreLevel,
      scores: {
        nitrogenScore: Math.round(nitrogenScore),
        phosphorusScore: Math.round(phosphorusScore),
        potassiumScore: Math.round(potassiumScore),
        phScore: Math.round(phScore),
      },
      deficiencies,
      recommendations: {
        organic: {
          fertilizers: organicFertilizers,
          amendments: organicAmendments,
          totalCost: organicTotalCost,
        },
        chemical: {
          fertilizers: chemicalFertilizers,
          totalCost: chemicalTotalCost,
        },
      },
      testDate: new Date(),
    });

    // Award points
    const user = await User.findById(req.user.id);
    user.totalPoints += 40;
    user.level = Math.floor(user.totalPoints / 500) + 1;
    await user.save();

    res.json({
      success: true,
      data: soilTest,
      pointsEarned: 40,
      message: 'Soil analysis completed successfully',
    });
  } catch (error) {
    console.error('Analyze soil error:', error);
    res.status(500).json({
      success: false,
      message: 'Error analyzing soil',
      error: error.message,
    });
  }
};

// @desc    Get soil test history
// @route   GET /api/soil/history
// @access  Private
export const getSoilHistory = async (req, res) => {
  try {
    const history = await SoilTest.find({ userId: req.user.id })
      .sort({ testDate: -1 })
      .limit(10)
      .select('-__v');

    res.json({
      success: true,
      data: history,
    });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching soil test history',
      error: error.message,
    });
  }
};

// @desc    Get specific soil test
// @route   GET /api/soil/:id
// @access  Private
export const getSoilTest = async (req, res) => {
  try {
    const soilTest = await SoilTest.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!soilTest) {
      return res.status(404).json({
        success: false,
        message: 'Soil test not found',
      });
    }

    res.json({
      success: true,
      data: soilTest,
    });
  } catch (error) {
    console.error('Get soil test error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching soil test',
      error: error.message,
    });
  }
};

// @desc    Detect soil type from image
// @route   POST /api/soil/detect-type
// @access  Private
export const detectSoilType = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided',
      });
    }

    // Simple color-based detection placeholder (using file path)
    const soilType = analyzeSoilFromImage(req.file.path);
    
    // Clean up uploaded file
    try {
      fs.unlinkSync(req.file.path);
    } catch (err) {
      console.warn('Failed to delete temp file:', err.message);
    }

    res.json({
      success: true,
      data: {
        soilType: soilType.type,
        confidence: soilType.confidence,
      },
    });
  } catch (error) {
    console.error('Detect soil type error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Simple soil type detection (placeholder - replace with actual ML)
function analyzeSoilFromImage(imagePath) {
  // Placeholder logic – currently ignores imagePath
  const soilTypes = ['sandy', 'loamy', 'black', 'red', 'clayey', 'alluvial'];
  const randomType = soilTypes[Math.floor(Math.random() * soilTypes.length)];
  
  return {
    type: randomType,
    confidence: Math.floor(Math.random() * 20) + 75, // 75–95%
  };
}
