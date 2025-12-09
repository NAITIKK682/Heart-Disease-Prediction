import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PatientForm from '../components/PatientForm';
import ResultCard from '../components/ResultCard';
import SkeletonLoader from '../components/SkeletonLoader';
import ChartAnalysis from '../components/ChartAnalysis';
import { ExclamationTriangleIcon, HomeIcon, ChartBarIcon, DocumentArrowDownIcon, DocumentIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../context/LanguageContext';
import { checkBackendHealth, predictHeartDisease, downloadReport } from '../services/api';

const Predict = () => {
  const navigate = useNavigate();
  const resultRef = useRef(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [patientName, setPatientName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [modelStatus, setModelStatus] = useState('checking'); // 'checking', 'ready', 'error'
  const { t } = useLanguage();

  // Check backend health and model status on component mount
  useEffect(() => {
    const checkModelStatus = async () => {
      try {
        const health = await checkBackendHealth();
        if (health.reachable && health.modelLoaded) {
          setModelStatus('ready');
        } else if (health.reachable && !health.modelLoaded) {
          setModelStatus('error');
          setError('Model not loaded. Please contact support.');
        } else {
          setModelStatus('error');
          setError('Backend server is not reachable. Please check your connection.');
        }
      } catch (err) {
        setModelStatus('error');
        setError('Unable to connect to the prediction service.');
      }
    };

    checkModelStatus();
  }, []);

  // Focus management
  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.focus();
    }
  }, [result]);

  const handlePrediction = async (patientData) => {
    if (modelStatus !== 'ready') {
      setError('Model is not ready. Please wait for initialization or try again later.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await predictHeartDisease({
        ...patientData,
        name: patientName,
        dateOfBirth: dateOfBirth,
      });
      setResult(response);
    } catch (err) {
      console.error('Prediction error:', err);
      setError(
        err.response?.data?.error ||
        'Failed to get prediction. Please check your connection and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRetryModelCheck = async () => {
    setModelStatus('checking');
    setError(null);
    try {
      const health = await checkBackendHealth();
      if (health.reachable && health.modelLoaded) {
        setModelStatus('ready');
      } else if (health.reachable && !health.modelLoaded) {
        setModelStatus('error');
        setError('Model not loaded. Please contact support.');
      } else {
        setModelStatus('error');
        setError('Backend server is not reachable. Please check your connection.');
      }
    } catch (err) {
      setModelStatus('error');
      setError('Unable to connect to the prediction service.');
    }
  };

  const handleDownloadReport = async () => {
    if (!result?.report_url) return;

    try {
      const response = await downloadReport(result.report_url);

      const url = window.URL.createObjectURL(new Blob([response]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `heart_disease_report_${Date.now()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download error:', err);
      setError('Failed to download report. Please try again.');
    }
  };

  const handleDownloadSample = () => {
    const link = document.createElement('a');
    link.href = '/SampleView.pdf';
    link.setAttribute('download', 'SampleView.pdf');
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 },
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.5,
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="predict"
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className="min-h-screen bg-gray-50 dark:bg-navy-900 relative overflow-hidden"
      >


        <div className="relative z-10 max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-8 px-4"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-900 dark:text-white mb-4">
              {t('heartDiseaseRiskAssessment')}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-medium text-sm sm:text-base">
              {t('predictDescription')}
            </p>
          </motion.div>

          {/* Sample Report Button */}
          <motion.div
            className="text-center mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <button
              onClick={handleDownloadSample}
              className="btn-secondary inline-flex items-center justify-center mb-2 w-full md:w-auto"
              aria-label="Download sample report as SampleView.pdf"
            >
              <DocumentIcon className="mr-2 w-5 h-5" />
              {t('view Sample Report to Fill The Form')}
            </button>
            <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 font-light">
              {t('sampleReportDescription')}
            </p>
          </motion.div>

          {/* Patient Info Section */}
          <motion.div
            className="card mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-2xl font-light text-gray-900 dark:text-white mb-6 text-center">{t('patientInformation')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('name')}
                </label>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="input-field"
                  placeholder={t('enterPatientName')}
                  aria-label="Patient name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('dateOfBirth')}
                </label>
                <input
                  type="date"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  className="input-field"
                  aria-label={t('dateOfBirthLabel')}
                />
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              {loading ? (
                <SkeletonLoader type="form" />
              ) : (
                <PatientForm onSubmit={handlePrediction} loading={loading} />
              )}
            </div>

            <div>
              {/* Model Status Indicator */}
              {modelStatus === 'checking' && (
                <motion.div
                  className="card border-blue-400/20 bg-blue-500/10 backdrop-blur-lg"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-400 mr-3"></div>
                    <div>
                      <h3 className="font-light text-blue-300 mb-1">
                        {t('initializingModel')}
                      </h3>
                      <p className="text-blue-200 text-sm font-light">
                        {t('loadingModelAndCheckingConnection')}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {modelStatus === 'ready' && !error && (
                <motion.div
                  className="card border-green-400/20 bg-green-500/10 backdrop-blur-lg"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center">
                    <div className="text-green-400 mr-3">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-light text-green-300 mb-1">
                        {t('modelReady')}
                      </h3>
                      <p className="text-green-200 text-sm font-light">
                        {t('predictionServiceReady')}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {error && (
                <motion.div
                  className="card border-red-400/20 bg-red-500/10 backdrop-blur-lg"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start">
                    <ExclamationTriangleIcon className="text-red-400 mt-1 mr-3 flex-shrink-0 w-5 h-5" />
                    <div className="flex-1">
                      <h3 className="font-light text-red-300 mb-2">
                        {t('error')}
                      </h3>
                      <p className="text-red-200 text-sm font-light mb-3">
                        {error}
                      </p>
                      <button
                        onClick={handleRetryModelCheck}
                        className="btn-secondary text-sm inline-flex items-center"
                        aria-label={t('retryModelCheck')}
                      >
                        <ArrowPathIcon className="mr-2 w-4 h-4" />
                        {t('retry')}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {loading ? (
                <SkeletonLoader type="result" />
              ) : result ? (
                <div ref={resultRef} tabIndex="-1" aria-live="polite">
                  <ResultCard
                    result={result}
                    onDownloadReport={handleDownloadReport}
                  />
                </div>
              ) : modelStatus === 'ready' ? (
                <motion.div
                  className="card text-center py-12"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <div className="text-gray-500 dark:text-slate-400">
                    <div className="text-6xl mb-4">📊</div>
                    <h3 className="text-lg font-light mb-2 text-gray-900 dark:text-white">{t('readyForAnalysis')}</h3>
                    <p className="font-light text-gray-600 dark:text-slate-300">{t('readyForAnalysisDescription')}</p>
                  </div>
                </motion.div>
              ) : null}
            </div>
          </div>

          {result && (
            <motion.div
              className="mt-12"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-3xl font-light text-gray-900 dark:text-white mb-6 text-center">
                {t('analysisAndInsights')}
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ChartAnalysis type="feature_importance" data={result?.shap_explanation} />
                <ChartAnalysis type="pie" />
              </div>
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <motion.div
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <button
              onClick={() => navigate('/')}
              className="btn-secondary inline-flex items-center justify-center"
              aria-label="Go back to home page"
            >
              <HomeIcon className="mr-2 w-5 h-5" />
              {t('backToHome')}
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="btn-secondary inline-flex items-center justify-center"
              aria-label="View dashboard with prediction history"
            >
              <ChartBarIcon className="mr-2 w-5 h-5" />
              {t('viewDashboard')}
            </button>
          </motion.div>

          <motion.div
            className="mt-8 card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 dark:bg-amber-500/10 dark:border-amber-400/20">
              <div className="flex items-start">
                <ExclamationTriangleIcon className="text-amber-600 mt-1 mr-3 flex-shrink-0 w-5 h-5 dark:text-amber-400" />
                <div>
                  <h3 className="font-light text-amber-800 mb-2 dark:text-amber-300">
                    {t('medicalDisclaimer')}
                  </h3>
                  <p className="text-amber-700 text-sm md:text-base font-light dark:text-amber-200">
                    {t('disclaimerText')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Predict;
