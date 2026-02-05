import { STORAGE_KEYS } from '../utils/constants';

/**
 * Local Storage Service
 */
class StorageService {
  // Set item in localStorage
  setItem(key, value) {
    try {
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(key, serializedValue);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  // Get item from localStorage
  getItem(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  // Remove item from localStorage
  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  }

  // Clear all items from localStorage
  clear() {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }

  // Check if item exists
  hasItem(key) {
    return localStorage.getItem(key) !== null;
  }

  // Auth specific methods
  setToken(token) {
    // Store token as plain string (NOT JSON.stringify)
    try {
      localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    } catch (error) {
      console.error('Error saving token:', error);
    }
  }

  getToken() {
    // Get token as plain string (NOT JSON.parse)
    try {
      return localStorage.getItem(STORAGE_KEYS.TOKEN);
    } catch (error) {
      console.error('Error reading token:', error);
      return null;
    }
  }

  removeToken() {
    this.removeItem(STORAGE_KEYS.TOKEN);
  }

  setUser(user) {
    this.setItem(STORAGE_KEYS.USER, user);
  }

  getUser() {
    return this.getItem(STORAGE_KEYS.USER);
  }

  removeUser() {
    this.removeItem(STORAGE_KEYS.USER);
  }

  setLanguage(language) {
    this.setItem(STORAGE_KEYS.LANGUAGE, language);
  }

  getLanguage() {
    return this.getItem(STORAGE_KEYS.LANGUAGE);
  }

  // Clear all auth data
  clearAuth() {
    this.removeToken();
    this.removeUser();
  }
}

export default new StorageService();