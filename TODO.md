# Heart Disease Prediction System Refactoring TODO

## Backend Updates
- [ ] Modify backend/app.py: Load model and scaler at startup with error handling (exit if failed)
- [ ] Update /predict endpoint in app.py: Strict JSON validation (all 13 features numeric), exact preprocessing order, probability clamping (0-100%), return {probability: float, confidence: int}
- [ ] Add /test-predict endpoint in app.py for development testing
- [ ] Update backend/utils/preprocessing.py: Adjust validation ranges (Age 18-100, Cholesterol 100-600), ensure feature order

## Frontend Updates
- [x] Update frontend/src/components/PatientForm.jsx: Strict validation (Age 18-100, Cholesterol 100-600), use t() for all text, responsive design, disable button on submit with loading state
- [x] Update frontend/src/components/ResultCard.jsx: Clamp probability to 0-100%, round to 1 decimal, show error message for invalid values, use t() for translations
- [x] Update frontend/src/components/HeroSection.jsx: Add Framer Motion heartbeat animation to title (scale 1 → 1.03 → 1 over 1.2s, infinite)
- [x] Update frontend/src/pages/Predict.jsx: Mobile-first responsive design, use t() for all text, implement loading/error states
- [x] Update frontend/src/pages/Home.jsx: Add footer on every page, ensure responsive, use t() for text
- [ ] Update frontend/src/context/LanguageContext.jsx: Add missing translation keys for new UI text and errors
- [ ] Update frontend/src/components/ChartAnalysis.jsx: Add fallback message if no valid data

## Followup Steps
- [ ] Test backend endpoints (/predict, /test-predict) for validation and prediction accuracy
- [ ] Test frontend responsiveness on mobile/tablet/desktop
- [ ] Verify translations in English and Hindi
- [ ] Run full prediction flow to ensure no NaN/Infinity issues
- [ ] Install any missing dependencies if needed (e.g., Framer Motion for animations)
