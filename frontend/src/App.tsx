import { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Layout from './components/Layout'

const Login = lazy(() => import('./pages/Login'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const TrafficIntelligence = lazy(() => import('./pages/TrafficIntelligence'))
const SmartWaste = lazy(() => import('./pages/SmartWaste'))
const SmartLighting = lazy(() => import('./pages/SmartLighting'))
const DeviceStatus = lazy(() => import('./pages/DeviceStatus'))
const Chatbot = lazy(() => import('./pages/Chatbot'))

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
  </div>
)

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth()
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  return <>{children}</>
}

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="traffic" element={<TrafficIntelligence />} />
          <Route path="waste" element={<SmartWaste />} />
          <Route path="lighting" element={<SmartLighting />} />
          <Route path="devices" element={<DeviceStatus />} />
          <Route path="chatbot" element={<Chatbot />} />
        </Route>
        
        {/* Default route - redirect to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Suspense>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster 
          position="top-right"
          toastOptions={{
            className: 'bg-white text-dark-900 border border-gray-200',
            style: {
              background: '#ffffff',
              color: '#111827',
              border: '1px solid #e5e7eb',
            },
          }}
        />
        <AppRoutes />
      </Router>
    </AuthProvider>
  )
}

export default App
