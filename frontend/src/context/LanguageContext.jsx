import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    // App.jsx
    appTitle: "Heart Disease Prediction System",
    startPrediction: "Start Prediction →",
    viewDashboard: "View Dashboard",

    // Predict.jsx
    heartDiseaseRiskAssessment: "Heart Disease Risk Assessment",
    predictDescription: "Fill in the patient information below to get an AI-powered heart disease risk prediction. All calculations are performed using advanced machine learning algorithms.",
    viewSampleReport: "View Sample Report",
    sampleReportDescription: "See an example of a completed heart disease risk report",
    patientInformation: "Patient Information",
    name: "Name",
    dateOfBirth: "Date of Birth",
    enterPatientName: "Enter patient name",
    dateOfBirthLabel: "Date of birth",
    readyForAnalysis: "Ready for Analysis",
    readyForAnalysisDescription: "Fill out the form and click \"Predict\" to get your heart disease risk assessment.",
    analysisAndInsights: "Analysis & Insights",
    backToHome: "Back to Home",
    viewDashboardBtn: "View Dashboard",
    medicalDisclaimer: "Medical Disclaimer",
    disclaimerText: "This is not a diagnosis. This tool provides risk assessment based on machine learning algorithms and should not replace professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for medical concerns. The predictions are for informational purposes only.",

    // Home.jsx
    heartDisease: "Heart Disease",
    predictionSystem: "Prediction System",
    homeDescription: "Advanced AI-powered risk assessment using machine learning. Get accurate predictions and detailed analysis reports with cutting-edge medical technology.",
    aiPoweredAnalysis: "AI-Powered Analysis",
    aiPoweredAnalysisDescription: "Leveraging state-of-the-art machine learning models trained on extensive medical datasets for precise heart disease risk evaluation.",
    detailedAnalytics: "Detailed Analytics",
    detailedAnalyticsDescription: "Comprehensive visual analytics and SHAP explanations to interpret prediction factors and enhance clinical decision-making.",
    pdfReports: "PDF Reports",
    pdfReportsDescription: "Generate and download professional PDF reports containing all analysis, predictions, and personalized recommendations.",
    homeDisclaimer: "This AI-powered tool provides risk assessment for informational purposes only and should not replace professional medical advice, diagnosis, or treatment. Predictions are based on statistical models and may not account for all individual factors. Always consult qualified healthcare professionals for medical concerns and decisions.",
    medicalDisclaimer: "Medical Disclaimer",
    medicalDisclaimerText: "This AI-powered tool provides risk assessment for informational purposes only and should not replace professional medical advice, diagnosis, or treatment. Predictions are based on statistical models and may not account for all individual factors. Always consult qualified healthcare professionals for medical concerns and decisions.",
    copyright: "© 2025 Naitik Kushwaha. All rights reserved.",
    contact: "Contact: naitikk682@gmail.com",
    designedBy: "Designed & Developed by Naitik Kushwaha",
    github: "GitHub",
    instagram: "Instagram",
    linkedin: "LinkedIn",

    // Dashboard.jsx
    dashboard: "Dashboard",
    dashboardDescription: "View your prediction history, analytics, and download reports.",
    refresh: "Refresh",
    exportCsv: "Export CSV",
    welcomeDashboard: "Welcome to Your Heart Disease Prediction Dashboard",
    dashboardWelcomeDesc: "Monitor your prediction history, view detailed analytics, and access comprehensive reports. All data is securely stored and processed using advanced machine learning algorithms.",
    totalPredictions: "Total Predictions",
    avgRiskScore: "Avg Risk Score",
    positiveRate: "Positive Rate",
    highRiskCases: "High-Risk Cases",
    predictionHistory: "Prediction History",
    searchPredictions: "Search predictions...",
    date: "Date",
    patientInfo: "Patient Info",
    probability: "Probability",
    riskLevel: "Risk Level",
    result: "Result",
    actions: "Actions",
    noHistory: "No prediction history available yet.",
    makePredictions: "Make some predictions to see your history here.",
    showing: "Showing",
    to: "to",
    of: "of",
    entries: "entries",
    previous: "Previous",
    next: "Next",
    backToHomeLink: "← Back to Home",
    startNewPrediction: "Start New Prediction →",

    // PatientForm.jsx
    age: "Age",
    sex: "Sex",
    chestPainType: "Chest Pain Type",
    restingBloodPressure: "Resting Blood Pressure",
    cholesterol: "Cholesterol",
    fastingBloodSugar: "Fasting Blood Sugar",
    restingEcg: "Resting ECG",
    maximumHeartRate: "Maximum Heart Rate",
    exerciseInducedAngina: "Exercise Induced Angina",
    stDepression: "ST Depression",
    stSlope: "ST Slope",
    enterAge: "Enter age",
    mmHg: "mmHg",
    mgDl: "mg/dl",
    bpm: "bpm",
    mm: "mm",
    male: "Male",
    female: "Female",
    typicalAngina: "Typical Angina",
    atypicalAngina: "Atypical Angina",
    nonAnginalPain: "Non-Anginal Pain",
    asymptomatic: "Asymptomatic",
    lessThan120: "< 120 mg/dl",
    greaterThan120: "> 120 mg/dl",
    normal: "Normal",
    stAbnormality: "ST-T Wave Abnormality",
    lvHypertrophy: "Left Ventricular Hypertrophy",
    no: "No",
    yes: "Yes",
    upslope: "Upsloping",
    flat: "Flat",
    downslope: "Downsloping",
    analyzing: "Analyzing...",
    predictHeartDiseaseRisk: "Predict Heart Disease Risk",
    patientInformationForm: "Patient Information",

    // ResultCard.jsx
    highRisk: "High Risk",
    mediumRisk: "Medium Risk",
    lowRisk: "Low Risk",
    risk: "Risk",
    probabilityLabel: "Probability:",
    confidence: "Confidence:",
    riskAssessment: "Risk Assessment",
    heartDiseaseProbability: "Heart Disease Probability:",
    confidenceLevel: "Confidence Level:",
    riskCategory: "Risk Category:",
    downloadDetailedReport: "Download Detailed Report",
    importantNotice: "Important Notice",
    noticeText: "This prediction suggests a potential heart disease risk. Please consult with a healthcare professional for proper medical evaluation and diagnosis. This tool is for informational purposes only and should not replace professional medical advice.",

    // HistoryTable.jsx
    ageLabel: "Age:",
    sexLabel: "Sex:",
    heartDisease: "Heart Disease",
    normal: "Normal",
    high: "High",
    moderate: "Moderate",
    low: "Low"
  },
  hi: {
    // App.jsx
    appTitle: "हृदय रोग भविष्यवाणी प्रणाली",
    startPrediction: "भविष्यवाणी शुरू करें →",
    viewDashboard: "डैशबोर्ड देखें",

    // Predict.jsx
    heartDiseaseRiskAssessment: "हृदय रोग जोखिम मूल्यांकन",
    predictDescription: "एआई-संचालित हृदय रोग जोखिम भविष्यवाणी प्राप्त करने के लिए नीचे रोगी की जानकारी भरें। सभी गणनाएं उन्नत मशीन लर्निंग एल्गोरिदम का उपयोग करके की जाती हैं।",
    viewSampleReport: "नमूना रिपोर्ट देखें",
    sampleReportDescription: "पूर्ण हृदय रोग जोखिम रिपोर्ट का एक उदाहरण देखें",
    patientInformation: "रोगी की जानकारी",
    name: "नाम",
    dateOfBirth: "जन्म तिथि",
    enterPatientName: "रोगी का नाम दर्ज करें",
    dateOfBirthLabel: "जन्म तिथि",
    readyForAnalysis: "विश्लेषण के लिए तैयार",
    readyForAnalysisDescription: "अपनी हृदय रोग जोखिम मूल्यांकन प्राप्त करने के लिए फॉर्म भरें और \"भविष्यवाणी करें\" पर क्लिक करें।",
    analysisAndInsights: "विश्लेषण और अंतर्दृष्टि",
    backToHome: "घर वापस जाएं",
    viewDashboardBtn: "डैशबोर्ड देखें",
    medicalDisclaimer: "चिकित्सा अस्वीकरण",
    disclaimerText: "यह निदान नहीं है। यह उपकरण मशीन लर्निंग एल्गोरिदम के आधार पर जोखिम मूल्यांकन प्रदान करता है और यह पेशेवर चिकित्सा सलाह, निदान या उपचार को प्रतिस्थापित नहीं कर सकता। चिकित्सा संबंधी चिंताओं के लिए हमेशा योग्य स्वास्थ्य देखभाल पेशेवरों से परामर्श करें। भविष्यवाणियां केवल सूचनात्मक उद्देश्यों के लिए हैं।",

    // Home.jsx
    heartDisease: "हृदय रोग",
    predictionSystem: "भविष्यवाणी प्रणाली",
    homeDescription: "मशीन लर्निंग का उपयोग करके उन्नत एआई-संचालित जोखिम मूल्यांकन। अत्याधुनिक चिकित्सा प्रौद्योगिकी के साथ सटीक भविष्यवाणियां और विस्तृत विश्लेषण रिपोर्ट प्राप्त करें।",
    aiPoweredAnalysis: "एआई-संचालित विश्लेषण",
    aiPoweredAnalysisDescription: "विस्तृत चिकित्सा डेटासेट पर प्रशिक्षित अत्याधुनिक मशीन लर्निंग मॉडल का लाभ उठाकर सटीक हृदय रोग जोखिम मूल्यांकन।",
    detailedAnalytics: "विस्तृत विश्लेषण",
    detailedAnalyticsDescription: "क्लिनिकल निर्णय लेने को बढ़ाने के लिए भविष्यवाणी कारकों की व्याख्या करने के लिए व्यापक दृश्य विश्लेषण और SHAP स्पष्टीकरण।",
    pdfReports: "PDF रिपोर्ट",
    pdfReportsDescription: "सभी विश्लेषण, भविष्यवाणियां और व्यक्तिगत सिफारिशें युक्त पेशेवर PDF रिपोर्ट तैयार करें और डाउनलोड करें।",
    homeDisclaimer: "यह एआई-संचालित उपकरण केवल सूचनात्मक उद्देश्यों के लिए जोखिम मूल्यांकन प्रदान करता है और यह पेशेवर चिकित्सा सलाह, निदान या उपचार को प्रतिस्थापित नहीं कर सकता। भविष्यवाणियां सांख्यिकीय मॉडल पर आधारित हैं और सभी व्यक्तिगत कारकों को ध्यान में नहीं रख सकती हैं। चिकित्सा संबंधी चिंताओं और निर्णयों के लिए हमेशा योग्य स्वास्थ्य देखभाल पेशेवरों से परामर्श करें।",
    medicalDisclaimerText: "यह एआई-संचालित उपकरण केवल सूचनात्मक उद्देश्यों के लिए जोखिम मूल्यांकन प्रदान करता है और यह पेशेवर चिकित्सा सलाह, निदान या उपचार को प्रतिस्थापित नहीं कर सकता। भविष्यवाणियां सांख्यिकीय मॉडल पर आधारित हैं और सभी व्यक्तिगत कारकों को ध्यान में नहीं रख सकती हैं। चिकित्सा संबंधी चिंताओं और निर्णयों के लिए हमेशा योग्य स्वास्थ्य देखभाल पेशेवरों से परामर्श करें।",
    copyright: "© 2025 नैतिक कुशवाहा। सर्वाधिकार सुरक्षित।",
    contact: "संपर्क: naitikk682@gmail.com",
    designedBy: "नैतिक कुशवाहा द्वारा डिज़ाइन और विकसित",
    github: "गिटहब",
    instagram: "इंस्टाग्राम",
    linkedin: "लिंक्डइन",

    // Dashboard.jsx
    dashboard: "डैशबोर्ड",
    dashboardDescription: "अपनी भविष्यवाणी इतिहास, विश्लेषण देखें और रिपोर्ट डाउनलोड करें।",
    refresh: "रीफ्रेश",
    exportCsv: "CSV निर्यात करें",
    welcomeDashboard: "आपके हृदय रोग भविष्यवाणी डैशबोर्ड में आपका स्वागत है",
    dashboardWelcomeDesc: "अपनी भविष्यवाणी इतिहास की निगरानी करें, विस्तृत विश्लेषण देखें और व्यापक रिपोर्ट तक पहुंचें। सभी डेटा सुरक्षित रूप से संग्रहीत और उन्नत मशीन लर्निंग एल्गोरिदम का उपयोग करके संसाधित किया जाता है।",
    totalPredictions: "कुल भविष्यवाणियां",
    avgRiskScore: "औसत जोखिम स्कोर",
    positiveRate: "सकारात्मक दर",
    highRiskCases: "उच्च-जोखिम मामले",
    predictionHistory: "भविष्यवाणी इतिहास",
    searchPredictions: "भविष्यवाणियां खोजें...",
    date: "तारीख",
    patientInfo: "रोगी की जानकारी",
    probability: "संभावना",
    riskLevel: "जोखिम स्तर",
    result: "परिणाम",
    actions: "क्रियाएं",
    noHistory: "अभी तक कोई भविष्यवाणी इतिहास उपलब्ध नहीं है।",
    makePredictions: "यहां अपना इतिहास देखने के लिए कुछ भविष्यवाणियां करें।",
    showing: "दिखा रहा है",
    to: "से",
    of: "का",
    entries: "प्रविष्टियां",
    previous: "पिछला",
    next: "अगला",
    backToHomeLink: "← घर वापस जाएं",
    startNewPrediction: "नई भविष्यवाणी शुरू करें →",

    // PatientForm.jsx
    age: "आयु",
    sex: "लिंग",
    chestPainType: "छाती दर्द का प्रकार",
    restingBloodPressure: "विश्राम रक्तचाप",
    cholesterol: "कोलेस्ट्रॉल",
    fastingBloodSugar: "उपवास रक्त शर्करा",
    restingEcg: "विश्राम ECG",
    maximumHeartRate: "अधिकतम हृदय दर",
    exerciseInducedAngina: "व्यायाम प्रेरित एंजाइना",
    stDepression: "ST अवसाद",
    stSlope: "ST ढलान",
    enterAge: "आयु दर्ज करें",
    mmHg: "mmHg",
    mgDl: "mg/dl",
    bpm: "bpm",
    mm: "mm",
    male: "पुरुष",
    female: "महिला",
    typicalAngina: "विशिष्ट एंजाइना",
    atypicalAngina: "अविशिष्ट एंजाइना",
    nonAnginalPain: "गैर-एंजाइना दर्द",
    asymptomatic: "लक्षणरहित",
    lessThan120: "< 120 mg/dl",
    greaterThan120: "> 120 mg/dl",
    normal: "सामान्य",
    stAbnormality: "ST-T तरंग असामान्यता",
    lvHypertrophy: "बाएं वेंट्रिकुलर हाइपरट्रॉफी",
    no: "नहीं",
    yes: "हाँ",
    upslope: "ऊपर की ओर ढलान",
    flat: "समतल",
    downslope: "नीचे की ओर ढलान",
    analyzing: "विश्लेषण कर रहा है...",
    predictHeartDiseaseRisk: "हृदय रोग जोखिम भविष्यवाणी करें",
    patientInformationForm: "रोगी की जानकारी",

    // ResultCard.jsx
    highRisk: "उच्च जोखिम",
    mediumRisk: "मध्यम जोखिम",
    lowRisk: "कम जोखिम",
    risk: "जोखिम",
    probabilityLabel: "संभावना:",
    confidence: "आत्मविश्वास:",
    riskAssessment: "जोखिम मूल्यांकन",
    heartDiseaseProbability: "हृदय रोग संभावना:",
    confidenceLevel: "आत्मविश्वास स्तर:",
    riskCategory: "जोखिम श्रेणी:",
    downloadDetailedReport: "विस्तृत रिपोर्ट डाउनलोड करें",
    importantNotice: "महत्वपूर्ण सूचना",
    noticeText: "यह भविष्यवाणी संभावित हृदय रोग जोखिम का सुझाव देती है। कृपया उचित चिकित्सा मूल्यांकन और निदान के लिए स्वास्थ्य देखभाल पेशेवर से परामर्श करें। यह उपकरण केवल सूचनात्मक उद्देश्यों के लिए है और यह पेशेवर चिकित्सा सलाह को प्रतिस्थापित नहीं कर सकता।",

    // HistoryTable.jsx
    ageLabel: "आयु:",
    sexLabel: "लिंग:",
    heartDisease: "हृदय रोग",
    normal: "सामान्य",
    high: "उच्च",
    moderate: "मध्यम",
    low: "कम"
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Get language from localStorage or default to 'en'
    const savedLanguage = localStorage.getItem('language');
    return savedLanguage || 'en';
  });

  useEffect(() => {
    // Save language to localStorage whenever it changes
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
