from flask import Flask, request, jsonify # type: ignore
from flask_cors import CORS # type: ignore
import numpy as np
import pandas as pd  # ADD THIS - for feature names
import pickle
import os
import io
import traceback
from PIL import Image
import tensorflow as tf # type: ignore

app = Flask(__name__)
CORS(app)

# -------------------------------------------------------
# Configuration
# -------------------------------------------------------
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# -------------------------------------------------------
# Global variables for models
# -------------------------------------------------------
crop_model = None
crop_scaler = None
disease_model = None
pest_model = None
soil_model = None   # 🔹 placeholder – we'll plug real soil model later

# -------------------------------------------------------
# Disease classes (38 classes from PlantVillage dataset)
# -------------------------------------------------------
DISEASE_CLASSES = [
    'Apple___Apple_scab', 'Apple___Black_rot', 'Apple___Cedar_apple_rust', 'Apple___healthy',
    'Blueberry___healthy', 'Cherry_(including_sour)___Powdery_mildew',
    'Cherry_(including_sour)___healthy', 'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
    'Corn_(maize)___Common_rust_', 'Corn_(maize)___Northern_Leaf_Blight', 'Corn_(maize)___healthy',
    'Grape___Black_rot', 'Grape___Esca_(Black_Measles)', 'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)',
    'Grape___healthy', 'Orange___Haunglongbing_(Citrus_greening)', 'Peach___Bacterial_spot',
    'Peach___healthy', 'Pepper,_bell___Bacterial_spot', 'Pepper,_bell___healthy',
    'Potato___Early_blight', 'Potato___Late_blight', 'Potato___healthy',
    'Raspberry___healthy', 'Soybean___healthy', 'Squash___Powdery_mildew',
    'Strawberry___Leaf_scorch', 'Strawberry___healthy', 'Tomato___Bacterial_spot',
    'Tomato___Early_blight', 'Tomato___Late_blight', 'Tomato___Leaf_Mold',
    'Tomato___Septoria_leaf_spot', 'Tomato___Spider_mites Two-spotted_spider_mite',
    'Tomato___Target_Spot', 'Tomato___Tomato_Yellow_Leaf_Curl_Virus', 'Tomato___Tomato_mosaic_virus',
    'Tomato___healthy'
]

# -------------------------------------------------------
# Disease treatments
# -------------------------------------------------------
DISEASE_TREATMENTS = {
    'Apple___Apple_scab': {
        'disease': 'Apple Scab',
        'severity': 'Medium',
        'treatment': 'Apply fungicides (Captan, Myclobutanil). Remove infected leaves. Ensure good air circulation.',
        'prevention': 'Plant resistant varieties, prune for airflow, apply preventive fungicides',
        'organic': 'Neem oil spray, copper-based fungicides'
    },
    'Potato___Late_blight': {
        'disease': 'Late Blight',
        'severity': 'High',
        'treatment': 'Apply fungicides immediately (Mancozeb, Chlorothalonil). Remove infected plants.',
        'prevention': 'Use certified disease-free seeds, avoid overhead irrigation',
        'organic': 'Copper fungicides, destroy infected plants'
    },
    'Tomato___Early_blight': {
        'disease': 'Early Blight',
        'severity': 'Medium',
        'treatment': 'Apply fungicides (Chlorothalonil, Mancozeb). Remove lower infected leaves.',
        'prevention': 'Crop rotation, mulching, drip irrigation',
        'organic': 'Neem oil, baking soda spray'
    },
    'healthy': {
        'disease': 'Healthy Plant',
        'severity': 'None',
        'treatment': 'No treatment needed. Plant is healthy!',
        'prevention': 'Continue good practices',
        'organic': 'Maintain current care routine'
    }
}

# -------------------------------------------------------
# Pest classes & treatments
# -------------------------------------------------------
PEST_CLASSES = [
    'Aphids', 'Army Worm', 'Beetle', 'Bollworm', 'Grasshopper',
    'Mites', 'Mosquito', 'Sawfly', 'Stem Borer'
]

