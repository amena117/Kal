// src/layouts/DashboardLayout.jsx
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, Outlet } from 'react-router-dom';

const sidebarItems = (role) => {
  const items = [
    { name: 'Dashboard', path: '/dashboard', roles: ['secretary', 'ceo', 'employee'] },
    { name: 'Tasks', path: '/tasks', roles: ['secretary', 'employee'] },
    { name: 'Employees', path: '/employees', roles: ['secretary'] },
    { name: 'Appointments', path: '/appointments', roles: ['secretary'] },
    { name: 'Payments', path: '/payments', roles: ['secretary'] },
    { name: 'Reports', path: '/reports', roles: ['secretary', 'ceo'] },
    { name: 'Attendance', path: '/attendance', roles: ['ceo'] },
  ];
  return items.filter(item => item.roles.includes(role));
};

export default function DashboardLayout() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md">
        <div className="p-4 border-b">
          <h2 className="text-xl font-bold text-blue-700">Office Manager</h2>
          <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            {sidebarItems(user.role).map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="block px-4 py-2 text-gray-700 rounded hover:bg-blue-50 hover:text-blue-700"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="flex items-center justify-between p-4 bg-white shadow-sm">
          <h1 className="text-xl font-semibold">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <button className="relative p-1 text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM9 7H4l5-5v5z" />
              </svg>
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center space-x-2">
              <span className="text-gray-700">{user?.name}</span>
              <button
                onClick={logout}
                className="px-3 py-1 text-sm text-white bg-red-500 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}