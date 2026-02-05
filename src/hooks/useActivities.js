import { useState, useEffect, useCallback } from 'react';
import { activityAPI } from '../services/api';
import toast from 'react-hot-toast';

const useActivities = (autoFetch = true, cropId = null) => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  // Fetch all activities
  const fetchActivities = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);

    // Add cropId to params if provided
    if (cropId) {
      params.crop_id = cropId;
    }

    try {
      const response = await activityAPI.getAll(params);
      
      if (response.success) {
        setActivities(response.data || []);
        if (response.pagination) {
          setPagination(response.pagination);
        }
      }
    } catch (err) {
      console.error('Error fetching activities:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [cropId]);

  // Fetch single activity
  const fetchActivity = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await activityAPI.getById(id);
      return response.success ? response.data : null;
    } catch (err) {
      console.error('Error fetching activity:', err);
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create activity
  const createActivity = useCallback(async (activityData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await activityAPI.create(activityData);
      
      if (response.success) {
        await fetchActivities(); // Refresh list
        return { success: true, data: response.data };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error creating activity:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchActivities]);

  // Update activity
  const updateActivity = useCallback(async (id, activityData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await activityAPI.update(id, activityData);
      
      if (response.success) {
        await fetchActivities(); // Refresh list
        return { success: true, data: response.data };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error updating activity:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchActivities]);

  // Complete activity
  const completeActivity = useCallback(async (id, completionData = {}) => {
    setLoading(true);
    setError(null);

    try {
      const response = await activityAPI.complete(id, completionData);
      
      if (response.success) {
        await fetchActivities(); // Refresh list
        toast.success('Activity marked as completed');
        return { success: true, data: response.data };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error completing activity:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchActivities]);

  // Delete activity
  const deleteActivity = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await activityAPI.delete(id);
      
      if (response.success) {
        await fetchActivities(); // Refresh list
        toast.success('Activity deleted successfully');
        return { success: true };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error deleting activity:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchActivities]);

  // Get upcoming activities
  const getUpcomingActivities = useCallback(async (days = 7) => {
    try {
      const response = await activityAPI.getUpcoming(days);
      return response.success ? response.data : [];
    } catch (err) {
      console.error('Error fetching upcoming activities:', err);
      return [];
    }
  }, []);

  // Get overdue activities
  const getOverdueActivities = useCallback(async () => {
    try {
      const response = await activityAPI.getOverdue();
      return response.success ? response.data : [];
    } catch (err) {
      console.error('Error fetching overdue activities:', err);
      return [];
    }
  }, []);

  // Get activity calendar
  const getActivityCalendar = useCallback(async (year, month) => {
    try {
      const response = await activityAPI.getCalendar(year, month);
      return response.success ? response.data : {};
    } catch (err) {
      console.error('Error fetching activity calendar:', err);
      return {};
    }
  }, []);

  // Get activity stats
  const getActivityStats = useCallback(async (params = {}) => {
    try {
      const response = await activityAPI.getStats(params);
      return response.success ? response.data : null;
    } catch (err) {
      console.error('Error fetching activity stats:', err);
      return null;
    }
  }, []);

  // Auto-fetch on mount if enabled
  useEffect(() => {
    if (autoFetch) {
      fetchActivities();
    }
  }, [autoFetch, fetchActivities]);

  return {
    activities,
    loading,
    error,
    pagination,
    fetchActivities,
    fetchActivity,
    createActivity,
    updateActivity,
    completeActivity,
    deleteActivity,
    getUpcomingActivities,
    getOverdueActivities,
    getActivityCalendar,
    getActivityStats,
  };
};

export default useActivities;