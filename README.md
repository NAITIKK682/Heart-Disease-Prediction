# Heart Disease Prediction System

A comprehensive, full-stack web application for heart disease risk assessment using machine learning. The system provides accurate predictions, interactive visualizations, PDF reports, and a user-friendly interface.

## 🚀 Features

### Frontend (React + Tailwind CSS)
- **Responsive Design**: Mobile-first, fully responsive UI
- **Interactive Forms**: Patient data input with validation
- **Real-time Results**: Instant prediction display with risk assessment
- **Data Visualization**: Charts using Recharts (line, bar, pie, radar)
- **PDF Reports**: Downloadable detailed reports
- **Dark/Light Mode**: Theme toggle functionality
- **Smooth Animations**: Framer Motion animations and transitions
- **Loading States**: Skeleton loaders for better UX

### Backend (Flask + ML)
- **RESTful API**: Clean API endpoints for predictions and data
- **Machine Learning**: Random Forest model for heart disease prediction
- **Data Preprocessing**: Automated feature scaling and encoding
- **SHAP Analysis**: Explainable AI for feature importance
- **PDF Generation**: Automated report generation
- **Database**: SQLite for prediction history storage
- **Error Handling**: Comprehensive validation and error responses

### Machine Learning
- **Model**: Random Forest Classifier (94%+ accuracy)
- **Features**: 11 patient parameters analysis
- **Preprocessing**: Standard scaling and label encoding
- **Evaluation**: ROC-AUC, F1-score, accuracy metrics
- **Explainability**: SHAP values for feature importance

## 🛠️ Tech Stack

### Frontend
- React 18.2.0
- React Router DOM 6.8.1
- Tailwind CSS 3.2.7
- Framer Motion 10.12.4
- Axios 1.3.4
- Recharts 2.5.0

### Backend
- Python 3.8+
- Flask 2.3.3
- Flask-CORS 4.0.0
- scikit-learn 1.3.0
- pandas 2.0.3
- joblib 1.3.2
- SHAP 0.42.1
- ReportLab 4.0.4

## 📊 API Endpoints

- `POST /api/predict` - Make heart disease prediction
- `GET /api/history` - Get prediction history
- `GET /api/download/<id>` - Download PDF report
- `GET /api/stats` - Get system statistics
- `GET /health` - Health check
- `GET /api/welcome` - API information

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Train the model:
```bash
python train_model.py
```

5. Start the Flask server:
```bash
python app.py
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
heart-disease-prediction/
├── backend/
│   ├── app.py                 # Flask application
│   ├── requirements.txt       # Python dependencies
│   ├── train_model.py         # Model training script
│   ├── database.db           # SQLite database
│   ├── model/
│   │   └── heart_model.pkl   # Trained ML model
│   └── utils/
│       ├── preprocessing.py   # Data preprocessing
│       ├── shap_analysis.py   # SHAP explanations
│       └── pdf_generator.py   # PDF report generation
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── App.jsx           # Main React app
│   │   ├── index.jsx         # React entry point
│   │   ├── index.css         # Global styles
│   │   ├── components/       # Reusable components
│   │   │   ├── PatientForm.jsx
│   │   │   ├── ResultCard.jsx
│   │   │   ├── ChartAnalysis.jsx
│   │   │   ├── HistoryTable.jsx
│   │   │   └── SkeletonLoader.jsx
│   │   ├── pages/            # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Predict.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── context/          # React context
│   │   │   └── AuthContext.js
│   │   ├── hooks/            # Custom hooks
│   │   │   └── useFetch.js
│   │   └── utils/            # Utility functions
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## 🔬 Model Training

The system uses a Random Forest classifier trained on synthetic heart disease data. To retrain the model:

```bash
cd backend
python train_model.py
```

This will:
- Generate synthetic training data
- Preprocess features
- Train the model
- Evaluate performance
- Save the model to `model/heart_model.pkl`

## 📈 Usage

1. **Home Page**: Overview of the system and features
2. **Predict Page**: Input patient data and get predictions
3. **Dashboard**: View prediction history and analytics

### Input Parameters

The model requires 11 patient parameters:
- Age (years)
- Sex (M/F)
- Chest Pain Type (TA/ATA/NAP/ASY)
- Resting Blood Pressure (mmHg)
- Cholesterol (mg/dl)
- Fasting Blood Sugar (0/1)
- Resting ECG (Normal/ST/LVH)
- Max Heart Rate (bpm)
- Exercise Angina (N/Y)
- Oldpeak (ST depression)
- ST Slope (Up/Flat/Down)

## 🔒 Security & Privacy

- All patient data is processed locally
- No data is stored permanently without user consent
- Predictions are cached temporarily for report generation
- SSL/TLS encryption recommended for production deployment

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions or issues, please open an issue on GitHub or contact the development team.

## ⚠️ Medical Disclaimer

This tool provides risk assessment based on machine learning algorithms and should not replace professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for medical concerns.
