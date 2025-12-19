// src/pages/Tasks/TasksPage.tsx
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext.tsx';

export default function TasksPage() {
  const { user } = useContext(AuthContext);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Tasks for {user?.name}</h1>
      <p className="mt-2 text-gray-600">Role: {user?.role}</p>
      <p className="mt-4">This is where tasks will appear.</p>
    </div>
  );
}