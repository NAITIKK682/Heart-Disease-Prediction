import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaSort, FaSortUp, FaSortDown, FaDownload } from 'react-icons/fa';

const HistoryTable = ({ data, onDownloadReport }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({
    key: 'timestamp',
    direction: 'desc'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const sortedData = useMemo(() => {
    if (!data) return [];

    let sortableData = [...data];

    // Filter by search term
    if (searchTerm) {
      sortableData = sortableData.filter(item =>
        Object.values(item.patient_data).some(value =>
          String(value).toLowerCase().includes(searchTerm.toLowerCase())
        ) ||
        item.prediction_text.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort data
    sortableData.sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      if (sortConfig.key === 'timestamp') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else if (sortConfig.key === 'probability') {
        aValue = aValue;
        bValue = bValue;
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    return sortableData;
  }, [data, searchTerm, sortConfig]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedData, currentPage]);

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig.key === key && prevConfig.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <FaSort className="text-gray-400" />;
    return sortConfig.direction === 'asc' ?
      <FaSortUp className="text-blue-500" /> :
      <FaSortDown className="text-blue-500" />;
  };

  const getRiskBadge = (probability) => {
    const risk = probability > 0.7 ? 'High' : probability > 0.3 ? 'Moderate' : 'Low';
    const colors = {
      High: 'bg-red-100 text-red-800 border-red-200',
      Moderate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      Low: 'bg-green-100 text-green-800 border-green-200'
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${colors[risk]}`}>
        {risk}
      </span>
    );
  };

  if (!data || data.length === 0) {
    return (
      <motion.div
        className="card text-center py-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-gray-500 dark:text-gray-400">
          <FaSearch className="mx-auto text-4xl mb-4 opacity-50" />
          <p>No prediction history available yet.</p>
          <p className="text-sm">Make some predictions to see your history here.</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 sm:mb-0">
          Prediction History
        </h3>

        <div className="relative w-full sm:w-64">
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search predictions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th
                className="px-4 py-3 text-left font-medium text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                onClick={() => handleSort('timestamp')}
              >
                <div className="flex items-center">
                  Date {getSortIcon('timestamp')}
                </div>
              </th>
              <th className="px-4 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Patient Info
              </th>
              <th
                className="px-4 py-3 text-left font-medium text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                onClick={() => handleSort('probability')}
              >
                <div className="flex items-center">
                  Probability {getSortIcon('probability')}
                </div>
              </th>
              <th className="px-4 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Risk Level
              </th>
              <th className="px-4 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Result
              </th>
              <th className="px-4 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
            {paginatedData.map((item, index) => (
              <motion.tr
                key={item.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <td className="px-4 py-3 text-gray-900 dark:text-white">
                  {new Date(item.timestamp).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                  <div className="text-sm">
                    <div>Patient Name: {item.patient_data.Name}</div>
                    <div>Age: {item.patient_data.Age}</div>
                    <div>Sex: {item.patient_data.Sex}</div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-900 dark:text-white font-medium">
                  {(item.probability * 100).toFixed(1)}%
                </td>
                <td className="px-4 py-3">
                  {getRiskBadge(item.probability)}
                </td>
                <td className="px-4 py-3">
                  <span className={`font-medium ${item.prediction === 1 ? 'text-red-600' : 'text-green-600'}`}>
                    {item.prediction === 1 ? 'Heart Disease' : 'Normal'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => onDownloadReport(item.id)}
                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                    title="Download Report"
                  >
                    <FaDownload />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-6">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, sortedData.length)} of {sortedData.length} entries
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 text-sm border rounded ${
                  currentPage === page
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default HistoryTable;
