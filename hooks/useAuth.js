'use client'

import { useDispatch, useSelector } from 'react-redux';
import { fetchUserData } from '../store/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, loading, error, lastChecked } = useSelector((state) => state.auth);

  const initAuth = () => {
    const fiveMinutes = 5 * 60 * 1000;
    const shouldCheck = !lastChecked || (Date.now() - lastChecked) > fiveMinutes;
    
    if (!isAuthenticated && !loading && !error && shouldCheck) {
      dispatch(fetchUserData());
    }
  };

  return {
    user,
    isAuthenticated,
    loading,
    error,
    initAuth,
  };
};