PEST_TREATMENTS = {
    'Aphids': {
        'pest': 'Aphids',
        'severity': 'Medium',
        'treatment': 'Spray insecticidal soap or neem oil. Use strong water spray to dislodge.',
        'prevention': 'Introduce ladybugs, plant companion plants like marigolds',
        'organic': 'Neem oil, garlic spray, introduce beneficial insects'
    },
    'Bollworm': {
        'pest': 'Bollworm',
        'severity': 'High',
        'treatment': 'Apply Bt (Bacillus thuringiensis) or spinosad-based insecticides.',
        'prevention': 'Pheromone traps, early planting, crop rotation',
        'organic': 'Bt spray, handpicking, neem oil'
    }
}

# -------------------------------------------------------
# Crop recommendations with details
# -------------------------------------------------------
CROP_INFO = {
    'rice': {'season': 'Kharif', 'duration': '120-150 days', 'profit': 'High'},
    'wheat': {'season': 'Rabi', 'duration': '120-150 days', 'profit': 'High'},
    'cotton': {'season': 'Kharif', 'duration': '150-180 days', 'profit': 'Very High'},
    'sugarcane': {'season': 'Year-round', 'duration': '12-18 months', 'profit': 'Very High'},
    'maize': {'season': 'Kharif/Rabi', 'duration': '80-110 days', 'profit': 'Medium'},
    'chickpea': {'season': 'Rabi', 'duration': '90-120 days', 'profit': 'Medium'},
    'kidneybeans': {'season': 'Rabi', 'duration': '90-120 days', 'profit': 'Medium'},
    'pigeonpeas': {'season': 'Kharif', 'duration': '150-180 days', 'profit': 'Medium'},
    'mothbeans': {'season': 'Kharif', 'duration': '70-90 days', 'profit': 'Low'},
    'mungbean': {'season': 'Kharif/Summer', 'duration': '60-75 days', 'profit': 'Medium'},
    'blackgram': {'season': 'Kharif', 'duration': '70-90 days', 'profit': 'Medium'},
    'lentil': {'season': 'Rabi', 'duration': '110-140 days', 'profit': 'Medium'},
    'pomegranate': {'season': 'Year-round', 'duration': '6-7 months', 'profit': 'High'},
    'banana': {'season': 'Year-round', 'duration': '11-12 months', 'profit': 'High'},
    'mango': {'season': 'Summer', 'duration': '3-5 months', 'profit': 'Very High'},
    'grapes': {'season': 'Year-round', 'duration': '3-4 months', 'profit': 'Very High'},
    'watermelon': {'season': 'Summer', 'duration': '80-90 days', 'profit': 'Medium'},
    'muskmelon': {'season': 'Summer', 'duration': '80-100 days', 'profit': 'Medium'},
    'apple': {'season': 'Year-round', 'duration': '4-5 months', 'profit': 'Very High'},
    'orange': {'season': 'Winter', 'duration': '7-8 months', 'profit': 'High'},
    'papaya': {'season': 'Year-round', 'duration': '9-10 months', 'profit': 'Medium'},
    'coconut': {'season': 'Year-round', 'duration': '12 months', 'profit': 'High'},
    'jute': {'season': 'Kharif', 'duration': '120-150 days', 'profit': 'Medium'},
    'coffee': {'season': 'Year-round', 'duration': '6-8 months', 'profit': 'High'}
}

