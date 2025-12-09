import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import Predict from './pages/Predict';
import Dashboard from './pages/Dashboard';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';

function AppContent() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-navy-900">
      <div className="container mx-auto px-4 md:px-8 py-8">
        <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <motion.h1
            className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Heart Disease Prediction System
          </motion.h1>
          <nav className="flex items-center space-x-4 md:space-x-6">
            <Link
              to="/predict"
              className={`px-4 py-2 rounded-lg transition-colors duration-200 w-full md:w-auto text-center ${
                location.pathname === '/predict'
                  ? 'bg-teal-500 text-white'
                  : 'bg-gray-200 dark:bg-navy-700 hover:bg-gray-300 dark:hover:bg-navy-600 text-gray-800 dark:text-white'
              }`}
            >
              Predict
            </Link>
            <Link
              to="/dashboard"
              className={`px-4 py-2 rounded-lg transition-colors duration-200 w-full md:w-auto text-center ${
                location.pathname === '/dashboard'
                  ? 'bg-teal-500 text-white'
                  : 'bg-gray-200 dark:bg-navy-700 hover:bg-gray-300 dark:hover:bg-navy-600 text-gray-800 dark:text-white'
              }`}
            >
              Dashboard
            </Link>
          </nav>
        </header>

        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/predict" element={<Predict />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <LanguageProvider>
        <ThemeProvider>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </ThemeProvider>
      </LanguageProvider>
    </Router>
  );
}

export default App;
