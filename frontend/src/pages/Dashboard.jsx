// src/pages/Dashboard.jsx
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

// Mock API service — replace with your real endpoints
const fetchDashboardStats = async (role) => {
  // Only fetch what the role needs
  const endpoints = [];
  if (['secretary', 'ceo'].includes(role)) {
    endpoints.push(
      fetch('/api/employees').then(r => r.json()).then(d => ({ employees: d.length })),
      fetch('/api/tasks').then(r => r.json()),
      fetch('/api/appointments').then(r => r.json()),
      fetch('/api/payments').then(r => r.json())
    );
  } else if (role === 'employee') {
    endpoints.push(
      fetch(`/api/tasks?assigneeId=${localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user'))._id : ''}`)
        .then(r => r.json())
    );
  }

  const results = await Promise.all(endpoints);
  return results.reduce((acc, res) => ({ ...acc, ...res }), {});
};

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({});

  useEffect(() => {
    const loadStats = async () => {
      const data = await fetchDashboardStats(user.role);
      setStats(data);
    };
    loadStats();
  }, [user.role]);

  // Helper: count tasks by status
  const tasks = stats.tasks || [];
  const pending = tasks.filter(t => t.status === 'Pending').length;
  const inProgress = tasks.filter(t => t.status === 'In Progress').length;
  const completed = tasks.filter(t => t.status === 'Completed').length;
  const overdue = tasks.filter(t => t.status === 'Overdue').length;

  const totalPayments = (stats.payments || []).reduce((sum, p) => sum + (p.amount || 0), 0);
  const unpaidPayments = (stats.payments || []).filter(p => p.status !== 'paid').length;

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-gray-800">Welcome back, {user.name}!</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
        {user.role !== 'employee' && (
          <StatCard title="Total Employees" value={stats.employees || 0} color="blue" />
        )}
        
        <StatCard title="Pending Tasks" value={pending} color="yellow" />
        <StatCard title="In Progress" value={inProgress} color="blue" />
        <StatCard title="Completed" value={completed} color="green" />
        
        {user.role !== 'employee' && (
          <>
            <StatCard title="Overdue Tasks" value={overdue} color="red" />
            <StatCard title="Appointments (7d)" value={stats.appointments?.length || 0} color="purple" />
            <StatCard title="Payments Collected" value={`$${totalPayments.toFixed(2)}`} color="green" />
            <StatCard title="Unpaid Invoices" value={unpaidPayments} color="orange" />
          </>
        )}
      </div>

      {/* Quick Actions (Secretary Only) */}
      {user.role === 'secretary' && (
        <div className="p-4 bg-white rounded-lg shadow">
          <h3 className="mb-3 text-lg font-semibold">Quick Actions</h3>
          <div className="flex space-x-3">
            <button className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700">+ New Task</button>
            <button className="px-4 py-2 text-white bg-purple-600 rounded hover:bg-purple-700">+ New Appointment</button>
          </div>
        </div>
      )}
    </div>
  );
}

// Reusable Stat Card
function StatCard({ title, value, color }) {
  const colorMap = {
    blue: 'border-blue-500 bg-blue-50 text-blue-700',
    green: 'border-green-500 bg-green-50 text-green-700',
    yellow: 'border-yellow-500 bg-yellow-50 text-yellow-700',
    red: 'border-red-500 bg-red-50 text-red-700',
    purple: 'border-purple-500 bg-purple-50 text-purple-700',
    orange: 'border-orange-500 bg-orange-50 text-orange-700',
  };
  return (
    <div className={`p-4 border-l-4 ${colorMap[color]} rounded-lg shadow`}>
      <p className="text-sm font-medium">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}