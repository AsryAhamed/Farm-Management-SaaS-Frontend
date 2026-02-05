import { useState, useEffect, useCallback } from 'react';
import { expenseAPI } from '../services/api';
import toast from 'react-hot-toast';

const useExpenses = (autoFetch = true, cropId = null) => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  // Fetch all expenses
  const fetchExpenses = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);

    // Add cropId to params if provided
    if (cropId) {
      params.crop_id = cropId;
    }

    try {
      const response = await expenseAPI.getAll(params);
      
      if (response.success) {
        setExpenses(response.data || []);
        if (response.pagination) {
          setPagination(response.pagination);
        }
      }
    } catch (err) {
      console.error('Error fetching expenses:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [cropId]);

  // Fetch single expense
  const fetchExpense = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await expenseAPI.getById(id);
      return response.success ? response.data : null;
    } catch (err) {
      console.error('Error fetching expense:', err);
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create expense
  const createExpense = useCallback(async (expenseData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await expenseAPI.create(expenseData);
      
      if (response.success) {
        await fetchExpenses(); // Refresh list
        return { success: true, data: response.data };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error creating expense:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchExpenses]);

  // Update expense
  const updateExpense = useCallback(async (id, expenseData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await expenseAPI.update(id, expenseData);
      
      if (response.success) {
        await fetchExpenses(); // Refresh list
        return { success: true, data: response.data };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error updating expense:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchExpenses]);

  // Delete expense
  const deleteExpense = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await expenseAPI.delete(id);
      
      if (response.success) {
        await fetchExpenses(); // Refresh list
        toast.success('Expense deleted successfully');
        return { success: true };
      }
      
      return { success: false };
    } catch (err) {
      console.error('Error deleting expense:', err);
      setError(err);
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [fetchExpenses]);

  // Get expense summary
  const getExpenseSummary = useCallback(async (params = {}) => {
    try {
      const response = await expenseAPI.getSummary(params);
      return response.success ? response.data : { byType: [], total: 0 };
    } catch (err) {
      console.error('Error fetching expense summary:', err);
      return { byType: [], total: 0 };
    }
  }, []);

  // Get expense trends
  const getExpenseTrends = useCallback(async (params = {}) => {
    try {
      const response = await expenseAPI.getTrends(params);
      return response.success ? response.data : [];
    } catch (err) {
      console.error('Error fetching expense trends:', err);
      return [];
    }
  }, []);

  // Auto-fetch on mount if enabled
  useEffect(() => {
    if (autoFetch) {
      fetchExpenses();
    }
  }, [autoFetch, fetchExpenses]);

  return {
    expenses,
    loading,
    error,
    pagination,
    fetchExpenses,
    fetchExpense,
    createExpense,
    updateExpense,
    deleteExpense,
    getExpenseSummary,
    getExpenseTrends,
  };
};

export default useExpenses;