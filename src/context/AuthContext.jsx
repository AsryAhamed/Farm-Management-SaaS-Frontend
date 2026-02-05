import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import storageService from '../services/storage';
import toast from 'react-hot-toast';
import { SUCCESS_MESSAGES } from '../utils/constants';

const AuthContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initAuth = () => {
      const storedToken = storageService.getToken();
      const storedUser = storageService.getUser();

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(storedUser);
        setIsAuthenticated(true);
      }

      setLoading(false);
    };

    initAuth();
  }, []);

  // Register new user
  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      
      if (response.success && response.data) {
        const { user: newUser, token: newToken } = response.data;
        
        // Save to state and localStorage
        setUser(newUser);
        setToken(newToken);
        setIsAuthenticated(true);
        
        storageService.setToken(newToken);
        storageService.setUser(newUser);
        
        toast.success(SUCCESS_MESSAGES.REGISTER);
        return { success: true, user: newUser };
      }
      
      return { success: false };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error };
    }
  };

  // Login user
  const login = async (credentials) => {
    try {
      const response = await authAPI.login(credentials);
      
      if (response.success && response.data) {
        const { user: loggedInUser, token: newToken } = response.data;
        
        // Save to state and localStorage
        setUser(loggedInUser);
        setToken(newToken);
        setIsAuthenticated(true);
        
        storageService.setToken(newToken);
        storageService.setUser(loggedInUser);
        
        toast.success(SUCCESS_MESSAGES.LOGIN);
        return { success: true, user: loggedInUser };
      }
      
      return { success: false };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error };
    }
  };

  // Logout user
  const logout = async () => {
    try {
      // Call logout API (optional, for server-side cleanup)
      await authAPI.logout();
    } catch (error) {
      console.error('Logout API error:', error);
    } finally {
      // Clear state and localStorage regardless of API success
      setUser(null);
      setToken(null);
      setIsAuthenticated(false);
      
      storageService.clearAuth();
      
      toast.success(SUCCESS_MESSAGES.LOGOUT);
    }
  };

  // Update user profile
  const updateProfile = async (userData) => {
    try {
      const response = await authAPI.updateProfile(userData);
      
      if (response.success && response.data) {
        const updatedUser = response.data;
        
        // Update state and localStorage
        setUser(updatedUser);
        storageService.setUser(updatedUser);
        
        toast.success(SUCCESS_MESSAGES.UPDATED);
        return { success: true, user: updatedUser };
      }
      
      return { success: false };
    } catch (error) {
      console.error('Update profile error:', error);
      return { success: false, error };
    }
  };

  // Change password
  const changePassword = async (passwordData) => {
    try {
      const response = await authAPI.changePassword(passwordData);
      
      if (response.success) {
        toast.success(response.message || SUCCESS_MESSAGES.UPDATED);
        return { success: true };
      }
      
      return { success: false };
    } catch (error) {
      console.error('Change password error:', error);
      return { success: false, error };
    }
  };

  // Refresh user data
  const refreshUser = async () => {
    try {
      const response = await authAPI.getProfile();
      
      if (response.success && response.data) {
        const refreshedUser = response.data;
        setUser(refreshedUser);
        storageService.setUser(refreshedUser);
        return { success: true, user: refreshedUser };
      }
      
      return { success: false };
    } catch (error) {
      console.error('Refresh user error:', error);
      // If refresh fails, logout user
      logout();
      return { success: false, error };
    }
  };

  // Check if user has specific role
  const hasRole = (role) => {
    return user?.role === role;
  };

  // Check if user is admin
  const isAdmin = () => {
    return hasRole('admin');
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated,
    register,
    login,
    logout,
    updateProfile,
    changePassword,
    refreshUser,
    hasRole,
    isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;