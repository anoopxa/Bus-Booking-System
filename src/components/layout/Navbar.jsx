import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../../context/AppContext'

export default function Navbar() {
  const { theme, toggleTheme, user, logout, unreadCount } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const navLinks = [
    { label:'Home', to:'/' },
    { label:'Search', to:'/search' },
    { label:'Offers', to:'/offers' },
    { label:'Support', to:'/support' },
  ]

  const bg = isHome && !scrolled
    ? 'bg-transparent'
    : 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-sm'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${bg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🚌</span>
            <span className="font-display text-xl font-bold">
              <span className="text-orange-500">Bus</span>
              <span className={isHome && !scrolled ? 'text-white' : 'text-gray-900 dark:text-white'}>Go</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(l => (
              <Link key={l.to} to={l.to}
                className={`text-sm font-medium transition-colors hover:text-orange-500
                  ${location.pathname === l.to ? 'text-orange-500' :
                    isHome && !scrolled ? 'text-white/90' : 'text-gray-700 dark:text-gray-300'}`}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Theme */}
            <button onClick={toggleTheme}
              className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all
                ${isHome && !scrolled ? 'text-white hover:bg-white/20' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            {user ? (
              <>
                {/* Notifications */}
                <Link to="/notifications" className="relative">
                  <button className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all
                    ${isHome && !scrolled ? 'text-white hover:bg-white/20' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                    🔔
                    {unreadCount > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center">{unreadCount}</span>}
                  </button>
                </Link>
                {/* User menu */}
                <div className="relative">
                  <button onClick={() => setUserMenu(v => !v)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-colors">
                    <span className="w-6 h-6 bg-white/30 rounded-full flex items-center justify-center text-xs font-bold">{user.avatar || user.name?.[0]}</span>
                    <span className="hidden sm:block">{user.name?.split(' ')[0]}</span>
                  </button>
                  <AnimatePresence>
                    {userMenu && (
                      <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}
                        className="absolute right-0 mt-2 w-52 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 py-2 z-50">
                        {[
                          { label:'Dashboard', to:'/dashboard', icon:'📊' },
                          { label:'My Bookings', to:'/dashboard/bookings', icon:'🎫' },
                          { label:'Profile', to:'/dashboard/profile', icon:'👤' },
                          { label:'Admin Panel', to:'/admin', icon:'🛠️' },
                        ].map(item => (
                          <Link key={item.to} to={item.to} onClick={() => setUserMenu(false)}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors text-sm text-gray-700 dark:text-gray-300">
                            <span>{item.icon}</span>{item.label}
                          </Link>
                        ))}
                        <div className="border-t border-gray-100 dark:border-gray-700 mt-1 pt-1">
                          <button onClick={() => { logout(); setUserMenu(false); navigate('/') }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-sm text-red-600">
                            🚪 Logout
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className={`text-sm font-medium transition-colors hover:text-orange-500
                  ${isHome && !scrolled ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                  Login
                </Link>
                <Link to="/register" className="px-4 py-2 bg-orange-500 text-white text-sm font-semibold rounded-xl hover:bg-orange-600 transition-colors">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Hamburger */}
            <button onClick={() => setMobileOpen(v => !v)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700">
              <span className={`text-xl ${isHome && !scrolled ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>☰</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}}
            className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(l => (
                <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)}
                  className="block py-2.5 px-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:text-orange-500 transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
