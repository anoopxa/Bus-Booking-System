import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { DEMO_USER, MOCK_BOOKINGS } from '../data'

const AppContext = createContext(null)

// ─── Helpers ────────────────────────────────────────────────────────────────
const LS = {
  get: (k, def) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def } catch { return def } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} },
}

let toastId = 0

export function AppProvider({ children }) {

  
  // Theme
  const [theme, setTheme] = useState(() => LS.get('theme', 'light'))
  // Auth
  const [user, setUser] = useState(() => LS.get('user', null))
  // Bookings
  const [bookings, setBookings] = useState(() => LS.get('bookings', MOCK_BOOKINGS))
  // Toast queue
  const [toasts, setToasts] = useState([])
  // Notifications
  const [notifications, setNotifications] = useState(() => LS.get('notifications', [
    { id:1, type:'info', title:'Welcome to BusGo!', message:'Explore amazing deals on bus tickets.', time:'Just now', read:false },
    { id:2, type:'offer', title:'New Offer Available', message:'Use code FIRST50 and save 50% on your first ride!', time:'2h ago', read:false },
    { id:3, type:'reminder', title:'Upcoming Trip', message:'Your trip to Pune is tomorrow at 06:00 AM.', time:'5h ago', read:true },
  ]))
  // Search state
  const [searchParams, setSearchParams] = useState(null)

  // Apply theme to document
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    LS.set('theme', theme)
  }, [theme])

  useEffect(() => { LS.set('bookings', bookings) }, [bookings])
  useEffect(() => { LS.set('user', user) }, [user])
  useEffect(() => { LS.set('notifications', notifications) }, [notifications])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  // ── Toast ────────────────────────────────────────────────────────────────
  const showToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = ++toastId
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration)
  }, [])

  // ── Auth ─────────────────────────────────────────────────────────────────
  const login = (email, password) => {
    // Mock: accept demo@busgo.com / demo123
    if (email === 'demo@busgo.com' && password === 'demo123') {
      setUser(DEMO_USER)
      showToast('Welcome back, Demo User! 👋', 'success')
      return true
    }
    // Accept any email/password for registration flow
    if (email && password.length >= 6) {
      const newUser = {
  ...DEMO_USER,
  email,
  name: email.split('@')[0],
  id: `user_${email.toLowerCase()}`
}
      setUser(newUser)
      showToast('Login successful!', 'success')
      return true
    }
    showToast('Invalid credentials. Try demo@busgo.com / demo123', 'error')
    return false
  }

  const register = (data) => {
    const newUser = {
  ...DEMO_USER,
  ...data,
  id: `user_${data.email.toLowerCase()}`,
}
    setUser(newUser)
    showToast('Account created successfully! 🎉', 'success')
    return true
  }

  const logout = () => {
    setUser(null)
    showToast('Logged out successfully.', 'info')
  }

  const updateProfile = (data) => {
    setUser(prev => ({ ...prev, ...data }))
    showToast('Profile updated successfully!', 'success')
  }

  // ── Bookings ──────────────────────────────────────────────────────────────
  const addBooking = (booking) => {
  const newBooking = {
    ...booking,
    userId: user.id,
    id: `BK${String(Date.now()).slice(-6)}`,
    bookedOn: new Date().toISOString(),
    status: 'upcoming',
  }
setBookings(prev => {
  const updatedBookings = [newBooking, ...prev]
  localStorage.setItem('bookings', JSON.stringify(updatedBookings))
  return updatedBookings
})
  const notif = {
    id: Date.now(),
    type: 'booking',
    title: 'Booking Confirmed',
    message: 'Your booking has been confirmed.',
  }

  setNotifications(prev => [notif, ...prev])

  return newBooking
}

 const cancelBooking = (bookingId) => {
  setBookings(prev => {
    const updatedBookings = prev.map(b =>
      b.id === bookingId
        ? { ...b, status: 'cancelled' }
        : b
    )

    localStorage.setItem('bookings', JSON.stringify(updatedBookings))

    return updatedBookings
  })

  showToast('Booking cancelled. Refund initiated.', 'info')
}

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      user, login, logout, register, updateProfile,
      bookings, addBooking, cancelBooking,
      toasts, showToast,
      notifications, markAllNotificationsRead, unreadCount,
      searchParams, setSearchParams,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
