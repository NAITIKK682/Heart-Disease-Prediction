import { useState, useEffect } from 'react';
import axios from 'axios';

const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async (fetchUrl = url, fetchOptions = options) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios(fetchUrl, fetchOptions);
      setData(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.error || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (url && options.method !== 'POST') {
      fetchData();
    }
  }, [url]);

  return { data, loading, error, fetchData };
};

export default useFetch;
