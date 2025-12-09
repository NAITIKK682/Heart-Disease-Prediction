import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaExclamationTriangle, FaCheckCircle, FaInfoCircle } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const ResultCard = ({ result, onDownloadReport }) => {
  const { t } = useLanguage();

  if (!result) return null;

  // Clamp probability to 0-100% and round to 1 decimal
  const clampedProbability = Math.max(0, Math.min(100, result.probability || 0));
  const roundedProbability = Math.round(clampedProbability * 10) / 10;

  // Ensure confidence is valid integer 0-100
  const validConfidence = Math.max(0, Math.min(100, Math.round(result.confidence || 0)));

  const { prediction, prediction_text, risk_level, report_url } = result;

  // Show error if probability is invalid
  const hasInvalidData = isNaN(clampedProbability) || isNaN(validConfidence);

  const getRiskColor = (level) => {
    switch (level) {
      case 'High': return 'text-blue-600 bg-blue-50 border-blue-200 dark:text-blue-400 dark:bg-blue-900/20 dark:border-blue-800';
      case 'Medium': return 'text-teal-600 bg-teal-50 border-teal-200 dark:text-teal-400 dark:bg-teal-900/20 dark:border-teal-800';
      case 'Low': return 'text-slate-600 bg-slate-50 border-slate-200 dark:text-slate-400 dark:bg-slate-900/20 dark:border-slate-800';
      default: return 'text-gray-600 bg-gray-50 border-gray-200 dark:text-gray-400 dark:bg-gray-900/20 dark:border-gray-800';
    }
  };

  const getRiskIcon = (level) => {
    switch (level) {
      case 'High': return <FaExclamationTriangle className="text-blue-500" aria-label="High risk indicator" />;
      case 'Medium': return <FaInfoCircle className="text-teal-500" aria-label="Medium risk indicator" />;
      case 'Low': return <FaCheckCircle className="text-slate-500" aria-label="Low risk indicator" />;
      default: return <FaInfoCircle className="text-gray-500" aria-label="Risk indicator" />;
    }
  };

  return (
    <motion.div
      className="card max-w-2xl mx-auto mt-8"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center mb-6">
        <motion.div
          className={`inline-flex items-center px-4 py-2 rounded-full border ${getRiskColor(risk_level)}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          {getRiskIcon(risk_level)}
          <span className="ml-2 font-semibold">{risk_level} Risk</span>
        </motion.div>
      </div>

      <motion.div
        className="text-center mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          {prediction_text}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 font-medium">
          Probability: {roundedProbability}%
        </p>
        <p className="text-gray-600 dark:text-gray-300 font-medium">
          Confidence: {validConfidence}%
        </p>
      </motion.div>

      {!hasInvalidData && (
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{t('riskAssessment')}</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-700 dark:text-gray-300">{t('heartDiseaseProbability')}:</span>
                <span className="font-medium text-gray-900 dark:text-white">{roundedProbability}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700 dark:text-gray-300">{t('confidenceLevel')}:</span>
                <span className="font-medium text-gray-900 dark:text-white">{validConfidence}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700 dark:text-gray-300">{t('riskCategory')}:</span>
                <span className={`font-medium ${risk_level === 'High' ? 'text-blue-600 dark:text-blue-400' : risk_level === 'Medium' ? 'text-teal-600 dark:text-teal-400' : 'text-slate-600 dark:text-slate-400'}`}>
                  {risk_level}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {hasInvalidData && (
        <motion.div
          className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-start">
            <FaExclamationTriangle className="text-red-600 mt-1 mr-3 flex-shrink-0 dark:text-red-400" aria-label="Error" />
            <div>
              <h4 className="font-semibold text-red-900 dark:text-red-200 mb-2">{t('error')}</h4>
              <p className="text-red-800 dark:text-red-300 text-sm">
                {t('invalidDataError')}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <button
          onClick={onDownloadReport}
          className="btn-primary inline-flex items-center"
          disabled={!report_url}
        >
          <FaDownload className="mr-2" />
          {t('downloadDetailedReport')}
        </button>
      </motion.div>

      {prediction === 1 && !hasInvalidData && (
        <motion.div
          className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-start">
            <FaExclamationTriangle className="text-blue-600 mt-1 mr-3 flex-shrink-0 dark:text-blue-400" aria-label="Important notice" />
            <div>
              <h4 className="font-semibold text-blue-900 dark:text-blue-200 mb-2">{t('importantNotice')}</h4>
              <p className="text-blue-800 dark:text-blue-300 text-sm">
                {t('medicalDisclaimer')}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ResultCard;
