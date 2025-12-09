import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Health check to verify backend and model status
export const checkBackendHealth = async () => {
  try {
    const response = await api.get('/health');
    return {
      reachable: true,
      modelLoaded: response.data.model_loaded,
      status: response.data.status
    };
  } catch (error) {
    return {
      reachable: false,
      modelLoaded: false,
      error: error.message
    };
  }
};

// Prediction API call
export const predictHeartDisease = async (data) => {
  const response = await api.post('/api/predict', data);
  return response.data;
};

// Download report
export const downloadReport = async (reportUrl) => {
  const response = await api.get(reportUrl, { responseType: 'blob' });
  return response.data;
};

export default api;
