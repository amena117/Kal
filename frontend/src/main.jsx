// frontend/src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './context/AuthContext.jsx'
import axios from 'axios'
import { Toaster } from 'react-hot-toast'
import { BrowserRouter } from 'react-router-dom'

// Set default base URL for all API calls
axios.defaults.baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000"

// Optional: auto-add token if exists
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
        <Toaster
          position="top-right"
          reverseOrder={false}
          gutter={12}
          containerStyle={{ margin: "16px" }}
          toastOptions={{
            duration: 6000,
            style: {
              background: '#1e1b4b',
              color: '#fff',
              fontSize: '18px',
              fontWeight: 'bold',
              borderRadius: '16px',
              padding: '20px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            },
            success: {
              icon: 'Queen',
              style: { background: '#10b981' }
            },
            error: {
              style: { background: '#ef4444' }
            }
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)