import { useState, useEffect, useCallback } from 'react';
import { cropAPI } from '../services/api';
import toast from 'react-hot-toast';

const useCrops = (autoFetch = true, farmId = null) => {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  // Fetch all crops
  const fetchCrops = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);

    // Add farmId to params if provided
    if (farmId) {
      params.farm_id = farmId;
    }

    try {
      const response = await cropAPI.getAll(params);
      
      if (response.success) {
        setCrops(response.data || []);
        if (response.pagination) {
          setPagination(response.pagination);
        }
      }
    } catch (err) {
      console.error('Error fetching crops:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [farmId]);

  // Fetch single crop
  const fetchCrop = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await cropAPI.getById(id);
      return response.success ? response.data : null;
    } catch (err) {
      console.error('Error fetching crop:', err);
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create crop
  const createCrop = useCallback(async (cropData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await cropAPI.create(cropData);
      
      if (response.success) {
        await fetchCrops(); // Refresh list
        return { success: true, data: response.data };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error creating crop:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchCrops]);

  // Update crop
  const updateCrop = useCallback(async (id, cropData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await cropAPI.update(id, cropData);
      
      if (response.success) {
        await fetchCrops(); // Refresh list
        return { success: true, data: response.data };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error updating crop:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchCrops]);

  // Delete crop
  const deleteCrop = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await cropAPI.delete(id);
      
      if (response.success) {
        await fetchCrops(); // Refresh list
        toast.success('Crop deleted successfully');
        return { success: true };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error deleting crop:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchCrops]);

  // Get crop statistics
  const getCropStats = useCallback(async (id) => {
    try {
      const response = await cropAPI.getStats(id);
      return response.success ? response.data : null;
    } catch (err) {
      console.error('Error fetching crop stats:', err);
      return null;
    }
  }, []);

  // Get crop timeline
  const getCropTimeline = useCallback(async (id) => {
    try {
      const response = await cropAPI.getTimeline(id);
      return response.success ? response.data : [];
    } catch (err) {
      console.error('Error fetching crop timeline:', err);
      return [];
    }
  }, []);

  // Auto-fetch on mount if enabled
  useEffect(() => {
    if (autoFetch) {
      fetchCrops();
    }
  }, [autoFetch, fetchCrops]);

  return {
    crops,
    loading,
    error,
    pagination,
    fetchCrops,
    fetchCrop,
    createCrop,
    updateCrop,
    deleteCrop,
    getCropStats,
    getCropTimeline,
  };
};

export default useCrops;