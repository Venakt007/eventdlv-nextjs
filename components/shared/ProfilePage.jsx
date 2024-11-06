'use client'

import React from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation'

function ProfilePage() {
  const { user, loading,isAuthenticated, error } = useSelector((state) => state.auth);

  const router = useRouter();

  React.useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/auth/signin');
    }
  }, [loading, isAuthenticated, router]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return null; // The useEffect will handle the redirect
  }

  return (
    <div className="container mx-auto mt-10 p-5">
      <h1 className="text-3xl font-bold mb-5">Profile Page</h1>
      <p className="text-xl">Welcome, {user.email}!</p>
      {/* Add more user details here */}
    </div>
  );
}

export default ProfilePage;
