import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Scheme from './src/models/Scheme.js';
import MarketPrice from './src/models/MarketPrice.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/agrismart-ai');
    console.log('✅ MongoDB connected for seeding');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

const generateHistoricalData = (crop, basePrice) => {
  const prices = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const fluctuation = (Math.random() - 0.5) * 0.1;
    const price = Math.round(basePrice * (1 + fluctuation));
    
    prices.push({
      date,
      price,
      market: 'APMC Average',
      state: 'Karnataka',
    });
  }
  
  return prices;
};

const generatePredictions = (historicalPrices) => {
  const predictions = [];
  const lastPrice = historicalPrices[historicalPrices.length - 1].price;
  const today = new Date();
  
  const trendDirection = Math.random() > 0.5 ? 1 : -1;
  
  for (let i = 1; i <= 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    
    const variation = (Math.random() * 0.06 - 0.03) * trendDirection;
    const predictedPrice = Math.round(lastPrice * (1 + variation + (i * 0.005 * trendDirection)));
    
    predictions.push({
      date,
      predictedPrice,
      confidence: Math.round(85 - (i * 2)),
    });
  }
  
  return predictions;
};

const seedSchemes = async () => {
  try {
    const count = await Scheme.countDocuments();
    if (count > 0) {
      console.log('⏭️  Schemes already exist, skipping...');
      return;
    }

    const schemes = [
      {
        name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
        nameKn: "ಪಿಎಂ-ಕಿಸಾನ್ (ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ)",
        description: "Income support of ₹6000 per year in three installments to all farmer families",
        descriptionKn: "ಎಲ್ಲಾ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹6000 ಆದಾಯ ಬೆಂಬಲ ಮೂರು ಕಂತುಗಳಲ್ಲಿ",
        category: "subsidy",
        eligibility: { minLandSize: 0, maxLandSize: 1000, states: ["All India"] },
        benefits: "Direct cash transfer of ₹2000 every 4 months",
        benefitsKn: "ಪ್ರತಿ 4 ತಿಂಗಳಿಗೆ ₹2000 ನೇರ ಹಣ ವರ್ಗಾವಣೆ",
        amount: "₹6000/year",
        applicationLink: "https://pmkisan.gov.in",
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
        eligibility: { minLandSize: 0, cropTypes: ["All crops"], states: ["All India"] },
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
        eligibility: { minLandSize: 0, states: ["All India"] },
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
        eligibility: { minLandSize: 0.5, states: ["All India"] },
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
        eligibility: { minLandSize: 1, states: ["All India"] },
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
        eligibility: { minLandSize: 0, states: ["All India"] },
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
        eligibility: { minLandSize: 0, states: ["Karnataka"] },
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
        eligibility: { minLandSize: 2, states: ["All India"] },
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
        eligibility: { minLandSize: 5, states: ["All India"] },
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
        eligibility: { minLandSize: 0.5, cropTypes: ["Fruits", "Vegetables", "Flowers"], states: ["All India"] },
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
    console.log(`✅ Seeded ${schemes.length} schemes`);
  } catch (error) {
    console.error('❌ Error seeding schemes:', error.message);
  }
};

const seedMarketData = async () => {
  try {
    const count = await MarketPrice.countDocuments();
    if (count > 0) {
      console.log('⏭️  Market data already exists, skipping...');
      return;
    }

    const crops = [
      { name: 'Rice', basePrice: 2100 },
      { name: 'Wheat', basePrice: 2125 },
      { name: 'Cotton', basePrice: 6500 },
      { name: 'Sugarcane', basePrice: 320 },
      { name: 'Onion', basePrice: 2200 },
      { name: 'Tomato', basePrice: 1800 },
      { name: 'Potato', basePrice: 1500 },
      { name: 'Soybean', basePrice: 4300 },
      { name: 'Maize', basePrice: 1950 },
      { name: 'Groundnut', basePrice: 5500 },
    ];

    for (const crop of crops) {
      const historicalPrices = generateHistoricalData(crop.name, crop.basePrice);
      const predictions = generatePredictions(historicalPrices);
      
      const firstPrice = historicalPrices[0].price;
      const lastPrice = historicalPrices[historicalPrices.length - 1].price;
      const changePercent = ((lastPrice - firstPrice) / firstPrice * 100).toFixed(2);
      
      let trend = 'stable';
      if (changePercent > 2) trend = 'rising';
      if (changePercent < -2) trend = 'falling';

      await MarketPrice.create({
        crop: crop.name,
        prices: historicalPrices,
        predictions,
        trend,
        changePercent: parseFloat(changePercent),
        lastUpdated: new Date(),
      });
    }

    console.log(`✅ Seeded ${crops.length} market prices`);
  } catch (error) {
    console.error('❌ Error seeding market data:', error.message);
  }
};

const seedAll = async () => {
  await connectDB();
  console.log('🌱 Starting data seeding...\n');
  
  await seedSchemes();
  await seedMarketData();
  
  console.log('\n✅ All data seeded successfully!');
  mongoose.connection.close();
  process.exit(0);
};

seedAll();