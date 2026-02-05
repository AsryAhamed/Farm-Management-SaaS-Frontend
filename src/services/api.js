import axios from 'axios';
import toast from 'react-hot-toast';
import { API_URL, API_TIMEOUT, STORAGE_KEYS, ERROR_MESSAGES } from '../utils/constants';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle different error scenarios
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          localStorage.removeItem(STORAGE_KEYS.TOKEN);
          localStorage.removeItem(STORAGE_KEYS.USER);
          if (window.location.pathname !== '/login') {
            window.location.href = '/login';
          }
          toast.error(ERROR_MESSAGES.UNAUTHORIZED);
          break;
        
        case 403:
          toast.error(data.message || ERROR_MESSAGES.FORBIDDEN);
          break;
        
        case 404:
          toast.error(data.message || ERROR_MESSAGES.NOT_FOUND);
          break;
        
        case 422:
        case 400:
          // Validation errors
          if (data.errors && Array.isArray(data.errors)) {
            data.errors.forEach(err => {
              toast.error(err.message || ERROR_MESSAGES.VALIDATION_ERROR);
            });
          } else {
            toast.error(data.message || ERROR_MESSAGES.VALIDATION_ERROR);
          }
          break;
        
        case 500:
        case 502:
        case 503:
          toast.error(data.message || ERROR_MESSAGES.SERVER_ERROR);
          break;
        
        default:
          toast.error(data.message || ERROR_MESSAGES.UNKNOWN_ERROR);
      }
    } else if (error.request) {
      // Request made but no response
      toast.error(ERROR_MESSAGES.NETWORK_ERROR);
    } else {
      // Something else happened
      toast.error(ERROR_MESSAGES.UNKNOWN_ERROR);
    }
    
    return Promise.reject(error);
  }
);

// ======================
// AUTH API
// ======================
export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  updateProfile: async (userData) => {
    const response = await api.put('/auth/profile', userData);
    return response.data;
  },

  changePassword: async (passwordData) => {
    const response = await api.put('/auth/change-password', passwordData);
    return response.data;
  },
};

// ======================
// FARM API
// ======================
export const farmAPI = {
  getAll: async (params = {}) => {
    const response = await api.get('/farms', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/farms/${id}`);
    return response.data;
  },

  create: async (farmData) => {
    const response = await api.post('/farms', farmData);
    return response.data;
  },

  update: async (id, farmData) => {
    const response = await api.put(`/farms/${id}`, farmData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/farms/${id}`);
    return response.data;
  },

  getStats: async (id) => {
    const response = await api.get(`/farms/${id}/stats`);
    return response.data;
  },
};

// ======================
// CROP API
// ======================
export const cropAPI = {
  getAll: async (params = {}) => {
    const response = await api.get('/crops', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/crops/${id}`);
    return response.data;
  },

  create: async (cropData) => {
    const response = await api.post('/crops', cropData);
    return response.data;
  },

  update: async (id, cropData) => {
    const response = await api.put(`/crops/${id}`, cropData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/crops/${id}`);
    return response.data;
  },

  getStats: async (id) => {
    const response = await api.get(`/crops/${id}/stats`);
    return response.data;
  },

  getTimeline: async (id) => {
    const response = await api.get(`/crops/${id}/timeline`);
    return response.data;
  },
};

// ======================
// EXPENSE API
// ======================
export const expenseAPI = {
  getAll: async (params = {}) => {
    const response = await api.get('/expenses', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/expenses/${id}`);
    return response.data;
  },

  create: async (expenseData) => {
    const response = await api.post('/expenses', expenseData);
    return response.data;
  },

  update: async (id, expenseData) => {
    const response = await api.put(`/expenses/${id}`, expenseData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/expenses/${id}`);
    return response.data;
  },

  getSummary: async (params = {}) => {
    const response = await api.get('/expenses/summary', { params });
    return response.data;
  },

  getTrends: async (params = {}) => {
    const response = await api.get('/expenses/trends', { params });
    return response.data;
  },
};