# -------------------------------------------------------
# Model loading
# -------------------------------------------------------
def load_models():
    """Load all ML models at startup"""
    global crop_model, crop_scaler, disease_model, pest_model, soil_model

    # ---------- CROP MODEL ----------
    try:
        crop_model_path = 'models/crop_recommendation_model.pkl'
        scaler_path = 'models/scaler.pkl'

        if os.path.exists(crop_model_path):
            with open(crop_model_path, 'rb') as f:
                crop_model = pickle.load(f)

            if os.path.exists(scaler_path):
                with open(scaler_path, 'rb') as f:
                    crop_scaler = pickle.load(f)

            print("✅ Crop recommendation model loaded")
        else:
            crop_model = None
            crop_scaler = None
            print("⚠️ Crop model not found. Using mock predictions.")
    except Exception as e:
        crop_model = None
        crop_scaler = None
        print(f"⚠️ Failed to load crop model, using mock predictions. Error: {e}")

    # ---------- DISEASE MODEL ----------
    try:
        disease_model_path = 'models/disease_detection_model.h5'
        if os.path.exists(disease_model_path):
            try:
                disease_model_local = tf.keras.models.load_model(disease_model_path, compile=False)
                disease_model = disease_model_local
                print("✅ Disease detection model loaded")
            except Exception as e:
                disease_model = None
                print(f"⚠️ Disease model file found but failed to load. Using mock predictions. Error: {e}")
        else:
            disease_model = None
            print("ℹ️ Disease model not found. Using mock predictions.")
    except Exception as e:
        disease_model = None
        print(f"⚠️ Unexpected error while loading disease model. Using mock predictions. Error: {e}")

    # ---------- PEST MODEL ----------
    try:
        pest_model_path = 'models/pest_detection_model.h5'
        if os.path.exists(pest_model_path):
            try:
                pest_model_local = tf.keras.models.load_model(pest_model_path, compile=False)
                pest_model = pest_model_local
                print("✅ Pest detection model loaded")
            except Exception as e:
                pest_model = None
                print(f"⚠️ Pest model file found but failed to load. Using mock predictions. Error: {e}")
        else:
            pest_model = None
            print("ℹ️ Pest model not found. Using mock predictions.")
    except Exception as e:
        pest_model = None
        print(f"⚠️ Unexpected error while loading pest model. Using mock predictions. Error: {e}")

    # ---------- SOIL MODEL (PLACEHOLDER) ----------
    try:
        # Later, when you train soil model, save it as:
        #   models/best_soil_model.h5
        soil_model_path = 'models/best_soil_model.h5'
        if os.path.exists(soil_model_path):
            try:
                soil_model_local = tf.keras.models.load_model(soil_model_path, compile=False)
                soil_model = soil_model_local
                print("✅ Soil model loaded")
            except Exception as e:
                soil_model = None
                print(f"⚠️ Soil model file found but failed to load. Using mock behaviour. Error: {e}")
        else:
            soil_model = None
            print("ℹ️ Soil model not found yet. You can add it later.")
    except Exception as e:
        soil_model = None
        print(f"⚠️ Unexpected error while loading soil model. Using mock behaviour. Error: {e}")

# -------------------------------------------------------
# Helpers
# -------------------------------------------------------
def allowed_file(filename: str) -> bool:
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def preprocess_image(image_file, target_size=(224, 224)):
    """Preprocess image for model prediction"""
    img = Image.open(io.BytesIO(image_file.read()))
    img = img.convert('RGB')
    img = img.resize(target_size)
    img_array = np.array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    return img_array

# -------------------------------------------------------
# Routes
# -------------------------------------------------------
@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'models': {
            'crop': crop_model is not None,
            'disease': disease_model is not None,
            'pest': pest_model is not None,
            'soil': soil_model is not None   # 🔹 visible to frontend
        }
    })

