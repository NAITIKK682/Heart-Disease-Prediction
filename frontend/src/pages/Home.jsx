import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CpuChipIcon, ChartBarIcon, DocumentIcon } from '@heroicons/react/24/outline';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

const Home = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    className="min-h-screen bg-gray-50 dark:bg-navy-900 relative overflow-hidden"
    >
      {/* Hero Section */}
      <HeroSection />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-16">

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 group hover:border-teal-400/50"
            whileHover={{ y: -5 }}
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-gradient-to-br from-navy-500/20 to-teal-400/20 border border-teal-400/30">
                <CpuChipIcon className="w-8 h-8 text-teal-400" />
              </div>
            </div>
            <h3 className="text-lg md:text-xl font-light text-gray-900 dark:text-white mb-4 text-center">
              {t('aiPoweredAnalysis')}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed text-center font-light">
              {t('aiPoweredAnalysisDescription')}
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 group hover:border-teal-400/50"
            whileHover={{ y: -5 }}
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-gradient-to-br from-navy-500/20 to-teal-400/20 border border-teal-400/30">
                <ChartBarIcon className="w-8 h-8 text-teal-400" />
              </div>
            </div>
            <h3 className="text-xl font-light text-gray-900 dark:text-white mb-4 text-center">
              {t('detailedAnalytics')}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed text-center font-light">
              {t('detailedAnalyticsDescription')}
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 group hover:border-teal-400/50"
            whileHover={{ y: -5 }}
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-gradient-to-br from-navy-500/20 to-teal-400/20 border border-teal-400/30">
                <DocumentIcon className="w-8 h-8 text-teal-400" />
              </div>
            </div>
            <h3 className="text-lg md:text-xl font-light text-gray-900 dark:text-white mb-4 text-center">
              {t('pdfReports')}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed text-center font-light">
              {t('pdfReportsDescription')}
            </p>
          </motion.div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
        >
          <motion.button
            variants={itemVariants}
            onClick={() => navigate('/dashboard')}
            className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white px-8 py-4 rounded-full text-lg font-light hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={t('viewDashboard')}
          >
            {t('viewDashboard')}
          </motion.button>
        </motion.div>

        {/* Medical Disclaimer */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bg-amber-50 border border-amber-200 rounded-xl p-8 max-w-4xl mx-auto dark:bg-amber-500/10 dark:border-amber-400/20"
          role="alert"
          aria-labelledby="disclaimer-header"
        >
          <div className="flex items-start">
            <div className="p-2 rounded-full bg-amber-100 mr-4 mt-1 dark:bg-amber-500/20">
              <svg className="w-5 h-5 text-amber-600 dark:text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 id="disclaimer-header" className="text-amber-800 dark:text-amber-400 font-light text-lg mb-2">
                {t('medicalDisclaimer')}
              </h3>
              <p className="text-amber-700 dark:text-amber-200 text-sm md:text-base leading-relaxed font-light">
                {t('medicalDisclaimerText')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white shadow-lg font-light">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Left Side */}
            <div className="text-center md:text-left">
              <p className="text-sm">© 2025 Naitik Kushwaha. All rights reserved.</p>
              <p className="text-sm mt-1">Contact: <a href="mailto:naitikk682@gmail.com" className="hover:text-teal-400 transition-colors">naitikk682@gmail.com</a></p>
            </div>

            {/* Right Side */}
            <div className="text-center md:text-right">
              <p className="text-sm mb-2">Designed & Developed by Naitik Kushwaha</p>
              <div className="flex justify-center md:justify-end space-x-4">
                <a href="https://github.com/NAITIKK682" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors text-sm">
                  GitHub
                </a>
                <a href="https://www.instagram.com/naitify_aitech/" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors text-sm">
                  Instagram
                </a>
                <a href="https://www.linkedin.com/in/naitik-kushwaha/" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors text-sm">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </motion.div>
  );
};

export default Home;
