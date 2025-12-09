from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np
from datetime import datetime
import sqlite3
import os
from utils.preprocessing import preprocess_input, validate_input
from utils.pdf_generator import generate_pdf_report
from utils.shap_analysis import get_shap_explanation
import logging

app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load the trained model and scaler at startup
MODEL_DIR = os.path.join(os.path.dirname(__file__), 'model')
MODEL_PATH = os.path.join(MODEL_DIR, 'heart_model.pkl')
SCALER_PATH = os.path.join(MODEL_DIR, 'scaler.pkl')

try:
    model = joblib.load(MODEL_PATH)
    scaler = joblib.load(SCALER_PATH)
    logger.info("Model and scaler loaded successfully")
except Exception as e:
    logger.error(f"Critical error loading model or scaler: {e}")
    logger.error("Exiting application due to missing model files")
    exit(1)  # Exit if model or scaler fails to load

# Database setup
DATABASE = 'database.db'

def init_db():
    with sqlite3.connect(DATABASE) as conn:
        conn.execute('''
            CREATE TABLE IF NOT EXISTS predictions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                patient_data TEXT NOT NULL,
                prediction INTEGER NOT NULL,
                probability REAL NOT NULL,
                prediction_text TEXT NOT NULL
            )
        ''')
        conn.commit()

init_db()

