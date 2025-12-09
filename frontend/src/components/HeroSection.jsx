import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const HeroSection = () => {
  const navigate = useNavigate();
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/hero-bg.jpg')" }}>
      {/* Semi-transparent dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

    

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Heading */}
        <motion.h1
          className="text-white font-bold font-sans text-4xl md:text-6xl mb-6 leading-tight"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
        >
          {t('appTitle')}
        </motion.h1>

        {/* Subheading */}
        <p className="text-white text-lg max-w-3xl mx-auto leading-relaxed mb-8">
          {t('homeDescription')}
        </p>

        {/* Button */}
        <button
          onClick={() => navigate('/predict')}
          className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-md font-medium transition-colors duration-200 w-full md:w-auto"
          aria-label={t('startPrediction')}
        >
          {t('startPrediction')}
        </button>
      </div>

      {/* Background Image Alt Text (for accessibility, though it's decorative) */}
      <img src="/hero-bg.jpg" alt="AI-generated heart image representing heart disease prediction" className="sr-only" />
    </section>
  );
};

export default HeroSection;
