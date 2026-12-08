import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import ETicket from '../components/ticket/ETicket'
import Modal from '../components/ui/Modal'
import { formatDate, formatCurrency, getStatusColor, formatShortDate } from '../utils'

const TABS = [
  { id:'overview', label:'Overview', icon:'📊' },
  { id:'bookings', label:'My Bookings', icon:'🎫' },
  { id:'profile', label:'Profile', icon:'👤' },
  { id:'history', label:'History', icon:'📋' },
]

export default function Dashboard() {
  const { user, bookings, cancelBooking, updateProfile, showToast } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const defaultTab = location.pathname.includes('profile') ? 'profile' : location.pathname.includes('bookings') ? 'bookings' : 'overview'
  const [activeTab, setActiveTab] = useState(defaultTab)
  const [ticketModal, setTicketModal] = useState(null)
  const [editMode, setEditMode] = useState(false)
  const [profileForm, setProfileForm] = useState({ ...user })
  const [bookingFilter, setBookingFilter] = useState('all')

  if (!user) { navigate('/login'); return null }

const userBookings = bookings.filter(
  booking =>
    booking.userId === user.id ||
    booking.passengers?.some(
      passenger => passenger.email === user.email
    )
)

  const upcoming = userBookings.filter(b => b.status === 'upcoming')
  const completed = userBookings.filter(b => b.status === 'completed')
  const cancelled = userBookings.filter(b => b.status === 'cancelled')

  const filteredBookings = bookingFilter === 'all' ? userBookings
    : userBookings.filter(b => b.status === bookingFilter)

  const handleSaveProfile = () => {
    updateProfile(profileForm)
    setEditMode(false)
  }

  const handleCancel = (id) => {
    if (window.confirm('Are you sure you want to cancel this booking? Refund will be processed within 5-7 days.')) {
      cancelBooking(id)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            {user.avatar || user.name?.[0]}
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Welcome, {user.name?.split(' ')[0]}! 👋</h1>
            <p className="text-gray-500 text-sm">Member since {formatDate(user.memberSince)}</p>
          </div>
        </div>

        {/* Tab navigation */}
        <div className="flex gap-2 mb-6 bg-white dark:bg-gray-800 p-1.5 rounded-2xl shadow-sm overflow-x-auto">
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex-1
                ${activeTab === tab.id
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
              <span>{tab.icon}</span>{tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <motion.div key="overview" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
              {/* Stats cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {[
                  { label:'Total Bookings', value: userBookings.length, icon:'🎫', color:'bg-blue-50 dark:bg-blue-900/20 text-blue-600' },
                  { label:'Upcoming Trips', value: upcoming.length, icon:'🚌', color:'bg-orange-50 dark:bg-orange-900/20 text-orange-600' },
                  { label:'Completed', value: completed.length, icon:'✅', color:'bg-green-50 dark:bg-green-900/20 text-green-600' },
                  { label:'Cancelled', value: cancelled.length, icon:'❌', color:'bg-red-50 dark:bg-red-900/20 text-red-600' },
                ].map(stat => (
                  <motion.div key={stat.label} whileHover={{scale:1.02}}
                    className="glass-card p-5 cursor-pointer" onClick={() => setActiveTab('bookings')}>
                    <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center text-xl mb-3`}>{stat.icon}</div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Upcoming trips */}
              {upcoming.length > 0 && (
                <div className="glass-card p-5 mb-6">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    🚌 Upcoming Trips
                  </h3>
                  <div className="space-y-3">
                    {upcoming.map(b => (
                      <div key={b.id} className="flex items-center justify-between p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">{b.from} → {b.to}</div>
                          <div className="text-sm text-gray-500">{formatDate(b.date)} · {b.departureTime} · Seats: {b.seats?.join(', ')}</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-orange-600">{formatCurrency(b.totalAmount)}</span>
                          <button onClick={() => setTicketModal(b)} className="px-3 py-1.5 bg-orange-500 text-white text-xs font-bold rounded-lg hover:bg-orange-600 transition-colors">
                            View Ticket
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick actions */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label:'Search Buses', icon:'🔍', action:()=>navigate('/search') },
                  { label:'View Offers', icon:'🎁', action:()=>navigate('/offers') },
                  { label:'My Profile', icon:'👤', action:()=>setActiveTab('profile') },
                  { label:'Get Support', icon:'💬', action:()=>navigate('/support') },
                ].map(a => (
                  <motion.button key={a.label} whileHover={{scale:1.03}} whileTap={{scale:0.97}} onClick={a.action}
                    className="glass-card p-4 flex flex-col items-center gap-2 hover:shadow-lg transition-all">
                    <span className="text-3xl">{a.icon}</span>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{a.label}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* BOOKINGS TAB */}
          {activeTab === 'bookings' && (
            <motion.div key="bookings" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
              <div className="flex gap-2 mb-5 flex-wrap">
                {[['all','All'],['upcoming','Upcoming'],['completed','Completed'],['cancelled','Cancelled']].map(([val,label]) => (
                  <button key={val} onClick={() => setBookingFilter(val)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                      ${bookingFilter===val ? 'bg-orange-500 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-orange-300'}`}>
                    {label} {val==='all' ? `(${userBookings.length})` : val==='upcoming' ? `(${upcoming.length})` : val==='completed' ? `(${completed.length})` : `(${cancelled.length})`}
                  </button>
                ))}
              </div>

              {filteredBookings.length === 0 ? (
                <div className="text-center py-16">
                  <div className="text-5xl mb-4">🎫</div>
                  <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300">No bookings found</h3>
                  <p className="text-gray-500 text-sm mt-2">Start booking your journey!</p>
                  <button onClick={() => navigate('/search')} className="mt-4 px-5 py-2.5 bg-orange-500 text-white rounded-xl font-medium">Search Buses</button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredBookings.map(b => (
                    <motion.div key={b.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}
                      className="glass-card p-5">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className={`badge ${getStatusColor(b.status)}`}>{b.status}</span>
                            <span className="text-xs font-mono text-gray-500">{b.id}</span>
                          </div>
                          <div className="flex items-center gap-3 mb-2">
                            <div>
                              <span className="text-xl font-bold text-gray-900 dark:text-white">{b.from}</span>
                              <span className="text-gray-400 mx-2">→</span>
                              <span className="text-xl font-bold text-gray-900 dark:text-white">{b.to}</span>
                            </div>
                          </div>
                          <div className="text-sm text-gray-500 space-y-1">
                            <div>📅 {formatDate(b.date)} · 🕐 {b.departureTime} → {b.arrivalTime}</div>
                            <div>🚌 {b.operator} · {b.busType}</div>
                            <div>💺 Seats: {b.seats?.join(', ')} · 👤 {b.passengers?.length} passenger{b.passengers?.length>1?'s':''}</div>
                            <div>💳 {b.paymentMethod} · Booked on {formatDate(b.bookedOn)}</div>
                          </div>
                        </div>
                        <div className="sm:text-right flex sm:flex-col items-center sm:items-end gap-3">
                          <div className="text-2xl font-bold text-orange-500">{formatCurrency(b.totalAmount)}</div>
                          <div className="flex flex-wrap gap-2 justify-end">
                            <button onClick={() => setTicketModal(b)}
                              className="px-3 py-1.5 bg-blue-500 text-white text-xs font-bold rounded-lg hover:bg-blue-600 transition-colors">
                              🎫 View Ticket
                            </button>
                            {b.status === 'upcoming' && (
                              <button onClick={() => handleCancel(b.id)}
                                className="px-3 py-1.5 bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-xs font-bold rounded-lg hover:bg-red-200 transition-colors">
                                ❌ Cancel
                              </button>
                            )}
                            {b.status === 'completed' && (
                              <button onClick={() => navigate(`/search?from=${b.from}&to=${b.to}&date=${new Date(Date.now()+86400000).toISOString().split('T')[0]}&passengers=1`)}
                                className="px-3 py-1.5 bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 text-xs font-bold rounded-lg hover:bg-green-200 transition-colors">
                                🔄 Rebook
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <motion.div key="profile" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile card */}
                <div className="glass-card p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4 shadow-lg">
                    {user.avatar || user.name?.[0]}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{user.name}</h3>
                  <p className="text-gray-500 text-sm">{user.email}</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm px-2">
                      <span className="text-gray-500">Total Trips</span>
                      <span className="font-bold text-gray-900 dark:text-white">{userBookings.length}</span>
                    </div>
                    <div className="flex justify-between text-sm px-2">
                      <span className="text-gray-500">Completed</span>
                      <span className="font-bold text-green-600">{completed.length}</span>
                    </div>
                    <div className="flex justify-between text-sm px-2">
                      <span className="text-gray-500">Member Since</span>
                      <span className="font-bold text-gray-900 dark:text-white">{formatShortDate(user.memberSince)}</span>
                    </div>
                  </div>
                </div>

                {/* Edit form */}
                <div className="lg:col-span-2 glass-card p-6">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-bold text-gray-900 dark:text-white">Personal Information</h3>
                    {!editMode
                      ? <button onClick={() => setEditMode(true)} className="px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-xl hover:bg-orange-600 transition-colors">✏️ Edit</button>
                      : <div className="flex gap-2">
                          <button onClick={() => { setEditMode(false); setProfileForm({...user}) }} className="px-3 py-2 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-sm font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">Cancel</button>
                          <button onClick={handleSaveProfile} className="px-4 py-2 bg-green-500 text-white text-sm font-medium rounded-xl hover:bg-green-600 transition-colors">💾 Save</button>
                        </div>}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label:'Full Name', field:'name', type:'text' },
                      { label:'Email', field:'email', type:'email' },
                      { label:'Phone', field:'phone', type:'tel' },
                      { label:'City', field:'city', type:'text' },
                      { label:'Date of Birth', field:'dob', type:'date' },
                    ].map(({label, field, type}) => (
                      <div key={field}>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">{label}</label>
                        {editMode
                          ? <input type={type} value={profileForm[field]||''} onChange={e=>setProfileForm(p=>({...p,[field]:e.target.value}))} className="input-base text-sm" />
                          : <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-sm text-gray-900 dark:text-white">{user[field] || '—'}</div>}
                      </div>
                    ))}
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Gender</label>
                      {editMode
                        ? <select value={profileForm.gender||'Male'} onChange={e=>setProfileForm(p=>({...p,gender:e.target.value}))} className="input-base text-sm">
                            <option>Male</option><option>Female</option><option>Other</option>
                          </select>
                        : <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-sm text-gray-900 dark:text-white">{user.gender || '—'}</div>}
                    </div>
                  </div>
                </div>

                {/* Saved passengers */}
                {user.savedPassengers?.length > 0 && (
                  <div className="lg:col-span-3 glass-card p-5">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-4">Saved Passengers</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {user.savedPassengers.map(p => (
                        <div key={p.id} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                              {p.name[0]}
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm">{p.name}</div>
                              <div className="text-xs text-gray-500">{p.gender} · Age {p.age} · {p.relation}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* HISTORY TAB */}
          {activeTab === 'history' && (
            <motion.div key="history" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5">Booking History</h2>
              {userBookings.length === 0 ? (
                <div className="text-center py-16">
                  <div className="text-5xl mb-4">📋</div>
                  <p className="text-gray-500">No booking history yet.</p>
                </div>
              ) : (
                <div className="glass-card overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-700">
                        {['Booking ID','Route','Date','Seats','Amount','Status','Action'].map(h => (
                          <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                      {userBookings.map(b => (
                        <tr key={b.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <td className="px-4 py-3 font-mono text-xs text-gray-600 dark:text-gray-400">{b.id}</td>
                          <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{b.from} → {b.to}</td>
                          <td className="px-4 py-3 text-gray-500">{formatShortDate(b.date)}</td>
                          <td className="px-4 py-3 text-gray-500">{b.seats?.join(', ')}</td>
                          <td className="px-4 py-3 font-semibold text-orange-600">{formatCurrency(b.totalAmount)}</td>
                          <td className="px-4 py-3"><span className={`badge ${getStatusColor(b.status)}`}>{b.status}</span></td>
                          <td className="px-4 py-3">
                            <button onClick={() => setTicketModal(b)} className="text-blue-500 hover:underline text-xs font-medium">View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Ticket Modal */}
      <Modal open={!!ticketModal} onClose={() => setTicketModal(null)} title="Your E-Ticket" size="lg">
        {ticketModal && <ETicket booking={ticketModal} />}
      </Modal>
    </div>
  )
}
