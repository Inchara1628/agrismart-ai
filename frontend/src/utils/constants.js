// Soil Types
export const SOIL_TYPES = [
  { value: 'Red Soil', label: 'Red Soil', labelKn: 'ಕೆಂಪು ಮಣ್ಣು' },
  { value: 'Black Soil', label: 'Black Soil', labelKn: 'ಕಪ್ಪು ಮಣ್ಣು' },
  { value: 'Laterite Soil', label: 'Laterite Soil', labelKn: 'ಲ್ಯಾಟರೈಟ್ ಮಣ್ಣು' },
  { value: 'Alluvial Soil', label: 'Alluvial Soil', labelKn: 'ಮರಳು ಮಣ್ಣು' },
  { value: 'Clay Soil', label: 'Clay Soil', labelKn: 'ಜೇಡಿಮಣ್ಣು' },
  { value: 'Sandy Soil', label: 'Sandy Soil', labelKn: 'ಮರಳು' },
  { value: 'Loamy Soil', label: 'Loamy Soil', labelKn: 'ಮಿಶ್ರ ಮಣ್ಣು' },
];

// Karnataka Districts
export const KARNATAKA_DISTRICTS = [
  'Bagalkot', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru Urban',
  'Bidar', 'Chamarajanagar', 'Chikkaballapur', 'Chikkamagaluru', 'Chitradurga',
  'Dakshina Kannada', 'Davanagere', 'Dharwad', 'Gadag', 'Hassan',
  'Haveri', 'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal',
  'Mandya', 'Mysuru', 'Raichur', 'Ramanagara', 'Shivamogga',
  'Tumakuru', 'Udupi', 'Uttara Kannada', 'Vijayapura', 'Yadgir'
];

// Main Crops
export const MAIN_CROPS = [
  'Rice', 'Wheat', 'Maize', 'Cotton', 'Sugarcane',
  'Tomato', 'Potato', 'Onion', 'Chili', 'Groundnut',
  'Soybean', 'Pulses', 'Millets', 'Coffee', 'Tea',
  'Banana', 'Mango', 'Coconut', 'Arecanut', 'Cardamom'
];

// Points & Levels
export const POINTS_CONFIG = {
  REGISTRATION: 100,
  DAILY_LOGIN: 10,
  WEEK_STREAK: 200,
  CROP_RECOMMENDATION: 20,
  DISEASE_DETECTION: 30,
  POST_CREATED: 15,
  COMMENT_ADDED: 5,
};

export const LEVEL_THRESHOLD = 500; // Points needed per level

// Badge Types
export const BADGES = {
  NEWCOMER: 'Newcomer',
  ACTIVE_FARMER: 'Active Farmer',
  DISEASE_HUNTER: 'Disease Hunter',
  COMMUNITY_STAR: 'Community Star',
  ECO_WARRIOR: 'Eco Warrior',
  WEEK_STREAK: '7-Day Streak',
};