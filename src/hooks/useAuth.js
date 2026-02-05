import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

/**
 * Hook to access auth context
 * Re-export from context for convenience
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  
  return context;
};

// Don't use default export
// export default useAuth;