@app.route('/api/ml/crop-recommendation', methods=['POST'])
def crop_recommendation():
    """Predict best crops based on soil and climate data"""
    try:
        data = request.json
        
        # Extract features
        N = float(data.get('nitrogen', 0))
        P = float(data.get('phosphorus', 0))
        K = float(data.get('potassium', 0))
        temperature = float(data.get('temperature', 25))
        humidity = float(data.get('humidity', 70))
        ph = float(data.get('ph', 6.5))
        rainfall = float(data.get('rainfall', 100))
        
        # FIXED: Create DataFrame with feature names (no more warnings!)
        feature_names = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
        features_df = pd.DataFrame([[N, P, K, temperature, humidity, ph, rainfall]], 
                                   columns=feature_names)
        
        if crop_model and crop_scaler:
            # Use trained model with DataFrame
            features_scaled = crop_scaler.transform(features_df)
            prediction = crop_model.predict(features_scaled)[0]
            probabilities = crop_model.predict_proba(features_scaled)[0]
            
            top_indices = np.argsort(probabilities)[-3:][::-1]
            top_crops = [crop_model.classes_[i] for i in top_indices]
            top_probs = [float(probabilities[i]) for i in top_indices]
            
            print(f"✅ Real predictions: {top_crops}")
        else:
            # Use mock predictions
            all_crops = list(CROP_INFO.keys())
            top_crops = np.random.choice(all_crops, 3, replace=False).tolist()
            top_probs = [0.85, 0.78, 0.72]
            print(f"ℹ️  Mock predictions: {top_crops}")
        
        # Format recommendations
        recommendations = []
        for crop, prob in zip(top_crops, top_probs):
            crop_data = CROP_INFO.get(crop, {})
            recommendations.append({
                'crop': crop.title(),
                'confidence': round(prob * 100, 2),
                'season': crop_data.get('season', 'Year-round'),
                'duration': crop_data.get('duration', '90-120 days'),
                'profit': crop_data.get('profit', 'Medium'),
                'suitable': prob > 0.6
            })
        
        return jsonify({
            'success': True,
            'recommendations': recommendations,
            'using_model': crop_model is not None,
            'input_data': {
                'nitrogen': N,
                'phosphorus': P,
                'potassium': K,
                'temperature': temperature,
                'humidity': humidity,
                'ph': ph,
                'rainfall': rainfall
            }
        })
        
    except Exception as e:
        print(f"❌ Error in crop recommendation: {traceback.format_exc()}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/api/ml/disease-detection', methods=['POST'])
def disease_detection():
    """Detect plant diseases from images"""
    try:
        if 'image' not in request.files:
            return jsonify({'success': False, 'error': 'No image provided'}), 400

        file = request.files['image']

        if file.filename == '':
            return jsonify({'success': False, 'error': 'No image selected'}), 400

        if file and allowed_file(file.filename):
            # Preprocess image
            img_array = preprocess_image(file)

            if disease_model is not None:
                # Predict
                predictions = disease_model.predict(img_array)[0]

                # Get top prediction
                top_index = int(np.argmax(predictions))
                confidence = float(predictions[top_index])
                disease_class = DISEASE_CLASSES[top_index]
            else:
                # Mock prediction for demo
                disease_class = np.random.choice(DISEASE_CLASSES)
                confidence = float(np.random.uniform(0.75, 0.95))

            # Get treatment info
            treatment_key = disease_class if disease_class in DISEASE_TREATMENTS else 'healthy'
            treatment_info = DISEASE_TREATMENTS.get(treatment_key, DISEASE_TREATMENTS['healthy'])

            return jsonify({
                'success': True,
                'prediction': {
                    'disease': treatment_info['disease'],
                    'confidence': round(confidence * 100, 2),
                    'severity': treatment_info['severity'],
                    'treatment': treatment_info['treatment'],
                    'prevention': treatment_info['prevention'],
                    'organic_solution': treatment_info['organic']
                }
            })

        return jsonify({'success': False, 'error': 'Invalid file type'}), 400

    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/ml/pest-detection', methods=['POST'])
def pest_detection():
    """Detect pests from images"""
    try:
        if 'image' not in request.files:
            return jsonify({'success': False, 'error': 'No image provided'}), 400

        file = request.files['image']

        if file.filename == '':
            return jsonify({'success': False, 'error': 'No image selected'}), 400

        if file and allowed_file(file.filename):
            # Preprocess image
            img_array = preprocess_image(file)

            if pest_model is not None:
                # Predict
                predictions = pest_model.predict(img_array)[0]

                # Get top prediction
                top_index = int(np.argmax(predictions))
                confidence = float(predictions[top_index])
                pest_class = PEST_CLASSES[top_index]
            else:
                # Mock prediction for demo
                pest_class = np.random.choice(PEST_CLASSES)
                confidence = float(np.random.uniform(0.70, 0.92))

            # Get treatment info
            treatment_info = PEST_TREATMENTS.get(pest_class, {
                'pest': pest_class,
                'severity': 'Medium',
                'treatment': 'Consult local agricultural expert for treatment',
                'prevention': 'Regular monitoring and crop rotation',
                'organic': 'Neem oil spray, companion planting'
            })

            return jsonify({
                'success': True,
                'prediction': {
                    'pest': treatment_info['pest'],
                    'confidence': round(confidence * 100, 2),
                    'severity': treatment_info['severity'],
                    'treatment': treatment_info['treatment'],
                    'prevention': treatment_info['prevention'],
                    'organic_solution': treatment_info['organic']
                }
            })

        return jsonify({'success': False, 'error': 'Invalid file type'}), 400

    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

# -------------------------------------------------------
# Entry point
# -------------------------------------------------------
if __name__ == '__main__':
    print("🚀 Starting AgriSmart ML Service...")
    load_models()
    print("✅ ML Service ready on http://localhost:5001")
    app.run(host='0.0.0.0', port=5001, debug=True)
