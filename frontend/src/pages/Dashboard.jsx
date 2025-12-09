import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import axios from 'axios';
import HistoryTable from '../components/HistoryTable';
import ChartAnalysis from '../components/ChartAnalysis';
import SkeletonLoader from '../components/SkeletonLoader';
import { ChartBarIcon, DocumentArrowDownIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

const Dashboard = () => {
  const [historyData, setHistoryData] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [historyResponse, statsResponse] = await Promise.all([
        axios.get('http://localhost:5000/api/history'),
        axios.get('http://localhost:5000/api/stats')
      ]);

      setHistoryData(historyResponse.data.history || []);
      setStats(statsResponse.data);
    } catch (err) {
      console.error('Dashboard data fetch error:', err);
      setError('Failed to load dashboard data. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDownloadReport = async (predictionId) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/download/${predictionId}`, {
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `heart_disease_report_${predictionId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download error:', err);
      setError('Failed to download report. Please try again.');
    }
  };

  const exportToCSV = () => {
    if (!historyData.length) return;

    const headers = ['ID', 'Date', 'Name', 'Age', 'Sex', 'Prediction', 'Probability', 'Risk Level'];
    const csvData = historyData.map(item => [
      item.id,
      new Date(item.timestamp).toLocaleDateString(),
      item.patient_data.Name || '',
      item.patient_data.Age,
      item.patient_data.Sex,
      item.prediction === 1 ? 'Heart Disease' : 'Normal',
      (item.probability * 100).toFixed(1) + '%',
      item.probability > 0.7 ? 'High' : item.probability > 0.3 ? 'Moderate' : 'Low'
    ]);

    const csvContent = [headers, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `heart_disease_predictions_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <motion.div
      className="card text-center group hover:border-teal-400/50 transition-all duration-500"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-center mb-4">
        <div className={`p-3 rounded-full bg-gradient-to-br ${color} border border-teal-400/30`}>
          <Icon className="w-6 h-6 text-teal-400" />
        </div>
      </div>
      <div className="stat-number">
        {value}
      </div>
      <div className="text-secondary">
        {title}
      </div>
    </motion.div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-navy py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-8">
            <SkeletonLoader />
            <SkeletonLoader />
            <SkeletonLoader />
          </div>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="dashboard"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-gray-50 dark:bg-navy-900 relative overflow-hidden"
      >


        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-16">
          <motion.div
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 dark:text-white mb-2">
                Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-300 font-medium text-sm md:text-base">
                View your prediction history, analytics, and download reports.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto">
              <motion.button
                onClick={fetchData}
                className="btn-secondary flex items-center justify-center w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowPathIcon className="mr-2 w-5 h-5" />
                Refresh
              </motion.button>

              {historyData.length > 0 && (
                <motion.button
                  onClick={exportToCSV}
                  className="btn-primary flex items-center justify-center w-full sm:w-auto"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <DocumentArrowDownIcon className="mr-2 w-5 h-5" />
                  Export CSV
                </motion.button>
              )}
            </div>
          </motion.div>

          {error && (
            <motion.div
              className="card border-red-400/20 bg-red-500/10 backdrop-blur-lg mb-8"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-red-200 font-light">
                {error}
              </div>
            </motion.div>
          )}

          {/* Welcome Message */}
          <motion.div
            className="card mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="text-center py-8">
              <h2 className="text-2xl font-light text-gray-900 dark:text-white mb-4">
                Welcome to Your Heart Disease Prediction Dashboard
              </h2>
              <p className="text-gray-600 dark:text-slate-300 max-w-2xl mx-auto font-light">
                Monitor your prediction history, view detailed analytics, and access comprehensive reports.
                All data is securely stored and processed using advanced machine learning algorithms.
              </p>
            </div>
          </motion.div>

          {stats && (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <StatCard
                title="Total Predictions"
                value={stats.total_predictions}
                icon={ChartBarIcon}
                color="from-blue-500/20 to-teal-400/20"
              />
              <StatCard
                title="Avg Risk Score"
                value={`${(stats.average_probability * 100).toFixed(1)}%`}
                icon={ChartBarIcon}
                color="from-green-500/20 to-teal-400/20"
              />
              <StatCard
                title="Positive Rate"
                value={`${(stats.positive_rate * 100).toFixed(1)}%`}
                icon={ChartBarIcon}
                color="from-red-500/20 to-teal-400/20"
              />
              <StatCard
                title="High-Risk Cases"
                value={stats.high_risk_cases}
                icon={ChartBarIcon}
                color="from-purple-500/20 to-teal-400/20"
              />
            </motion.div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <ChartAnalysis type="history" data={historyData} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <ChartAnalysis type="distribution" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <HistoryTable
              data={historyData}
              onDownloadReport={handleDownloadReport}
            />
          </motion.div>

          {/* Navigation Footer */}
          <motion.div
            className="mt-12 flex flex-col sm:flex-row justify-center gap-4 sm:gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Link
              to="/"
              className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-cyan-400 transition-colors duration-200 font-light text-center"
            >
              ← Back to Home
            </Link>
            <Link
              to="/predict"
              className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-cyan-400 transition-colors duration-200 font-light text-center"
            >
              Start New Prediction →
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Dashboard;
