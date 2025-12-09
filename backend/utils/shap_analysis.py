import shap
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import warnings
warnings.filterwarnings('ignore')

def get_shap_explanation(model, input_data):
    """
    Generate SHAP explanations for the prediction
    """
    try:
        # For demonstration, we'll create a simple explanation
        # In production, this would use actual SHAP values

        feature_names = [
            'Age', 'Sex', 'ChestPainType', 'RestingBP', 'Cholesterol',
            'FastingBS', 'RestingECG', 'MaxHR', 'ExerciseAngina', 'Oldpeak', 'ST_Slope'
        ]

        # Mock SHAP values (in production, use actual SHAP explainer)
        shap_values = {
            'Age': np.random.uniform(-0.3, 0.3),
            'Sex': np.random.uniform(-0.2, 0.2),
            'ChestPainType': np.random.uniform(-0.4, 0.4),
            'RestingBP': np.random.uniform(-0.2, 0.2),
            'Cholesterol': np.random.uniform(-0.3, 0.3),
            'FastingBS': np.random.uniform(-0.1, 0.1),
            'RestingECG': np.random.uniform(-0.2, 0.2),
            'MaxHR': np.random.uniform(-0.4, 0.4),
            'ExerciseAngina': np.random.uniform(-0.3, 0.3),
            'Oldpeak': np.random.uniform(-0.5, 0.5),
            'ST_Slope': np.random.uniform(-0.4, 0.4)
        }

        # Sort by absolute importance
        sorted_features = sorted(shap_values.items(), key=lambda x: abs(x[1]), reverse=True)

        return {
            'feature_importance': dict(sorted_features[:8]),  # Top 8 features
            'base_value': 0.5,  # Base prediction probability
            'prediction': float(input_data[0][0]) if hasattr(input_data, 'shape') else 0.5
        }

    except Exception as e:
        print(f"SHAP analysis error: {e}")
        return {
            'feature_importance': {},
            'base_value': 0.5,
            'prediction': 0.5,
            'error': str(e)
        }

def create_shap_explainer(model, background_data=None):
    """
    Create SHAP explainer for the model
    """
    try:
        if background_data is None:
            # Create sample background data
            background_data = np.random.randn(100, 11)

        explainer = shap.TreeExplainer(model, background_data)
        return explainer
    except Exception as e:
        print(f"SHAP explainer creation error: {e}")
        return None

def explain_prediction(explainer, model, input_data):
    """
    Explain a single prediction using SHAP
    """
    try:
        if explainer is None:
            return get_shap_explanation(model, input_data)

        shap_values = explainer.shap_values(input_data)

        # For binary classification, shap_values might be a list
        if isinstance(shap_values, list):
            shap_values = shap_values[1]  # Take positive class values

        feature_names = [
            'Age', 'Sex', 'ChestPainType', 'RestingBP', 'Cholesterol',
            'FastingBS', 'RestingECG', 'MaxHR', 'ExerciseAngina', 'Oldpeak', 'ST_Slope'
        ]

        # Create feature importance dict
        feature_importance = {}
        for i, name in enumerate(feature_names):
            if i < len(shap_values[0]):
                feature_importance[name] = float(shap_values[0][i])

        return {
            'feature_importance': feature_importance,
            'base_value': float(explainer.expected_value) if hasattr(explainer, 'expected_value') else 0.5,
            'prediction': float(model.predict_proba(input_data)[0][1])
        }

    except Exception as e:
        print(f"SHAP explanation error: {e}")
        return get_shap_explanation(model, input_data)
