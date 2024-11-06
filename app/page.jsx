// pages/index.js

'use client';

import { useSelector } from 'react-redux';
import MainLayout from '@/layout/MainLayout';

export default function Home() {
  const { user, loading, error } = useSelector((state) => state.auth);

  return (
    
      <MainLayout>
        <h1>Welcome to the EventDTL</h1>
      </MainLayout>
  );
}
