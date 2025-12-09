import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white shadow-lg font-light">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left Side */}
          <div className="text-center md:text-left">
            <p className="text-sm">{t('copyright')}</p>
            <p className="text-sm mt-1">{t('contact')}: <a href="mailto:naitikk682@gmail.com" className="hover:text-teal-400 transition-colors">naitikk682@gmail.com</a></p>
          </div>

          {/* Right Side */}
          <div className="text-center md:text-right">
            <p className="text-sm mb-2">{t('designedBy')}</p>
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
  );
};

export default Footer;
