import pandas as pd
import numpy as np
import joblib
import os
from sklearn.preprocessing import StandardScaler, LabelEncoder

# Load saved encoders and scalers
MODEL_DIR = os.path.join(os.path.dirname(__file__), '..', 'model')
try:
    label_encoders = joblib.load(os.path.join(MODEL_DIR, 'label_encoders.pkl'))
    scaler = joblib.load(os.path.join(MODEL_DIR, 'scaler.pkl'))
    print("Loaded saved encoders and scaler")
except Exception as e:
    print(f"Could not load saved preprocessing objects: {e}")
    # Fallback to default encoders
    label_encoders = {}
    scaler = StandardScaler()

# Fallback categorical mappings (used if encoders not loaded)
CATEGORY_MAPPINGS = {
    'Sex': {'M': 1, 'F': 0},
    'ChestPainType': {'TA': 0, 'ATA': 1, 'NAP': 2, 'ASY': 3},
    'RestingECG': {'Normal': 0, 'ST': 1, 'LVH': 2},
    'ExerciseAngina': {'N': 0, 'Y': 1},
    'ST_Slope': {'Down': 0, 'Flat': 1, 'Up': 2}
}

def preprocess_input(data):
    """
    Preprocess input data for prediction
    """
    try:
        # Convert to DataFrame
        df = pd.DataFrame([data])

        # Handle categorical variables using loaded encoders
        if label_encoders:
            for col, encoder in label_encoders.items():
                if col in df.columns:
                    try:
                        df[col] = encoder.transform(df[col])
                    except:
                        # If encoding fails, use fallback mapping
                        if col in CATEGORY_MAPPINGS:
                            df[col] = df[col].map(CATEGORY_MAPPINGS[col]).fillna(0)
        else:
            # Fallback to manual mapping
            for col, mapping in CATEGORY_MAPPINGS.items():
                if col in df.columns:
                    df[col] = df[col].map(mapping).fillna(0)

        # Ensure numeric columns are numeric
        numeric_cols = ['Age', 'RestingBP', 'Cholesterol', 'FastingBS', 'MaxHR', 'Oldpeak']
        for col in numeric_cols:
            if col in df.columns:
                df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0)

        # Scale numeric features using loaded scaler
        if scaler:
            df[numeric_cols] = scaler.transform(df[numeric_cols])
        else:
            # Fallback scaling
            df[numeric_cols] = (df[numeric_cols] - df[numeric_cols].mean()) / df[numeric_cols].std()

        # Ensure all expected columns are present
        expected_columns = [
            'Age', 'Sex', 'ChestPainType', 'RestingBP', 'Cholesterol',
            'FastingBS', 'RestingECG', 'MaxHR', 'ExerciseAngina', 'Oldpeak', 'ST_Slope'
        ]

        for col in expected_columns:
            if col not in df.columns:
                df[col] = 0

        # Return as numpy array in correct order
        return df[expected_columns].values

    except Exception as e:
        print(f"Preprocessing error: {e}")
        # Return zeros if preprocessing fails
        return np.zeros((1, 11))

def validate_input(data):
    """
    Validate input data
    """
    errors = []

    # Required fields
    required_fields = [
        'Age', 'Sex', 'ChestPainType', 'RestingBP', 'Cholesterol',
        'FastingBS', 'RestingECG', 'MaxHR', 'ExerciseAngina', 'Oldpeak', 'ST_Slope'
    ]

    for field in required_fields:
        if field not in data:
            errors.append(f"Missing required field: {field}")

    # Validate ranges
    if 'Age' in data:
        try:
            age = float(data['Age'])
            if not (18 <= age <= 100):
                errors.append("Age must be between 18 and 100")
        except:
            errors.append("Age must be a valid number")

    if 'RestingBP' in data:
        try:
            bp = float(data['RestingBP'])
            if not (50 < bp < 250):
                errors.append("Resting blood pressure must be between 51 and 249")
        except:
            errors.append("Resting blood pressure must be a valid number")

    if 'Cholesterol' in data:
        try:
            chol = float(data['Cholesterol'])
            if not (100 <= chol <= 600):
                errors.append("Cholesterol must be between 100 and 600")
        except:
            errors.append("Cholesterol must be a valid number")

    if 'MaxHR' in data:
        try:
            hr = float(data['MaxHR'])
            if not (50 < hr < 250):
                errors.append("Max heart rate must be between 51 and 249")
        except:
            errors.append("Max heart rate must be a valid number")

    # Validate categorical values
    if 'Sex' in data and data['Sex'] not in ['M', 'F']:
        errors.append("Sex must be 'M' or 'F'")

    if 'ChestPainType' in data and data['ChestPainType'] not in ['TA', 'ATA', 'NAP', 'ASY']:
        errors.append("Chest pain type must be one of: TA, ATA, NAP, ASY")

    if 'RestingECG' in data and data['RestingECG'] not in ['Normal', 'ST', 'LVH']:
        errors.append("Resting ECG must be one of: Normal, ST, LVH")

    if 'ExerciseAngina' in data and data['ExerciseAngina'] not in ['N', 'Y']:
        errors.append("Exercise angina must be 'N' or 'Y'")

    if 'ST_Slope' in data and data['ST_Slope'] not in ['Down', 'Flat', 'Up']:
        errors.append("ST slope must be one of: Down, Flat, Up")

    if 'FastingBS' in data:
        try:
            fbs = int(data['FastingBS'])
            if fbs not in [0, 1]:
                errors.append("Fasting blood sugar must be 0 or 1")
        except:
            errors.append("Fasting blood sugar must be 0 or 1")

    return errors
