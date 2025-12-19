// src/pages/Dashboard.tsx
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Hello, {user?.name}!</h1>
      <p className="mt-2 text-gray-600">Role: {user?.role}</p>
      <p className="mt-4">This is your dashboard.</p>
    </div>
  );
}