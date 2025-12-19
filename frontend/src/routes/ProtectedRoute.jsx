// routes/ProtectedRoute.jsx
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth(); // from context
  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }
  return children;
};

// App.jsx
<Route path="/tasks" element={
  <ProtectedRoute allowedRoles={['secretary', 'employee', 'admin']}>
    <TasksPage />
  </ProtectedRoute>
} />