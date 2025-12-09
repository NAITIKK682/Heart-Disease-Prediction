import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import accuracy_score, classification_report, roc_auc_score
import joblib
import os

def load_and_preprocess_data():
    """
    Load and preprocess the heart disease dataset
    First tries to load dataset.csv, falls back to synthetic data if not found
    """
    try:
        # Try to load real dataset
        df = pd.read_csv('dataset.csv')
        print("✅ Loaded real dataset from dataset.csv")
        print(f"Dataset shape: {df.shape}")
        print(f"Columns: {list(df.columns)}")

        # Check if target column exists
        target_columns = ['HeartDisease', 'target', 'Target', 'heart_disease', 'Heart_Disease']
        target_col = None
        for col in target_columns:
            if col in df.columns:
                target_col = col
                break

        if target_col is None:
            print("Warning: No standard target column found. Looking for binary columns...")
            # Try to find a binary column as target
            for col in df.columns:
                if df[col].nunique() == 2 and df[col].dtype in ['int64', 'int32', 'float64']:
                    target_col = col
                    print(f"Using '{col}' as target column")
                    break

        if target_col is None:
            raise ValueError("Could not identify target column. Please ensure your dataset has a column named 'HeartDisease' or similar.")

        # Rename target column to standard name
        if target_col != 'HeartDisease':
            df = df.rename(columns={target_col: 'HeartDisease'})

        print(f"Target distribution: {df['HeartDisease'].value_counts().to_dict()}")

        # Basic data quality checks
        print(f"Missing values: {df.isnull().sum().sum()}")
        print(f"Duplicate rows: {df.duplicated().sum()}")

        # Remove duplicates if any
        if df.duplicated().sum() > 0:
            df = df.drop_duplicates()
            print("Removed duplicate rows")

    except FileNotFoundError:
        print("⚠️  dataset.csv not found. Generating synthetic data...")
        # Create synthetic heart disease dataset
        np.random.seed(42)

        n_samples = 1000

        data = {
            'Age': np.random.normal(55, 10, n_samples).clip(20, 80),
            'Sex': np.random.choice(['M', 'F'], n_samples),
            'ChestPainType': np.random.choice(['TA', 'ATA', 'NAP', 'ASY'], n_samples),
            'RestingBP': np.random.normal(130, 20, n_samples).clip(90, 200),
            'Cholesterol': np.random.normal(200, 50, n_samples).clip(100, 400),
            'FastingBS': np.random.choice([0, 1], n_samples),
            'RestingECG': np.random.choice(['Normal', 'ST', 'LVH'], n_samples),
            'MaxHR': np.random.normal(150, 25, n_samples).clip(70, 200),
            'ExerciseAngina': np.random.choice(['N', 'Y'], n_samples),
            'Oldpeak': np.random.normal(1, 1.5, n_samples).clip(0, 6),
            'ST_Slope': np.random.choice(['Up', 'Flat', 'Down'], n_samples),
        }

        df = pd.DataFrame(data)

        # Create target variable (HeartDisease) based on risk factors
        risk_score = (
            (df['Age'] > 60).astype(int) * 2 +
            (df['Sex'] == 'M').astype(int) * 1 +
            (df['ChestPainType'] == 'ASY').astype(int) * 3 +
            (df['RestingBP'] > 140).astype(int) * 1 +
            (df['Cholesterol'] > 240).astype(int) * 2 +
            df['FastingBS'] * 2 +
            (df['RestingECG'] != 'Normal').astype(int) * 1 +
            (df['MaxHR'] < 120).astype(int) * 2 +
            (df['ExerciseAngina'] == 'Y').astype(int) * 2 +
            (df['Oldpeak'] > 2).astype(int) * 3 +
            (df['ST_Slope'] == 'Down').astype(int) * 2
        )

        df['HeartDisease'] = (risk_score > 8).astype(int)

    return df

def preprocess_features(df):
    """
    Preprocess features for training
    """
    # Encode categorical variables
    categorical_cols = ['Sex', 'ChestPainType', 'RestingECG', 'ExerciseAngina', 'ST_Slope']

    label_encoders = {}
    for col in categorical_cols:
        le = LabelEncoder()
        df[col] = le.fit_transform(df[col])
        label_encoders[col] = le

    # Scale numerical features
    numerical_cols = ['Age', 'RestingBP', 'Cholesterol', 'MaxHR', 'Oldpeak']
    scaler = StandardScaler()
    df[numerical_cols] = scaler.fit_transform(df[numerical_cols])

    return df, label_encoders, scaler

def train_model():
    """
    Train the heart disease prediction model
    """
    print("Loading and preprocessing data...")

    # Load data
    df = load_and_preprocess_data()

    # Preprocess features
    df_processed, label_encoders, scaler = preprocess_features(df)

    # Split features and target
    X = df_processed.drop('HeartDisease', axis=1)
    y = df_processed['HeartDisease']

    # Split into train and test sets
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    print("Training Random Forest model...")

    # Train Random Forest model
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        min_samples_split=5,
        min_samples_leaf=2,
        random_state=42,
        class_weight='balanced'
    )

    model.fit(X_train, y_train)

    # Evaluate model
    y_pred = model.predict(X_test)
    y_pred_proba = model.predict_proba(X_test)[:, 1]

    accuracy = accuracy_score(y_test, y_pred)
    roc_auc = roc_auc_score(y_test, y_pred_proba)

    print("\nModel Performance:")
    print(f"Accuracy: {accuracy:.4f}")
    print(f"ROC AUC: {roc_auc:.4f}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

    # Feature importance
    feature_importance = pd.DataFrame({
        'feature': X.columns,
        'importance': model.feature_importances_
    }).sort_values('importance', ascending=False)

    print("\nTop 10 Feature Importances:")
    print(feature_importance.head(10))

    # Save model and preprocessing objects
    os.makedirs('model', exist_ok=True)

    joblib.dump(model, 'model/heart_model.pkl')
    joblib.dump(label_encoders, 'model/label_encoders.pkl')
    joblib.dump(scaler, 'model/scaler.pkl')

    print("\nModel and preprocessing objects saved successfully!")

    return model, accuracy, roc_auc

if __name__ == "__main__":
    model, accuracy, roc_auc = train_model()
    print("\nTraining completed!")
    print(f"Final Model Accuracy: {accuracy:.4f}")
    print(f"ROC AUC Score: {roc_auc:.4f}")
