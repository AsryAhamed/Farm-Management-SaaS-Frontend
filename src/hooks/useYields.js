import { useState, useEffect, useCallback } from 'react';
import { yieldAPI } from '../services/api';
import toast from 'react-hot-toast';

const useYields = (autoFetch = true, cropId = null) => {
  const [yields, setYields] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  // Fetch all yields
  const fetchYields = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);

    // Add cropId to params if provided
    if (cropId) {
      params.crop_id = cropId;
    }

    try {
      const response = await yieldAPI.getAll(params);
      
      if (response.success) {
        setYields(response.data || []);
        if (response.pagination) {
          setPagination(response.pagination);
        }
      }
    } catch (err) {
      console.error('Error fetching yields:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [cropId]);

  // Fetch single yield
  const fetchYield = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await yieldAPI.getById(id);
      return response.success ? response.data : null;
    } catch (err) {
      console.error('Error fetching yield:', err);
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create yield
  const createYield = useCallback(async (yieldData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await yieldAPI.create(yieldData);
      
      if (response.success) {
        await fetchYields(); // Refresh list
        return { success: true, data: response.data };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error creating yield:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchYields]);

  // Update yield
  const updateYield = useCallback(async (id, yieldData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await yieldAPI.update(id, yieldData);
      
      if (response.success) {
        await fetchYields(); // Refresh list
        return { success: true, data: response.data };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error updating yield:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchYields]);

  // Delete yield
  const deleteYield = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await yieldAPI.delete(id);
      
      if (response.success) {
        await fetchYields(); // Refresh list
        toast.success('Yield record deleted successfully');
        return { success: true };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error deleting yield:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchYields]);

  // Get crop yield summary
  const getCropYieldSummary = useCallback(async (cropId) => {
    try {
      const response = await yieldAPI.getCropSummary(cropId);
      return response.success ? response.data : null;
    } catch (err) {
      console.error('Error fetching crop yield summary:', err);
      return null;
    }
  }, []);

  // Get yield comparison
  const getYieldComparison = useCallback(async (params = {}) => {
    try {
      const response = await yieldAPI.getComparison(params);
      return response.success ? response.data : [];
    } catch (err) {
      console.error('Error fetching yield comparison:', err);
      return [];
    }
  }, []);

  // Get yield trends
  const getYieldTrends = useCallback(async (params = {}) => {
    try {
      const response = await yieldAPI.getTrends(params);
      return response.success ? response.data : [];
    } catch (err) {
      console.error('Error fetching yield trends:', err);
      return [];
    }
  }, []);

  // Auto-fetch on mount if enabled
  useEffect(() => {
    if (autoFetch) {
      fetchYields();
    }
  }, [autoFetch, fetchYields]);

  return {
    yields,
    loading,
    error,
    pagination,
    fetchYields,
    fetchYield,
    createYield,
    updateYield,
    deleteYield,
    getCropYieldSummary,
    getYieldComparison,
    getYieldTrends,
  };
};

export default useYields;