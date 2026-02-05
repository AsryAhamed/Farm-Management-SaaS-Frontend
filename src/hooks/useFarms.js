import { useState, useEffect, useCallback } from 'react';
import { farmAPI } from '../services/api';
import toast from 'react-hot-toast';

const useFarms = (autoFetch = true) => {
  const [farms, setFarms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  // Fetch all farms
  const fetchFarms = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);

    try {
      const response = await farmAPI.getAll(params);
      
      if (response.success) {
        setFarms(response.data || []);
        if (response.pagination) {
          setPagination(response.pagination);
        }
      }
    } catch (err) {
      console.error('Error fetching farms:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch single farm
  const fetchFarm = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await farmAPI.getById(id);
      return response.success ? response.data : null;
    } catch (err) {
      console.error('Error fetching farm:', err);
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create farm
  const createFarm = useCallback(async (farmData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await farmAPI.create(farmData);
      
      if (response.success) {
        await fetchFarms(); // Refresh list
        return { success: true, data: response.data };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error creating farm:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchFarms]);

  // Update farm
  const updateFarm = useCallback(async (id, farmData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await farmAPI.update(id, farmData);
      
      if (response.success) {
        await fetchFarms(); // Refresh list
        return { success: true, data: response.data };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error updating farm:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchFarms]);

  // Delete farm
  const deleteFarm = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await farmAPI.delete(id);
      
      if (response.success) {
        await fetchFarms(); // Refresh list
        toast.success('Farm deleted successfully');
        return { success: true };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error deleting farm:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchFarms]);

  // Get farm statistics
  const getFarmStats = useCallback(async (id) => {
    try {
      const response = await farmAPI.getStats(id);
      return response.success ? response.data : null;
    } catch (err) {
      console.error('Error fetching farm stats:', err);
      return null;
    }
  }, []);

  // Auto-fetch on mount if enabled
  useEffect(() => {
    if (autoFetch) {
      fetchFarms();
    }
  }, [autoFetch, fetchFarms]);

  return {
    farms,
    loading,
    error,
    pagination,
    fetchFarms,
    fetchFarm,
    createFarm,
    updateFarm,
    deleteFarm,
    getFarmStats,
  };
};

export default useFarms;