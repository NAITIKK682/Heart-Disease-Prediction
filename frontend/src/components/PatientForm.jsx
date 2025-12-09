import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaHeartbeat, FaUser, FaWeight, FaRulerVertical } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const PatientForm = ({ onSubmit, loading }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    Name: '',
    Age: '',
    Sex: '',
    ChestPainType: '',
    RestingBP: '',
    Cholesterol: '',
    FastingBS: '',
    RestingECG: '',
    MaxHR: '',
    ExerciseAngina: '',
    Oldpeak: '',
    ST_Slope: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Age validation (18-100)
    if (!formData.Age || formData.Age < 18 || formData.Age > 100) {
      newErrors.Age = t('ageValidation');
    }

    // Required fields
    const requiredFields = ['Sex', 'ChestPainType', 'RestingBP', 'Cholesterol', 'FastingBS', 'RestingECG', 'MaxHR', 'ExerciseAngina', 'Oldpeak', 'ST_Slope'];
    requiredFields.forEach(field => {
      if (!formData[field]) {
        newErrors[field] = t('fieldRequired', { field: t(field.toLowerCase()) });
      }
    });

    // Numeric validations
    if (formData.RestingBP && (formData.RestingBP < 50 || formData.RestingBP > 250)) {
      newErrors.RestingBP = t('restingBpValidation');
    }

    if (formData.Cholesterol && (formData.Cholesterol < 100 || formData.Cholesterol > 600)) {
      newErrors.Cholesterol = t('cholesterolValidation');
    }

    if (formData.MaxHR && (formData.MaxHR < 50 || formData.MaxHR > 250)) {
      newErrors.MaxHR = t('maxHrValidation');
    }

    if (formData.Oldpeak && formData.Oldpeak < 0) {
      newErrors.Oldpeak = t('oldpeakValidation');
    }

    // Categorical validations
    if (formData.Sex && !['M', 'F'].includes(formData.Sex)) {
      newErrors.Sex = t('sexValidation');
    }

    if (formData.ChestPainType && !['TA', 'ATA', 'NAP', 'ASY'].includes(formData.ChestPainType)) {
      newErrors.ChestPainType = t('chestPainTypeValidation');
    }

    if (formData.RestingECG && !['Normal', 'ST', 'LVH'].includes(formData.RestingECG)) {
      newErrors.RestingECG = t('restingEcgValidation');
    }

    if (formData.ExerciseAngina && !['N', 'Y'].includes(formData.ExerciseAngina)) {
      newErrors.ExerciseAngina = t('exerciseAnginaValidation');
    }

    if (formData.ST_Slope && !['Up', 'Flat', 'Down'].includes(formData.ST_Slope)) {
      newErrors.ST_Slope = t('stSlopeValidation');
    }

    if (formData.FastingBS && ![0, 1, '0', '1'].includes(formData.FastingBS)) {
      newErrors.FastingBS = t('fastingBsValidation');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Convert numeric fields
      const processedData = {
        ...formData,
        Age: parseInt(formData.Age),
        RestingBP: parseInt(formData.RestingBP),
        Cholesterol: parseInt(formData.Cholesterol),
        FastingBS: parseInt(formData.FastingBS),
        MaxHR: parseInt(formData.MaxHR),
        Oldpeak: parseFloat(formData.Oldpeak)
      };
      onSubmit(processedData);
    }
  };

  const formFields = [
    { name: 'Age', label: t('age'), type: 'number', icon: FaUser, placeholder: t('enterAge') },
    { name: 'Sex', label: t('sex'), type: 'select', icon: FaUser, options: [
      { value: 'M', label: t('male') },
      { value: 'F', label: t('female') }
    ]},
    { name: 'ChestPainType', label: t('chestPainType'), type: 'select', icon: FaHeartbeat, options: [
      { value: 'TA', label: t('typicalAngina') },
      { value: 'ATA', label: t('atypicalAngina') },
      { value: 'NAP', label: t('nonAnginalPain') },
      { value: 'ASY', label: t('asymptomatic') }
    ]},
    { name: 'RestingBP', label: t('restingBloodPressure'), type: 'number', icon: FaHeartbeat, placeholder: t('mmHg') },
    { name: 'Cholesterol', label: t('cholesterol'), type: 'number', icon: FaHeartbeat, placeholder: t('mgDl') },
    { name: 'FastingBS', label: t('fastingBloodSugar'), type: 'select', icon: FaHeartbeat, options: [
      { value: 0, label: t('lessThan120') },
      { value: 1, label: t('greaterThan120') }
    ]},
    { name: 'RestingECG', label: t('restingEcg'), type: 'select', icon: FaHeartbeat, options: [
      { value: 'Normal', label: t('normal') },
      { value: 'ST', label: t('stAbnormality') },
      { value: 'LVH', label: t('lvHypertrophy') }
    ]},
    { name: 'MaxHR', label: t('maximumHeartRate'), type: 'number', icon: FaHeartbeat, placeholder: t('bpm') },
    { name: 'ExerciseAngina', label: t('exerciseInducedAngina'), type: 'select', icon: FaHeartbeat, options: [
      { value: 'N', label: t('no') },
      { value: 'Y', label: t('yes') }
    ]},
    { name: 'Oldpeak', label: t('stDepression'), type: 'number', step: '0.1', icon: FaHeartbeat, placeholder: t('mm') },
    { name: 'ST_Slope', label: t('stSlope'), type: 'select', icon: FaHeartbeat, options: [
      { value: 'Up', label: t('upslope') },
      { value: 'Flat', label: t('flat') },
      { value: 'Down', label: t('downslope') }
    ]}
  ];

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="card max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
        <FaHeartbeat className="mr-2 text-red-500" />
        {t('patientInformationForm')}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {formFields.map((field, index) => (
          <motion.div
            key={field.name}
            className="space-y-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {field.label}
            </label>

            <div className="relative">
              {field.icon && (
                <field.icon className="absolute left-3 top-3 text-gray-400" />
              )}

              {field.type === 'select' ? (
                <select
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className={`input-field ${field.icon ? 'pl-10' : ''} ${errors[field.name] ? 'border-red-500' : ''}`}
                >
                  <option value="">{t('select')} {field.label}</option>
                  {field.options.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  step={field.step}
                  placeholder={field.placeholder}
                  className={`input-field ${field.icon ? 'pl-10' : ''} ${errors[field.name] ? 'border-red-500' : ''}`}
                />
              )}
            </div>

            {errors[field.name] && (
              <p className="text-red-500 text-sm">{errors[field.name]}</p>
            )}
          </motion.div>
        ))}
      </div>

      <motion.button
        type="submit"
        disabled={loading}
        className={`w-full md:w-auto mt-6 btn-primary ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        whileHover={{ scale: loading ? 1 : 1.02 }}
        whileTap={{ scale: loading ? 1 : 0.98 }}
      >
        {loading ? t('analyzing') : t('predictHeartDiseaseRisk')}
      </motion.button>
    </motion.form>
  );
};

export default PatientForm;
