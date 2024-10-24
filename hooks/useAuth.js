'use client'

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserData } from '../store/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated && !loading && !error) {
      dispatch(fetchUserData());
    }
  }, [dispatch, isAuthenticated, loading, error]);

  return { user, isAuthenticated, loading, error };
};
