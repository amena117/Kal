// context/NotificationContext.jsx
const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  
  const addNotification = (msg, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, msg, type }]);
    // Auto-remove after 5s
    setTimeout(() => removeNotification(id), 5000);
  };

  return (
    <NotificationContext.Provider value={{ notifications, addNotification }}>
      {children}
      <NotificationToast notifications={notifications} />
    </NotificationContext.Provider>
  );
};