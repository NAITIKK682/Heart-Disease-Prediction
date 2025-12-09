import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { FaChartLine, FaChartBar, FaChartPie, FaSpider } from 'react-icons/fa';

const ChartAnalysis = ({ data, type = 'line' }) => {
  const processedData = useMemo(() => {
    if (!data) return [];

    if (type === 'history') {
      // Process historical prediction data
      return data.map((item, index) => ({
        id: item.id,
        date: new Date(item.timestamp).toLocaleDateString(),
        probability: (item.probability * 100).toFixed(1),
        prediction: item.prediction,
        age: item.patient_data.Age
      }));
    }

    if (type === 'feature_importance') {
      // Mock feature importance data (would come from SHAP)
      return [
        { feature: 'ST Slope', importance: 0.25 },
        { feature: 'Chest Pain', importance: 0.20 },
        { feature: 'Max HR', importance: 0.15 },
        { feature: 'Age', importance: 0.12 },
        { feature: 'Cholesterol', importance: 0.10 },
        { feature: 'Exercise Angina', importance: 0.08 },
        { feature: 'Oldpeak', importance: 0.06 },
        { feature: 'Resting BP', importance: 0.04 }
      ];
    }

    if (type === 'distribution') {
      // Age distribution data
      return [
        { age: '20-30', count: 15 },
        { age: '30-40', count: 25 },
        { age: '40-50', count: 35 },
        { age: '50-60', count: 45 },
        { age: '60-70', count: 30 },
        { age: '70+', count: 20 }
      ];
    }

    return data;
  }, [data, type]);

  const renderChart = () => {
    switch (type) {
      case 'line':
      case 'history':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={processedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="probability"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'bar':
      case 'distribution':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={processedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="age" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'pie':
        const pieData = [
          { name: 'Normal', value: 65, color: '#10b981' },
          { name: 'Heart Disease', value: 35, color: '#ef4444' }
        ];
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'radar':
      case 'feature_importance':
        // Process SHAP data for horizontal bar chart
        const shapData = data ? Object.entries(data).map(([feature, value]) => ({
          feature: feature.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          importance: Math.abs(value),
          impact: value >= 0 ? 'positive' : 'negative'
        })).sort((a, b) => b.importance - a.importance).slice(0, 5) : processedData;

        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={shapData}
              layout="horizontal"
              margin={{ top: 20, right: 30, left: 100, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="feature" type="category" width={90} />
              <Tooltip
                formatter={(value, name) => [value.toFixed(3), 'Importance']}
                labelFormatter={(label) => `Feature: ${label}`}
              />
              <Bar
                dataKey="importance"
                fill={(entry) => entry?.impact === 'positive' ? '#10b981' : '#ef4444'}
              >
                {shapData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.impact === 'positive' ? '#10b981' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        );

      default:
        return <div>No chart data available</div>;
    }
  };

  const getChartIcon = () => {
    switch (type) {
      case 'line':
      case 'history':
        return <FaChartLine className="text-blue-500" />;
      case 'bar':
      case 'distribution':
        return <FaChartBar className="text-green-500" />;
      case 'pie':
        return <FaChartPie className="text-purple-500" />;
      case 'radar':
      case 'feature_importance':
        return <FaSpider className="text-orange-500" />;
      default:
        return <FaChartLine className="text-gray-500" />;
    }
  };

  const getChartTitle = () => {
    switch (type) {
      case 'history':
        return 'Prediction History Over Time';
      case 'feature_importance':
        return 'Feature Importance Analysis';
      case 'distribution':
        return 'Age Distribution';
      case 'pie':
        return 'Prediction Distribution';
      default:
        return 'Chart Analysis';
    }
  };

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center mb-4">
        {getChartIcon()}
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white ml-2" role="heading" aria-level="3">
          {getChartTitle()}
        </h3>
      </div>

      <div className="h-80" role="img" aria-label={`${getChartTitle()} chart visualization`}>
        {renderChart()}
      </div>

      {type === 'feature_importance' && (
        <div className="mt-4 text-sm text-gray-700 dark:text-gray-300">
          <p>This chart shows which patient features have the most influence on the heart disease prediction.</p>
        </div>
      )}

      {type === 'history' && processedData.length === 0 && (
        <div className="text-center text-gray-600 dark:text-gray-400 py-8">
          No prediction history available yet. Make some predictions to see trends over time.
        </div>
      )}
    </motion.div>
  );
};

export default ChartAnalysis;
