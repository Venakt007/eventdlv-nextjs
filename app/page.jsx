// pages/index.js

'use client';

import { useSelector } from 'react-redux';
import AuthWrapper from './AuthWrapper';
import MainLayout from '@/layout/MainLayout';

export default function Home() {
  const { user, loading, error } = useSelector((state) => state.auth);

  return (
    <AuthWrapper>
      <MainLayout>
        <h1>Welcome to the Event Management System</h1>
        {loading ? (
          <p>Loading user data...</p>
        ) : error ? (
          <p>Error: {error}</p>
        ) : user ? (
          <div>
            <h2>User Information</h2>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            {/* Add more user data fields as needed */}
          </div>
        ) : null}
      </MainLayout>
    </AuthWrapper>
  );
}
