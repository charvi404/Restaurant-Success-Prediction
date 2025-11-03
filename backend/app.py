from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import joblib
import numpy as np
from pathlib import Path
import logging
from emergentintegrations.llm.chat import LlmChat, UserMessage
import asyncio

try:
    from tensorflow import keras
except ImportError:
    keras = None

ROOT_DIR = Path(__file__).parent

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load model and scaler
MODEL_PATH = ROOT_DIR / 'model' / 'ann_reg_fixed.h5'
SCALER_PATH = ROOT_DIR / 'model' / 'scaler.joblib'

model = None
scaler = None

if MODEL_PATH.exists() and keras:
    try:
        model = keras.models.load_model(str(MODEL_PATH), compile=False)
        logger.info("Model loaded successfully")
    except Exception as e:
        logger.error(f"Error loading model: {e}")
        model = None

if SCALER_PATH.exists():
    try:
        scaler = joblib.load(str(SCALER_PATH))
        logger.info("Scaler loaded successfully")
    except Exception as e:
        logger.error(f"Error loading scaler: {e}")
        scaler = None

# Area and restaurant type mappings
AREA_NAMES = [
    "SB Road", "Kalyani Nagar", "Koregaon Park", "Wakad", "Hinjewadi",
    "Kharadi", "Viman Nagar", "Aundh", "Baner", "FC Road"
]

RESTAURANT_TYPES = [
    "Food Truck", "Cafe", "Casual Dining", "Fast Food",
    "Family Restaurant", "Bar", "Fine Dining"
]

# Mock coordinates for Pune areas (latitude, longitude)
AREA_COORDINATES = {
    "SB Road": [18.5204, 73.8567],
    "Kalyani Nagar": [18.5462, 73.9062],
    "Koregaon Park": [18.5362, 73.8958],
    "Wakad": [18.5975, 73.7629],
    "Hinjewadi": [18.5912, 73.7389],
    "Kharadi": [18.5515, 73.9376],
    "Viman Nagar": [18.5679, 73.9143],
    "Aundh": [18.5590, 73.8078],
    "Baner": [18.5591, 73.7853],
    "FC Road": [18.5314, 73.8446]
}

# Precomputed area statistics (will be replaced with actual data from CSV)
AREA_STATS = {
    "SB Road": 0.52,
    "Kalyani Nagar": 0.78,
    "Koregaon Park": 0.82,
    "Wakad": 0.65,
    "Hinjewadi": 0.71,
    "Kharadi": 0.68,
    "Viman Nagar": 0.73,
    "Aundh": 0.76,
    "Baner": 0.69,
    "FC Road": 0.58
}

GEMINI_API_KEY = "AIzaSyBQ1sEV-WMcXbuBdStmauCuYFv-XyBowCk"

async def get_gemini_response(prompt):
    """Get response from Gemini API"""
    try:
        chat = LlmChat(
            api_key=GEMINI_API_KEY,
            session_id="restaurant_insights",
            system_message="You are an expert business analyst specializing in restaurant success factors."
        ).with_model("gemini", "gemini-2.0-flash")
        
        user_message = UserMessage(text=prompt)
        response = await chat.send_message(user_message)
        return response
    except Exception as e:
        logger.error(f"Gemini API error: {e}")
        return "Unable to generate AI insights at this time."

@app.route('/api/predict', methods=['POST'])
def predict():
    """Predict restaurant success probability"""
    try:
        data = request.get_json()
        
        # Extract features in correct order
        features = [
            data['property_size_sqft'],
            data['monthly_rent'],
            data['competitor_density'],
            data['avg_customer_spending'],
            data['office_proximity'],
            data['residential_proximity'],
            data['event_frequency'],
            data['weekday_footfall'],
            data['weekend_footfall'],
            data['evening_footfall'],
            data['rent_affordability_ratio'],
            data['area_encoded'],
            data['restaurant_type_encoded']
        ]
        
        features_array = np.array([features])
        
        if model is None or scaler is None:
            return jsonify({
                'error': 'Model not loaded. Please train the model first.',
                'success_probability': 0.5,
                'predicted_class': 'Unknown'
            }), 500
        
        # Scale features
        features_scaled = scaler.transform(features_array)
        
        # Predict
        prediction = model.predict(features_scaled, verbose=0)
        success_prob = float(prediction[0][0])
        
        # Determine class
        if success_prob < 0.4:
            predicted_class = "Unsuccessful"
        elif success_prob < 0.7:
            predicted_class = "Moderate"
        else:
            predicted_class = "Successful"
        
        # Get area name for explanation
        area_name = AREA_NAMES[data['area_encoded']] if data['area_encoded'] < len(AREA_NAMES) else "Unknown"
        
        # Generate explanation using Gemini
        prompt = f"""Explain in 2-3 sentences why a restaurant in {area_name} has a success probability of {(success_prob * 100):.2f}%.
Key factors: Monthly rent: ₹{data['monthly_rent']:.0f}, Customer spending: ₹{data['avg_customer_spending']}, Competitor density: {data['competitor_density']}, Location proximity scores: Office-{data['office_proximity']}/10, Residential-{data['residential_proximity']}/10.
Mention key business factors like rent affordability, customer spending power, and competition."""
        
        explanation = asyncio.run(get_gemini_response(prompt))
        
        return jsonify({
            'success_probability': success_prob,
            'predicted_class': predicted_class,
            'explanation': explanation
        })
        
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/areas', methods=['GET'])
def get_areas():
    """Get list of available areas"""
    return jsonify({
        'areas': AREA_NAMES,
        'restaurant_types': RESTAURANT_TYPES
    })

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get area-wise success statistics"""
    stats_data = []
    for area, success_rate in AREA_STATS.items():
        if area in AREA_COORDINATES:
            stats_data.append({
                'area': area,
                'success_rate': success_rate,
                'coordinates': AREA_COORDINATES[area]
            })
    
    return jsonify({'stats': stats_data})

@app.route('/api/map-insights', methods=['POST'])
def get_map_insights():
    """Get Gemini insights for map visualization"""
    try:
        area_data = request.get_json().get('area_data', [])
        
        prompt = f"""Based on this restaurant success data per area in Pune:
{area_data}

Identify the top 2 high-potential areas for opening a new restaurant and explain why in 3 sentences. Consider success rates, market dynamics, and business viability."""
        
        insights = asyncio.run(get_gemini_response(prompt))
        
        return jsonify({'insights': insights})
    except Exception as e:
        logger.error(f"Map insights error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'scaler_loaded': scaler is not None
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8001, debug=False)