// ======================
// ACTIVITY API
// ======================
export const activityAPI = {
  getAll: async (params = {}) => {
    const response = await api.get('/activities', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/activities/${id}`);
    return response.data;
  },

  create: async (activityData) => {
    const response = await api.post('/activities', activityData);
    return response.data;
  },

  update: async (id, activityData) => {
    const response = await api.put(`/activities/${id}`, activityData);
    return response.data;
  },

  complete: async (id, completionData = {}) => {
    const response = await api.put(`/activities/${id}/complete`, completionData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/activities/${id}`);
    return response.data;
  },

  getUpcoming: async (days = 7) => {
    const response = await api.get('/activities/upcoming', { params: { days } });
    return response.data;
  },

  getOverdue: async () => {
    const response = await api.get('/activities/overdue');
    return response.data;
  },

  getCalendar: async (year, month) => {
    const response = await api.get('/activities/calendar', { params: { year, month } });
    return response.data;
  },

  getStats: async (params = {}) => {
    const response = await api.get('/activities/stats', { params });
    return response.data;
  },
};

// ======================
// YIELD API
// ======================
export const yieldAPI = {
  getAll: async (params = {}) => {
    const response = await api.get('/yields', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/yields/${id}`);
    return response.data;
  },

  create: async (yieldData) => {
    const response = await api.post('/yields', yieldData);
    return response.data;
  },

  update: async (id, yieldData) => {
    const response = await api.put(`/yields/${id}`, yieldData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/yields/${id}`);
    return response.data;
  },

  getCropSummary: async (cropId) => {
    const response = await api.get(`/yields/crop/${cropId}/summary`);
    return response.data;
  },

  getComparison: async (params = {}) => {
    const response = await api.get('/yields/comparison', { params });
    return response.data;
  },

  getTrends: async (params = {}) => {
    const response = await api.get('/yields/trends', { params });
    return response.data;
  },
};

// ======================
// WEATHER API
// ======================
export const weatherAPI = {
  getCurrent: async (location) => {
    const response = await api.get('/weather/current', { params: { location } });
    return response.data;
  },

  getByCoordinates: async (latitude, longitude) => {
    const response = await api.get('/weather/coordinates', { 
      params: { latitude, longitude } 
    });
    return response.data;
  },

  getForecast: async (location) => {
    const response = await api.get('/weather/forecast', { params: { location } });
    return response.data;
  },

  getFarmWeather: async (farmId) => {
    const response = await api.get(`/weather/farm/${farmId}`);
    return response.data;
  },

  saveLog: async (weatherData) => {
    const response = await api.post('/weather/log', weatherData);
    return response.data;
  },

  getAlerts: async (params = {}) => {
    const response = await api.get('/weather/alerts', { params });
    return response.data;
  },
};

// ======================
// DASHBOARD API
// ======================
export const dashboardAPI = {
  getStats: async () => {
    try {
      // Get all stats in parallel
      const [farmsRes, cropsRes, activitiesRes] = await Promise.all([
        farmAPI.getAll({ limit: 1 }),
        cropAPI.getAll({ limit: 1, status: 'active' }),
        activityAPI.getUpcoming(7),
      ]);

      return {
        totalFarms: farmsRes.pagination?.total || 0,
        activeCrops: cropsRes.pagination?.total || 0,
        upcomingActivities: activitiesRes.data?.length || 0,
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      return {
        totalFarms: 0,
        activeCrops: 0,
        upcomingActivities: 0,
      };
    }
  },

  getRecentActivities: async (limit = 5) => {
    try {
      const response = await activityAPI.getAll({ limit, page: 1 });
      return response.data || [];
    } catch (error) {
      console.error('Error fetching recent activities:', error);
      return [];
    }
  },

  getExpenseSummary: async () => {
    try {
      const response = await expenseAPI.getSummary();
      return response.data || { byType: [], total: 0 };
    } catch (error) {
      console.error('Error fetching expense summary:', error);
      return { byType: [], total: 0 };
    }
  },
};

export default api;