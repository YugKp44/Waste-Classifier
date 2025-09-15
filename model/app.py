from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
from io import BytesIO
import numpy as np
import os
from tensorflow.keras.models import load_model
app = Flask(__name__)
CORS(app)

# Trained MobileNetV2 Model
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'static', 'waste.h5')
model = None

def load_model_from_path():
    global model
    try:
        model = load_model(MODEL_PATH)
        print(f"Model loaded successfully from: {MODEL_PATH}")
    except Exception as e:
        print(f"Error loading model from {MODEL_PATH}: {e}")

# Load the model when the Flask app starts
with app.app_context():
    load_model_from_path()

# Preprocessing Function 
TARGET_SIZE = (128, 128)
# Adjust based on your model's input size

# Prediction Endpoint 
CLASS_LABELS = ['cardboard', 'glass', 'metal', 'paper', 'plastic', 'trash']

# Mock functions for additional fields (to be replaced with actual model predictions)
def get_mock_area_of_waste(predicted_label, confidence):
    """
    Mock implementation for area of waste classification
    Returns: kitchen, bathroom, office, outdoor, industrial, commercial
    """
    import random
    
    # Area weights based on waste type (mock logic)
    area_weights = {
        'cardboard': {'office': 0.4, 'commercial': 0.3, 'kitchen': 0.2, 'outdoor': 0.1},
        'glass': {'kitchen': 0.5, 'bathroom': 0.2, 'office': 0.2, 'outdoor': 0.1},
        'metal': {'kitchen': 0.6, 'industrial': 0.2, 'office': 0.1, 'outdoor': 0.1},
        'paper': {'office': 0.5, 'bathroom': 0.2, 'kitchen': 0.2, 'outdoor': 0.1},
        'plastic': {'kitchen': 0.4, 'bathroom': 0.3, 'office': 0.2, 'outdoor': 0.1},
        'trash': {'kitchen': 0.3, 'bathroom': 0.2, 'office': 0.2, 'outdoor': 0.3}
    }
    
    weights = area_weights.get(predicted_label, {'kitchen': 0.4, 'office': 0.3, 'bathroom': 0.2, 'outdoor': 0.1})
    
    # Higher confidence leads to more likely primary areas
    if confidence > 0.8:
        # Return most likely area for high confidence
        return max(weights.keys(), key=lambda k: weights[k])
    else:
        # Use weighted random selection for lower confidence
        areas = list(weights.keys())
        weights_list = list(weights.values())
        return random.choices(areas, weights=weights_list)[0]

def get_mock_place(predicted_label, confidence):
    """
    Mock implementation for place classification (public/private)
    Returns: public, private
    """
    import random
    
    # Place weights based on waste type (mock logic)
    place_weights = {
        'cardboard': {'private': 0.7, 'public': 0.3},  # More likely from home deliveries
        'glass': {'private': 0.8, 'public': 0.2},      # More likely from home consumption
        'metal': {'private': 0.6, 'public': 0.4},      # Fairly balanced
        'paper': {'public': 0.6, 'private': 0.4},      # More likely from offices/public
        'plastic': {'private': 0.7, 'public': 0.3},    # More likely from home
        'trash': {'public': 0.5, 'private': 0.5}       # Balanced
    }
    
    weights = place_weights.get(predicted_label, {'private': 0.6, 'public': 0.4})
    
    # Higher confidence leads to more deterministic results
    if confidence > 0.9:
        return max(weights.keys(), key=lambda k: weights[k])
    elif confidence > 0.7:
        # Slight bias towards most likely
        if random.random() < 0.8:
            return max(weights.keys(), key=lambda k: weights[k])
        else:
            return min(weights.keys(), key=lambda k: weights[k])
    else:
        # Use weighted random selection for lower confidence
        places = list(weights.keys())
        weights_list = list(weights.values())
        return random.choices(places, weights=weights_list)[0]

@app.route('/predict', methods=['POST'])
def predict_waste():
    if model is None:
        return jsonify({'error': 'Model not loaded'}), 503

    if 'image' not in request.files:
        return jsonify({'error': 'No image uploaded'}), 400

    image_file = request.files['image']
    if image_file.filename == '':
        return jsonify({'error': 'No image selected'}), 400

    try:
        img = Image.open(BytesIO(image_file.read()))
        
        # Convert to RGB if image is grayscale or RGBA
        if img.mode != 'RGB':
            img = img.convert('RGB')
            
        img = img.resize(TARGET_SIZE)
        img_array = np.array(img) / 255.0
        img_array = np.expand_dims(img_array, axis=0)

        predictions = model.predict(img_array)
        predicted_class_index = np.argmax(predictions)
        predicted_label = CLASS_LABELS[predicted_class_index]
        confidence = float(predictions[0][predicted_class_index])
        
        # Mock implementation for area_of_waste and place
        # These will be replaced with actual model predictions later
        area_of_waste = get_mock_area_of_waste(predicted_label, confidence)
        place = get_mock_place(predicted_label, confidence)

        return jsonify({
            'prediction': predicted_label, 
            'confidence': confidence,
            'area_of_waste': area_of_waste,
            'place': place
        }), 200

    except Exception as e:
        print(f"Prediction error: {e}")
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)
