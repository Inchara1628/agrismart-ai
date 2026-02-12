import pickle
import numpy as np
import os

class CropPredictor:
    def _init_(self):
        model_path = 'models/crop_recommendation_model.pkl'
        scaler_path = 'models/scaler.pkl'
        
        if not os.path.exists(model_path):
            raise FileNotFoundError(f"Model not found: {model_path}")
        if not os.path.exists(scaler_path):
            raise FileNotFoundError(f"Scaler not found: {scaler_path}")
        
        with open(model_path, 'rb') as f:
            self.model = pickle.load(f)
        
        with open(scaler_path, 'rb') as f:
            self.scaler = pickle.load(f)
        
        self.crop_info = {
            'rice': {
                'nameKn': 'ಅಕ್ಕಿ',
                'season': 'Kharif/Rabi',
                'seasonKn': 'ಖರೀಫ್/ರಬಿ',
                'duration': '120-150 days',
                'durationKn': '120-150 ದಿನಗಳು',
                'avgYield': '40-50 quintals/acre',
                'avgYieldKn': '40-50 ಕ್ವಿಂಟಾಲ್/ಎಕರೆ',
                'profitRange': '₹30,000-50,000/acre',
                'profitRangeKn': '₹30,000-50,000/ಎಕರೆ',
                'waterReq': 'High',
                'waterReqKn': 'ಹೆಚ್ಚು',
                'image': '/images/crops/rice.jpg'
            },
            'wheat': {
                'nameKn': 'ಗೋಧಿ',
                'season': 'Rabi',
                'seasonKn': 'ರಬಿ',
                'duration': '120-130 days',
                'durationKn': '120-130 ದಿನಗಳು',
                'avgYield': '25-30 quintals/acre',
                'avgYieldKn': '25-30 ಕ್ವಿಂಟಾಲ್/ಎಕರೆ',
                'profitRange': '₹25,000-40,000/acre',
                'profitRangeKn': '₹25,000-40,000/ಎಕರೆ',
                'waterReq': 'Medium',
                'waterReqKn': 'ಮಧ್ಯಮ',
                'image': '/images/crops/wheat.jpg'
            },
            'maize': {
                'nameKn': 'ಮೆಕ್ಕೆಜೋಳ',
                'season': 'Kharif/Rabi',
                'seasonKn': 'ಖರೀಫ್/ರಬಿ',
                'duration': '80-120 days',
                'durationKn': '80-120 ದಿನಗಳು',
                'avgYield': '30-40 quintals/acre',
                'avgYieldKn': '30-40 ಕ್ವಿಂಟಾಲ್/ಎಕರೆ',
                'profitRange': '₹20,000-35,000/acre',
                'profitRangeKn': '₹20,000-35,000/ಎಕರೆ',
                'waterReq': 'Medium',
                'waterReqKn': 'ಮಧ್ಯಮ',
                'image': '/images/crops/maize.jpg'
            },
            'cotton': {
                'nameKn': 'ಹತ್ತಿ',
                'season': 'Kharif',
                'seasonKn': 'ಖರೀಫ್',
                'duration': '150-180 days',
                'durationKn': '150-180 ದಿನಗಳು',
                'avgYield': '15-20 quintals/acre',
                'avgYieldKn': '15-20 ಕ್ವಿಂಟಾಲ್/ಎಕರೆ',
                'profitRange': '₹40,000-60,000/acre',
                'profitRangeKn': '₹40,000-60,000/ಎಕರೆ',
                'waterReq': 'Medium',
                'waterReqKn': 'ಮಧ್ಯಮ',
                'image': '/images/crops/cotton.jpg'
            },
            'sugarcane': {
                'nameKn': 'ಕಬ್ಬು',
                'season': 'Year-round',
                'seasonKn': 'ವರ್ಷಪೂರ್ತಿ',
                'duration': '10-12 months',
                'durationKn': '10-12 ತಿಂಗಳು',
                'avgYield': '300-400 quintals/acre',
                'avgYieldKn': '300-400 ಕ್ವಿಂಟಾಲ್/ಎಕರೆ',
                'profitRange': '₹50,000-80,000/acre',
                'profitRangeKn': '₹50,000-80,000/ಎಕರೆ',
                'waterReq': 'High',
                'waterReqKn': 'ಹೆಚ್ಚು',
                'image': '/images/crops/sugarcane.jpg'
            },
            'chickpea': {
                'nameKn': 'ಕಡಲೆಕಾಳು',
                'season': 'Rabi',
                'seasonKn': 'ರಬಿ',
                'duration': '100-120 days',
                'durationKn': '100-120 ದಿನಗಳು',
                'avgYield': '8-12 quintals/acre',
                'avgYieldKn': '8-12 ಕ್ವಿಂಟಾಲ್/ಎಕರೆ',
                'profitRange': '₹20,000-30,000/acre',
                'profitRangeKn': '₹20,000-30,000/ಎಕರೆ',
                'waterReq': 'Low',
                'waterReqKn': 'ಕಡಿಮೆ',
                'image': '/images/crops/chickpea.jpg'
            },
            'jute': {
                'nameKn': 'ಸಣಬು',
                'season': 'Kharif',
                'seasonKn': 'ಖರೀಫ್',
                'duration': '120-150 days',
                'durationKn': '120-150 ದಿನಗಳು',
                'avgYield': '25-30 quintals/acre',
                'avgYieldKn': '25-30 ಕ್ವಿಂಟಾಲ್/ಎಕರೆ',
                'profitRange': '₹15,000-25,000/acre',
                'profitRangeKn': '₹15,000-25,000/ಎಕರೆ',
                'waterReq': 'High',
                'waterReqKn': 'ಹೆಚ್ಚು',
                'image': '/images/crops/jute.jpg'
            },
            'coffee': {
                'nameKn': 'ಕಾಫಿ',
                'season': 'Perennial',
                'seasonKn': 'ಬಹುವಾರ್ಷಿಕ',
                'duration': '3-4 years (first harvest)',
                'durationKn': '3-4 ವರ್ಷ (ಮೊದಲ ಕೊಯ್ಲು)',
                'avgYield': '8-12 quintals/acre',
                'avgYieldKn': '8-12 ಕ್ವಿಂಟಾಲ್/ಎಕರೆ',
                'profitRange': '₹40,000-70,000/acre',
                'profitRangeKn': '₹40,000-70,000/ಎಕರೆ',
                'waterReq': 'Medium',
                'waterReqKn': 'ಮಧ್ಯಮ',
                'image': '/images/crops/coffee.jpg'
            },
            'banana': {
                'nameKn': 'ಬಾಳೆಹಣ್ಣು',
                'season': 'Year-round',
                'seasonKn': 'ವರ್ಷಪೂರ್ತಿ',
                'duration': '12-14 months',
                'durationKn': '12-14 ತಿಂಗಳು',
                'avgYield': '200-250 quintals/acre',
                'avgYieldKn': '200-250 ಕ್ವಿಂಟಾಲ್/ಎಕರೆ',
                'profitRange': '₹80,000-120,000/acre',
                'profitRangeKn': '₹80,000-120,000/ಎಕರೆ',
                'waterReq': 'High',
                'waterReqKn': 'ಹೆಚ್ಚು',
                'image': '/images/crops/banana.jpg'
            },
            'grapes': {
                'nameKn': 'ದ್ರಾಕ್ಷಿ',
                'season': 'Year-round',
                'seasonKn': 'ವರ್ಷಪೂರ್ತಿ',
                'duration': '2-3 years (first harvest)',
                'durationKn': '2-3 ವರ್ಷ (ಮೊದಲ ಕೊಯ್ಲು)',
                'avgYield': '100-150 quintals/acre',
                'avgYieldKn': '100-150 ಕ್ವಿಂಟಾಲ್/ಎಕರೆ',
                'profitRange': '₹100,000-200,000/acre',
                'profitRangeKn': '₹100,000-200,000/ಎಕರೆ',
                'waterReq': 'Medium',
                'waterReqKn': 'ಮಧ್ಯಮ',
                'image': '/images/crops/grapes.jpg'
            },
        }
    
    def predict(self, N, P, K, temperature, humidity, ph, rainfall):
        features = np.array([[N, P, K, temperature, humidity, ph, rainfall]])
        features_scaled = self.scaler.transform(features)
        
        prediction = self.model.predict(features_scaled)[0]
        probabilities = self.model.predict_proba(features_scaled)[0]
        
        top_3_idx = probabilities.argsort()[-3:][::-1]
        recommendations = []
        
        for idx in top_3_idx:
            crop_name = self.model.classes_[idx]
            confidence = float(probabilities[idx])
            
            crop_details = self.crop_info.get(crop_name.lower(), {
                'nameKn': crop_name,
                'season': 'N/A',
                'seasonKn': 'ಲಭ್ಯವಿಲ್ಲ',
                'duration': 'N/A',
                'durationKn': 'ಲಭ್ಯವಿಲ್ಲ',
                'avgYield': 'N/A',
                'avgYieldKn': 'ಲಭ್ಯವಿಲ್ಲ',
                'profitRange': 'N/A',
                'profitRangeKn': 'ಲಭ್ಯವಿಲ್ಲ',
                'waterReq': 'Medium',
                'waterReqKn': 'ಮಧ್ಯಮ',
                'image': '/images/crops/default.jpg'
            })
            
            recommendations.append({
                'crop': crop_name,
                'confidence': round(confidence * 100, 2),
                **crop_details
            })
        
        suitability = self._calculate_suitability(N, P, K, temperature, humidity, ph, rainfall)
        
        return {
            'topRecommendation': recommendations[0]['crop'],
            'recommendations': recommendations,
            'soilConditions': {
                'nitrogen': N,
                'phosphorus': P,
                'potassium': K,
                'ph': ph
            },
            'climateConditions': {
                'temperature': temperature,
                'humidity': humidity,
                'rainfall': rainfall
            },
            'suitability': suitability
        }
    
    def _calculate_suitability(self, N, P, K, temp, humidity, ph, rainfall):
        score = 0
        factors = []
        
        if 20 <= N <= 100:
            score += 20
        else:
            factors.append('Nitrogen level needs adjustment')
        
        if 10 <= P <= 80:
            score += 20
        else:
            factors.append('Phosphorus level needs adjustment')
        
        if 10 <= K <= 80:
            score += 20
        else:
            factors.append('Potassium level needs adjustment')
        
        if 5.5 <= ph <= 7.5:
            score += 20
        else:
            factors.append('Soil pH needs correction')
        
        if 15 <= temp <= 35:
            score += 10
        else:
            factors.append('Temperature may affect growth')
        
        if 40 <= humidity <= 90:
            score += 10
        else:
            factors.append('Humidity levels need monitoring')
        
        if score >= 80:
            level = 'Excellent'
            levelKn = 'ಅತ್ಯುತ್ತಮ'
        elif score >= 60:
            level = 'Good'
            levelKn = 'ಒಳ್ಳೆಯದು'
        elif score >= 40:
            level = 'Fair'
            levelKn = 'ಸಾಧಾರಣ'
        else:
            level = 'Poor'
            levelKn = 'ಕಳಪೆ'
        
        return {
            'score': score,
            'level': level,
            'levelKn': levelKn,
            'factors': factors
        }