@app.route('/api/predict', methods=['POST'])
def predict():
    try:
        # Strict JSON validation
        if not request.is_json:
            return jsonify({'error': 'Request must be JSON'}), 400

        data = request.get_json()
        if not isinstance(data, dict):
            return jsonify({'error': 'Request body must be a JSON object'}), 400

        # Validate all required fields are present and numeric where expected
        required_fields = [
            'Age', 'Sex', 'ChestPainType', 'RestingBP', 'Cholesterol',
            'FastingBS', 'RestingECG', 'MaxHR', 'ExerciseAngina', 'Oldpeak', 'ST_Slope'
        ]

        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400

        # Validate input using preprocessing validation
        validation_errors = validate_input(data)
        if validation_errors:
            return jsonify({'error': '; '.join(validation_errors)}), 400

        # Preprocess input with exact order
        processed_data = preprocess_input(data)

        # Make prediction
        prediction_proba = model.predict_proba(processed_data)[0][1]
        probability = max(0.0, min(100.0, prediction_proba * 100))  # Clamp to 0-100%

        # Determine confidence as integer (0-100)
        confidence = int(round(probability))

        # Determine risk level based on probability
        if probability >= 70:
            risk_level = 'High'
        elif probability >= 40:
            risk_level = 'Medium'
        else:
            risk_level = 'Low'

        prediction = 1 if probability >= 50 else 0
        prediction_text = 'Heart Disease Detected' if prediction == 1 else 'No Heart Disease Detected'

        # Get SHAP explanation
        try:
            shap_values = get_shap_explanation(model, processed_data)
        except:
            shap_values = None

        # Save to database
        with sqlite3.connect(DATABASE) as conn:
            cursor = conn.cursor()
            cursor.execute('''
                INSERT INTO predictions (patient_data, prediction, probability, prediction_text)
                VALUES (?, ?, ?, ?)
            ''', (
                str(data),
                int(prediction),
                float(probability / 100),  # Store as decimal in DB
                prediction_text
            ))
            prediction_id = cursor.lastrowid
            conn.commit()

        # Generate PDF report
        report_path = generate_pdf_report(prediction_id, data, prediction, probability / 100, shap_values)

        result = {
            'prediction': int(prediction),
            'probability': float(probability),
            'prediction_text': prediction_text,
            'confidence': confidence,
            'risk_level': risk_level,
            'report_url': f'/api/download/{prediction_id}',
            'shap_explanation': shap_values
        }

        logger.info(f"Prediction made: {result}")
        return jsonify(result)

    except Exception as e:
        logger.error(f"Prediction error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/history', methods=['GET'])
def get_history():
    try:
        limit = request.args.get('limit', 50, type=int)
        offset = request.args.get('offset', 0, type=int)

        with sqlite3.connect(DATABASE) as conn:
            cursor = conn.cursor()
            cursor.execute('''
                SELECT id, timestamp, patient_data, prediction, probability, prediction_text
                FROM predictions
                ORDER BY timestamp DESC
                LIMIT ? OFFSET ?
            ''', (limit, offset))

            rows = cursor.fetchall()

        history = []
        for row in rows:
            try:
                patient_data = eval(row[2])  # Convert string back to dict
            except:
                patient_data = {}

            history.append({
                'id': row[0],
                'timestamp': row[1],
                'patient_data': patient_data,
                'prediction': row[3],
                'probability': row[4],
                'prediction_text': row[5]
            })

        return jsonify({'history': history})

    except Exception as e:
        logger.error(f"History fetch error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/download/<int:prediction_id>', methods=['GET'])
def download_report(prediction_id):
    try:
        report_path = f'reports/report_{prediction_id}.pdf'
        if os.path.exists(report_path):
            return send_file(report_path, as_attachment=True)
        else:
            return jsonify({'error': 'Report not found'}), 404
    except Exception as e:
        logger.error(f"Download error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/stats', methods=['GET'])
def get_stats():
    try:
        with sqlite3.connect(DATABASE) as conn:
            cursor = conn.cursor()

            # Get total predictions
            cursor.execute('SELECT COUNT(*) FROM predictions')
            total_predictions = cursor.fetchone()[0]

            if total_predictions == 0:
                return jsonify({
                    'total_predictions': 0,
                    'average_probability': 0,
                    'positive_rate': 0
                })

            # Get average probability
            cursor.execute('SELECT AVG(probability) FROM predictions')
            average_probability = cursor.fetchone()[0] or 0

            # Get positive rate
            cursor.execute('SELECT COUNT(*) FROM predictions WHERE prediction = 1')
            positive_count = cursor.fetchone()[0]
            positive_rate = positive_count / total_predictions if total_predictions > 0 else 0

        return jsonify({
            'total_predictions': total_predictions,
            'average_probability': average_probability,
            'positive_rate': positive_rate
        })

    except Exception as e:
        logger.error(f"Stats error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/test-predict', methods=['POST'])
def test_predict():
    """
    Test endpoint for development - returns prediction without saving to database
    """
    try:
        # Strict JSON validation
        if not request.is_json:
            return jsonify({'error': 'Request must be JSON'}), 400

        data = request.get_json()
        if not isinstance(data, dict):
            return jsonify({'error': 'Request body must be a JSON object'}), 400

        # Validate all required fields are present and numeric where expected
        required_fields = [
            'Age', 'Sex', 'ChestPainType', 'RestingBP', 'Cholesterol',
            'FastingBS', 'RestingECG', 'MaxHR', 'ExerciseAngina', 'Oldpeak', 'ST_Slope'
        ]

        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400

        # Validate input using preprocessing validation
        validation_errors = validate_input(data)
        if validation_errors:
            return jsonify({'error': '; '.join(validation_errors)}), 400

        # Preprocess input with exact order
        processed_data = preprocess_input(data)

        # Make prediction
        prediction_proba = model.predict_proba(processed_data)[0][1]
        probability = max(0.0, min(100.0, prediction_proba * 100))  # Clamp to 0-100%

        # Determine confidence as integer (0-100)
        confidence = int(round(probability))

        # Determine risk level based on probability
        if probability >= 70:
            risk_level = 'High'
        elif probability >= 40:
            risk_level = 'Medium'
        else:
            risk_level = 'Low'

        prediction = 1 if probability >= 50 else 0
        prediction_text = 'Heart Disease Detected' if prediction == 1 else 'No Heart Disease Detected'

        # Get SHAP explanation
        try:
            shap_values = get_shap_explanation(model, processed_data)
        except:
            shap_values = None

        result = {
            'prediction': int(prediction),
            'probability': float(probability),
            'prediction_text': prediction_text,
            'confidence': confidence,
            'risk_level': risk_level,
            'shap_explanation': shap_values
        }

        logger.info(f"Test prediction made: {result}")
        return jsonify(result)

    except Exception as e:
        logger.error(f"Test prediction error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/welcome', methods=['GET'])
def welcome():
    return jsonify({
        'message': 'Welcome to Heart Disease Prediction API',
        'version': '1.0.0',
        'endpoints': [
            '/api/predict (POST)',
            '/api/test-predict (POST)',
            '/api/history (GET)',
            '/api/download/<id> (GET)',
            '/api/stats (GET)',
            '/health (GET)'
        ]
    })

if __name__ == '__main__':
    # Create reports directory if it doesn't exist
    os.makedirs('reports', exist_ok=True)
    app.run(debug=True, host='0.0.0.0', port=5000)
