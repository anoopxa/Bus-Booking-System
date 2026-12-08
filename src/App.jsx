import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ToastContainer from './components/ui/Toast'

// Pages
import Home from './pages/Home'
import Search from './pages/Search'
import BusDetail from './pages/BusDetail'
import Booking from './pages/Booking'
import Dashboard from './pages/Dashboard'
import Admin from './pages/Admin'
import Offers from './pages/Offers'
import Support from './pages/Support'
import Notifications from './pages/Notifications'
import { Login, Register } from './pages/Auth'

// Protected route wrapper
function Protected({ children }) {
  const { user } = useApp()
  return user ? children : <Navigate to="/login" replace />
}

// Layout wrapper (with navbar/footer)
function Layout({ children, noFooter = false }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      {!noFooter && <Footer />}
      <ToastContainer />
    </>
  )
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/search" element={<Layout><Search /></Layout>} />
        <Route path="/bus/:id" element={<Layout><BusDetail /></Layout>} />
        <Route path="/offers" element={<Layout><Offers /></Layout>} />
        <Route path="/support" element={<Layout><Support /></Layout>} />

        {/* Auth */}
        <Route path="/login" element={<><Login /><ToastContainer /></>} />
        <Route path="/register" element={<><Register /><ToastContainer /></>} />

        {/* Protected */}
        <Route path="/booking/passenger-info" element={<Protected><Layout noFooter><Booking /></Layout></Protected>} />
        <Route path="/dashboard" element={<Protected><Layout><Dashboard /></Layout></Protected>} />
        <Route path="/dashboard/bookings" element={<Protected><Layout><Dashboard /></Layout></Protected>} />
        <Route path="/dashboard/profile" element={<Protected><Layout><Dashboard /></Layout></Protected>} />
        <Route path="/notifications" element={<Protected><Layout><Notifications /></Layout></Protected>} />
        <Route path="/admin" element={<Protected><Layout><Admin /></Layout></Protected>} />

        {/* Fallback */}
        <Route path="*" element={
          <Layout>
            <div className="min-h-screen flex items-center justify-center pt-20 bg-gray-50 dark:bg-gray-900">
              <div className="text-center">
                <div className="text-7xl mb-6">🚌</div>
                <h1 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-3">404 — Page Not Found</h1>
                <p className="text-gray-500 mb-6">This route doesn't exist. Let us take you somewhere better.</p>
                <a href="/" className="px-6 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors">← Back to Home</a>
              </div>
            </div>
          </Layout>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  )
}
