import Scheme from '../models/Scheme.js';
import User from '../models/User.js';

export const getAllSchemes = async (req, res) => {
  try {
    const { category, state } = req.query;
    const filter = { isActive: true };

    if (category) {
      filter.category = category;
    }

    if (state) {
      filter['eligibility.states'] = { $in: [state, 'All India'] };
    }

    const schemes = await Scheme.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: schemes.length,
      data: schemes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSchemeById = async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: 'Scheme not found',
      });
    }

    res.json({
      success: true,
      data: scheme,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const checkEligibility = async (req, res) => {
  try {
    const { schemeId } = req.params;
    const { landSize, cropType, annualIncome } = req.body;

    const scheme = await Scheme.findById(schemeId);

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: 'Scheme not found',
      });
    }

    const user = await User.findById(req.user.id);
    let isEligible = true;
    const reasons = [];

    if (landSize < scheme.eligibility.minLandSize) {
      isEligible = false;
      reasons.push(`Minimum land size required: ${scheme.eligibility.minLandSize} acres`);
    }

    if (landSize > scheme.eligibility.maxLandSize) {
      isEligible = false;
      reasons.push(`Maximum land size allowed: ${scheme.eligibility.maxLandSize} acres`);
    }

    if (scheme.eligibility.cropTypes && scheme.eligibility.cropTypes.length > 0) {
      if (!scheme.eligibility.cropTypes.includes(cropType) && !scheme.eligibility.cropTypes.includes('All crops')) {
        isEligible = false;
        reasons.push(`This scheme is only for: ${scheme.eligibility.cropTypes.join(', ')}`);
      }
    }

    if (scheme.eligibility.maxIncome && annualIncome > scheme.eligibility.maxIncome) {
      isEligible = false;
      reasons.push(`Maximum annual income limit: ₹${scheme.eligibility.maxIncome}`);
    }

    if (scheme.eligibility.states && scheme.eligibility.states.length > 0) {
      if (!scheme.eligibility.states.includes(user.state) && !scheme.eligibility.states.includes('All India')) {
        isEligible = false;
        reasons.push(`This scheme is only available in: ${scheme.eligibility.states.join(', ')}`);
      }
    }

    if (isEligible) {
      const pointsEarned = 10;
      user.totalPoints += pointsEarned;
      await user.save();

      res.json({
        success: true,
        isEligible: true,
        message: 'Congratulations! You are eligible for this scheme',
        scheme: {
          name: scheme.name,
          amount: scheme.amount,
          applicationLink: scheme.applicationLink,
          documents: scheme.documents,
        },
        pointsEarned,
      });
    } else {
      res.json({
        success: true,
        isEligible: false,
        message: 'You are not eligible for this scheme',
        reasons,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const seedSchemes = async (req, res) => {
  try {
    const count = await Scheme.countDocuments();
    if (count > 0) {
      return res.json({
        success: true,
        message: 'Schemes already exist',
      });
    }

    const schemes = [
      {
        name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
        nameKn: "ಪಿಎಂ-ಕಿಸಾನ್ (ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ)",
        description: "Income support of ₹6000 per year in three installments to all farmer families",
        descriptionKn: "ಎಲ್ಲಾ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹6000 ಆದಾಯ ಬೆಂಬಲ ಮೂರು ಕಂತುಗಳಲ್ಲಿ",
        category: "subsidy",
        eligibility: {
          minLandSize: 0,
          maxLandSize: 1000,
          states: ["All India"],
        },
        benefits: "Direct cash transfer of ₹2000 every 4 months",
        benefitsKn: "ಪ್ರತಿ 4 ತಿಂಗಳಿಗೆ ₹2000 ನೇರ ಹಣ ವರ್ಗಾವಣೆ",
        amount: "₹6000/year",
        applicationLink: "https://pmkisan.gov.in/",
        authority: "Central Government",
        documents: ["Aadhaar", "Bank Account", "Land Records"],
        isActive: true,
      },
      {
        name: "PMFBY (Pradhan Mantri Fasal Bima Yojana)",
        nameKn: "ಪಿಎಂಎಫ್ಬಿವೈ (ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬೀಮಾ ಯೋಜನಾ)",
        description: "Crop insurance scheme providing financial support to farmers in case of crop failure",
        descriptionKn: "ಬೆಳೆ ವಿಫಲತೆಯ ಸಂದರ್ಭದಲ್ಲಿ ರೈತರಿಗೆ ಹಣಕಾಸು ಬೆಂಬಲ ನೀಡುವ ಬೆಳೆ ವಿಮಾ ಯೋಜನೆ",
        category: "insurance",
        eligibility: {
          minLandSize: 0,
          cropTypes: ["All crops"],
          states: ["All India"],
        },
        benefits: "Coverage up to sum insured, low premium (2% for Kharif, 1.5% for Rabi)",
        benefitsKn: "ವಿಮಾ ಮೊತ್ತದವರೆಗೆ ರಕ್ಷಣೆ, ಕಡಿಮೆ ಪ್ರೀಮಿಯಂ",
        amount: "As per sum insured",
        applicationLink: "https://pmfby.gov.in",
        authority: "Central Government",
        documents: ["Aadhaar", "Land Records", "Bank Account", "Sowing Certificate"],
        isActive: true,
      },
      {
        name: "KCC (Kisan Credit Card)",
        nameKn: "ಕೆಸಿಸಿ (ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್)",
        description: "Short-term credit for farming operations at subsidized interest rates",
        descriptionKn: "ರಿಯಾಯಿತಿ ಬಡ್ಡಿ ದರದಲ್ಲಿ ಕೃಷಿ ಕಾರ್ಯಾಚರಣೆಗಳಿಗೆ ಅಲ್ಪಾವಧಿ ಸಾಲ",
        category: "loan",
        eligibility: {
          minLandSize: 0,
          states: ["All India"],
        },
        benefits: "Credit up to ₹3 lakh at 4% interest, flexible repayment",
        benefitsKn: "4% ಬಡ್ಡಿಯಲ್ಲಿ ₹3 ಲಕ್ಷದವರೆಗೆ ಸಾಲ",
        amount: "Up to ₹3 lakh",
        applicationLink: "https://www.nabard.org/kcc.aspx",
        authority: "Central Government",
        documents: ["Aadhaar", "Land Records", "Bank Account"],
        isActive: true,
      },
      {
        name: "PKVY (Paramparagat Krishi Vikas Yojana)",
        nameKn: "ಪಿಕೆವಿವೈ (ಪರಂಪರಾಗತ ಕೃಷಿ ವಿಕಾಸ್ ಯೋಜನಾ)",
        description: "Organic farming promotion with financial assistance",
        descriptionKn: "ಹಣಕಾಸು ಸಹಾಯದೊಂದಿಗೆ ಸಾವಯವ ಕೃಷಿ ಪ್ರಚಾರ",
        category: "subsidy",
        eligibility: {
          minLandSize: 0.5,
          states: ["All India"],
        },
        benefits: "₹50,000 per hectare over 3 years for organic farming",
        benefitsKn: "ಸಾವಯವ ಕೃಷಿಗಾಗಿ 3 ವರ್ಷಗಳಲ್ಲಿ ಪ್ರತಿ ಹೆಕ್ಟೇರ್ಗೆ ₹50,000",
        amount: "₹50,000/hectare",
        applicationLink: "https://pgsindia-ncof.gov.in",
        authority: "Central Government",
        documents: ["Aadhaar", "Land Records", "Bank Account"],
        isActive: true,
      },
      {
        name: "PMKSY (Pradhan Mantri Krishi Sinchayee Yojana)",
        nameKn: "ಪಿಎಂಕೆಎಸ್ವೈ (ಪ್ರಧಾನ ಮಂತ್ರಿ ಕೃಷಿ ಸಿಂಚಯೀ ಯೋಜನಾ)",
        description: "Irrigation infrastructure development with 90% subsidy on drip/sprinkler systems",
        descriptionKn: "ಡ್ರಿಪ್/ಸ್ಪ್ರಿಂಕ್ಲರ್ ವ್ಯವಸ್ಥೆಗಳ ಮೇಲೆ 90% ಸಬ್ಸಿಡಿ",
        category: "irrigation",
        eligibility: {
          minLandSize: 1,
          states: ["All India"],
        },
        benefits: "Up to 90% subsidy on micro-irrigation systems",
        benefitsKn: "ಮೈಕ್ರೋ-ಇರಿಗೇಶನ್ ವ್ಯವಸ್ಥೆಗಳ ಮೇಲೆ 90%ವರೆಗೆ ಸಬ್ಸಿಡಿ",
        amount: "90% subsidy",
        applicationLink: "https://pmksy.gov.in",
        authority: "Central Government",
        documents: ["Aadhaar", "Land Records", "Bank Account"],
        isActive: true,
      },
      {
        name: "Soil Health Card Scheme",
        nameKn: "ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಯೋಜನೆ",
        description: "Free soil testing and nutrient-based fertilizer recommendations",
        descriptionKn: "ಉಚಿತ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಪೋಷಕ-ಆಧಾರಿತ ಗೊಬ್ಬರ ಶಿಫಾರಸುಗಳು",
        category: "training",
        eligibility: {
          minLandSize: 0,
          states: ["All India"],
        },
        benefits: "Free soil health card every 2 years with nutrient status",
        benefitsKn: "ಪೋಷಕಾಂಶ ಸ್ಥಿತಿಯೊಂದಿಗೆ ಪ್ರತಿ 2 ವರ್ಷಗಳಿಗೊಮ್ಮೆ ಉಚಿತ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್",
        amount: "Free",
        applicationLink: "https://soilhealth.dac.gov.in",
        authority: "Central Government",
        documents: ["Aadhaar", "Land Records"],
        isActive: true,
      },
      {
        name: "Karnataka Raitha Shakti Scheme",
        nameKn: "ಕರ್ನಾಟಕ ರೈತ ಶಕ್ತಿ ಯೋಜನೆ",
        description: "Power subsidy for agricultural pump sets in Karnataka",
        descriptionKn: "ಕರ್ನಾಟಕದಲ್ಲಿ ಕೃಷಿ ಪಂಪ್ ಸೆಟ್‌ಗಳಿಗೆ ವಿದ್ಯುತ್ ಸಬ್ಸಿಡಿ",
        category: "subsidy",
        eligibility: {
          minLandSize: 0,
          states: ["Karnataka"],
        },
        benefits: "Free electricity up to 10 HP for agricultural purposes",
        benefitsKn: "ಕೃಷಿ ಉದ್ದೇಶಗಳಿಗಾಗಿ 10 HP ವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್",
        amount: "Free power",
        applicationLink: "https://www.karnataka.gov.in",
        authority: "State Government - Karnataka",
        documents: ["Aadhaar", "Land Records", "Electricity Connection"],
        isActive: true,
      },
      {
        name: "RKVY (Rashtriya Krishi Vikas Yojana)",
        nameKn: "ಆರ್ಕೆವಿವೈ (ರಾಷ್ಟ್ರೀಯ ಕೃಷಿ ವಿಕಾಸ್ ಯೋಜನಾ)",
        description: "Infrastructure development and farm mechanization support",
        descriptionKn: "ಮೂಲಸೌಕರ್ಯ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಕೃಷಿ ಯಾಂತ್ರೀಕರಣ ಬೆಂಬಲ",
        category: "equipment",
        eligibility: {
          minLandSize: 2,
          states: ["All India"],
        },
        benefits: "50% subsidy on farm equipment and machinery",
        benefitsKn: "ಕೃಷಿ ಉಪಕರಣಗಳು ಮತ್ತು ಯಂತ್ರಗಳ ಮೇಲೆ 50% ಸಬ್ಸಿಡಿ",
        amount: "50% subsidy",
        applicationLink: "https://rkvy.nic.in",
        authority: "Central Government",
        documents: ["Aadhaar", "Land Records", "Bank Account", "Quotations"],
        isActive: true,
      },
      {
        name: "NABARD Rural Infrastructure Development Fund",
        nameKn: "ನಾಬಾರ್ಡ್ ಗ್ರಾಮೀಣ ಮೂಲಸೌಕರ್ಯ ಅಭಿವೃದ್ಧಿ ನಿಧಿ",
        description: "Low-interest loans for rural infrastructure projects",
        descriptionKn: "ಗ್ರಾಮೀಣ ಮೂಲಸೌಕರ್ಯ ಯೋಜನೆಗಳಿಗೆ ಕಡಿಮೆ-ಬಡ್ಡಿ ಸಾಲಗಳು",
        category: "loan",
        eligibility: {
          minLandSize: 5,
          states: ["All India"],
        },
        benefits: "Loans at 5% interest for warehouses, cold storage",
        benefitsKn: "ಗೋದಾಮುಗಳು, ಕೋಲ್ಡ್ ಸ್ಟೋರೇಜ್ಗೆ 5% ಬಡ್ಡಿಯಲ್ಲಿ ಸಾಲಗಳು",
        amount: "Up to ₹25 lakh",
        applicationLink: "https://www.nabard.org",
        authority: "Central Government",
        documents: ["Aadhaar", "Land Records", "Project Report", "Bank Account"],
        isActive: true,
      },
      {
        name: "National Horticulture Mission",
        nameKn: "ರಾಷ್ಟ್ರೀಯ ತೋಟಗಾರಿಕೆ ಮಿಷನ್",
        description: "Support for horticulture development and protected cultivation",
        descriptionKn: "ತೋಟಗಾರಿಕೆ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಸಂರಕ್ಷಿತ ಕೃಷಿಗೆ ಬೆಂಬಲ",
        category: "subsidy",
        eligibility: {
          minLandSize: 0.5,
          cropTypes: ["Fruits", "Vegetables", "Flowers"],
          states: ["All India"],
        },
        benefits: "40-50% subsidy on protected cultivation structures",
        benefitsKn: "ಸಂರಕ್ಷಿತ ಕೃಷಿ ರಚನೆಗಳ ಮೇಲೆ 40-50% ಸಬ್ಸಿಡಿ",
        amount: "40-50% subsidy",
        applicationLink: "https://nhm.nic.in",
        authority: "Central Government",
        documents: ["Aadhaar", "Land Records", "Bank Account"],
        isActive: true,
      },
    ];

    await Scheme.insertMany(schemes);

    res.json({
      success: true,
      message: 'Schemes seeded successfully',
      count: schemes.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};