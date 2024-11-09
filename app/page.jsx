// pages/index.js

'use client';

import { useSelector } from 'react-redux';
import MainLayout from '@/layout/MainLayout';

export default function Home() {
  const { user, loading, error } = useSelector((state) => state.auth);

  return (
    <MainLayout>
      <div className="flex flex-col items-center font-sans px-4 py-4">
        <h1 className="text-4xl font-bold mb-4">Welcome to the EventDTL</h1>
      </div>
    </MainLayout>
  );
}
