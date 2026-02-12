import MarketPrice from '../models/MarketPrice.js';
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

export const getAllPrices = async (req, res) => {
  try {
    const prices = await MarketPrice.find().sort({ crop: 1 });

    const formattedPrices = prices.map(p => ({
      crop: p.crop,
      currentPrice: p.prices[p.prices.length - 1].price,
      trend: p.trend,
      changePercent: p.changePercent,
      lastUpdated: p.lastUpdated,
    }));

    res.json({
      success: true,
      count: formattedPrices.length,
      data: formattedPrices,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCropPrice = async (req, res) => {
  try {
    const { crop } = req.params;

    const marketData = await MarketPrice.findOne({ crop: new RegExp(`^${crop}$`, 'i') });

    if (!marketData) {
      return res.status(404).json({
        success: false,
        message: 'Crop price data not found',
      });
    }

    res.json({
      success: true,
      data: marketData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const comparePrices = async (req, res) => {
  try {
    const { crops } = req.body;

    if (!crops || !Array.isArray(crops) || crops.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of crop names',
      });
    }

    const marketData = await MarketPrice.find({
      crop: { $in: crops.map(c => new RegExp(`^${c}$`, 'i')) }
    });

    const comparison = marketData.map(data => ({
      crop: data.crop,
      currentPrice: data.prices[data.prices.length - 1].price,
      predictedPrice: data.predictions[6].predictedPrice,
      trend: data.trend,
      changePercent: data.changePercent,
      weeklyForecast: data.predictions.map(p => ({
        date: p.date,
        price: p.predictedPrice,
        confidence: p.confidence,
      })),
    }));

    res.json({
      success: true,
      data: comparison,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getBestSellingTime = async (req, res) => {
  try {
    const { crop } = req.params;

    const marketData = await MarketPrice.findOne({ crop: new RegExp(`^${crop}$`, 'i') });

    if (!marketData) {
      return res.status(404).json({
        success: false,
        message: 'Crop price data not found',
      });
    }

    const predictions = marketData.predictions;
    const bestDay = predictions.reduce((max, p) => p.predictedPrice > max.predictedPrice ? p : max);
    
    const currentPrice = marketData.prices[marketData.prices.length - 1].price;
    const potentialGain = ((bestDay.predictedPrice - currentPrice) / currentPrice * 100).toFixed(2);

    const recommendation = {
      crop: marketData.crop,
      currentPrice,
      bestSellingDate: bestDay.date,
      bestSellingPrice: bestDay.predictedPrice,
      potentialGain: `${potentialGain}%`,
      confidence: bestDay.confidence,
      advice: potentialGain > 3 
        ? 'Wait for better prices' 
        : potentialGain < -3 
        ? 'Sell now, prices may drop' 
        : 'Stable market, sell anytime',
      adviceKn: potentialGain > 3
        ? 'ಉತ್ತಮ ಬೆಲೆಗಾಗಿ ನಿರೀಕ್ಷಿಸಿ'
        : potentialGain < -3
        ? 'ಈಗ ಮಾರಾಟ ಮಾಡಿ, ಬೆಲೆಗಳು ಕಡಿಮೆಯಾಗಬಹುದು'
        : 'ಸ್ಥಿರ ಮಾರುಕಟ್ಟೆ, ಯಾವಾಗ ಬೇಕಾದರೂ ಮಾರಾಟ ಮಾಡಿ',
    };

    res.json({
      success: true,
      data: recommendation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const seedMarketData = async (req, res) => {
  try {
    const count = await MarketPrice.countDocuments();
    if (count > 0) {
      return res.json({
        success: true,
        message: 'Market data already exists',
      });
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

    res.json({
      success: true,
      message: 'Market data seeded successfully',
      count: crops.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};