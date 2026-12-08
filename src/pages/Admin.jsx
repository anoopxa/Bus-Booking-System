import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { BUSES, OPERATORS, ADMIN_STATS } from '../data'
import { formatCurrency, formatDate, getStatusColor, formatShortDate } from '../utils'
import { usePagination } from '../hooks'
import Pagination from '../components/ui/Pagination'

const TABS = [
  { id:'stats', label:'Dashboard', icon:'📊' },
  { id:'buses', label:'Bus Management', icon:'🚌' },
  { id:'bookings', label:'Bookings', icon:'🎫' },
  { id:'users', label:'Users', icon:'👥' },
  { id:'routes', label:'Routes', icon:'🗺️' },
]

export default function Admin() {
  const { bookings, showToast } = useApp()
  const [activeTab, setActiveTab] = useState('stats')
  const [busSearch, setBusSearch] = useState('')
  const [bookingSearch, setBookingSearch] = useState('')
  const [addBusModal, setAddBusModal] = useState(false)

  const filteredBuses = BUSES.filter(b =>
    b.operator.name.toLowerCase().includes(busSearch.toLowerCase()) ||
    b.from.toLowerCase().includes(busSearch.toLowerCase()) ||
    b.to.toLowerCase().includes(busSearch.toLowerCase()) ||
    b.busNumber.toLowerCase().includes(busSearch.toLowerCase())
  )
  const filteredBookings = bookings.filter(b =>
    b.id.toLowerCase().includes(bookingSearch.toLowerCase()) ||
    b.from.toLowerCase().includes(bookingSearch.toLowerCase()) ||
    b.to.toLowerCase().includes(bookingSearch.toLowerCase())
  )

  const { page: busPage, totalPages: busTotalPages, paginated: paginatedBuses, goTo: goBus } = usePagination(filteredBuses, 8)
  const { page: bkPage, totalPages: bkTotalPages, paginated: paginatedBookings, goTo: goBk } = usePagination(filteredBookings, 10)

  const revenue = bookings.filter(b=>b.status!=='cancelled').reduce((s,b)=>s+b.totalAmount,0)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-xl">🛠️</div>
          <div>
            <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
            <p className="text-sm text-gray-500">BusGo Management Panel</p>
          </div>
          <span className="ml-auto px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-bold rounded-full">ADMIN</span>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white dark:bg-gray-800 p-1.5 rounded-2xl shadow-sm overflow-x-auto">
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex-1
                ${activeTab===tab.id ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
              <span>{tab.icon}</span><span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* STATS */}
          {activeTab === 'stats' && (
            <motion.div key="stats" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {[
                  { label:'Total Users', value: ADMIN_STATS.totalUsers.toLocaleString(), icon:'👥', color:'bg-blue-50 dark:bg-blue-900/20 text-blue-600', change:'+12%' },
                  { label:'Total Bookings', value: (ADMIN_STATS.totalBookings + bookings.length).toLocaleString(), icon:'🎫', color:'bg-orange-50 dark:bg-orange-900/20 text-orange-600', change:'+8%' },
                  { label:'Total Buses', value: ADMIN_STATS.totalBuses, icon:'🚌', color:'bg-green-50 dark:bg-green-900/20 text-green-600', change:'+3%' },
                  { label:'Revenue', value: formatCurrency(ADMIN_STATS.revenue + revenue), icon:'💰', color:'bg-purple-50 dark:bg-purple-900/20 text-purple-600', change:'+15%' },
                ].map(s => (
                  <div key={s.label} className="glass-card p-5">
                    <div className={`w-10 h-10 ${s.color} rounded-xl flex items-center justify-center text-xl mb-3`}>{s.icon}</div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-sm text-gray-500">{s.label}</span>
                      <span className="text-xs text-green-600 font-medium">{s.change} ↑</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* More stats */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                <div className="glass-card p-5">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4">Bookings by Status</h3>
                  {[
                    { label:'Upcoming', count: bookings.filter(b=>b.status==='upcoming').length, color:'bg-blue-500' },
                    { label:'Completed', count: bookings.filter(b=>b.status==='completed').length, color:'bg-green-500' },
                    { label:'Cancelled', count: bookings.filter(b=>b.status==='cancelled').length, color:'bg-red-500' },
                  ].map(item => (
                    <div key={item.label} className="flex items-center gap-3 mb-3">
                      <div className="w-3 h-3 rounded-full" style={{background: item.color.includes('blue')?'#3b82f6':item.color.includes('green')?'#22c55e':'#ef4444'}} />
                      <span className="text-sm text-gray-600 dark:text-gray-400 flex-1">{item.label}</span>
                      <span className="font-bold text-gray-900 dark:text-white">{item.count}</span>
                    </div>
                  ))}
                </div>
                <div className="glass-card p-5">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4">Today's Stats</h3>
                  {[
                    { label:"Today's Bookings", value: ADMIN_STATS.todayBookings },
                    { label:'Active Routes', value: ADMIN_STATS.activeRoutes },
                    { label:'Operators', value: OPERATORS.length },
                  ].map(s => (
                    <div key={s.label} className="flex justify-between py-2 border-b dark:border-gray-700 last:border-0">
                      <span className="text-sm text-gray-500">{s.label}</span>
                      <span className="font-bold text-gray-900 dark:text-white">{s.value}</span>
                    </div>
                  ))}
                </div>
                <div className="glass-card p-5">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    {[
                      { label:'Add New Bus', action:()=>setAddBusModal(true), icon:'➕' },
                      { label:'Add Route', action:()=>setActiveTab('routes'), icon:'🗺️' },
                      { label:'View Reports', action:()=>setActiveTab('bookings'), icon:'📋' },
                    ].map(a => (
                      <button key={a.label} onClick={a.action}
                        className="w-full flex items-center gap-2 px-4 py-2.5 bg-gray-50 dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl text-sm text-gray-700 dark:text-gray-300 transition-colors">
                        <span>{a.icon}</span>{a.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent bookings */}
              <div className="glass-card p-5">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Recent Bookings</h3>
                {bookings.slice(0,5).map(b => (
                  <div key={b.id} className="flex items-center justify-between py-3 border-b dark:border-gray-700 last:border-0">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white text-sm">{b.from} → {b.to}</div>
                      <div className="text-xs text-gray-500">{b.id} · {formatShortDate(b.bookedOn)}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-orange-600 text-sm">{formatCurrency(b.totalAmount)}</span>
                      <span className={`badge ${getStatusColor(b.status)}`}>{b.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* BUS MANAGEMENT */}
          {activeTab === 'buses' && (
            <motion.div key="buses" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
              <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Bus Management ({filteredBuses.length})</h2>
                <div className="flex gap-3">
                  <input value={busSearch} onChange={e=>setBusSearch(e.target.value)} placeholder="Search buses..." className="input-base text-sm py-2 w-60" />
                  <button onClick={()=>setAddBusModal(true)} className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2">
                    ➕ Add Bus
                  </button>
                </div>
              </div>
              <div className="glass-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-700">
                        {['Bus Number','Operator','Route','Type','Departure','Seats','Price','Actions'].map(h=>(
                          <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                      {paginatedBuses.map(bus => (
                        <tr key={bus.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <td className="px-4 py-3 font-mono text-xs">{bus.busNumber}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span>{bus.operator.logo}</span>
                              <span className="font-medium text-gray-900 dark:text-white">{bus.operator.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-gray-600 dark:text-gray-400 whitespace-nowrap">{bus.from} → {bus.to}</td>
                          <td className="px-4 py-3"><span className="badge badge-blue text-xs">{bus.type}</span></td>
                          <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{bus.departure}</td>
                          <td className="px-4 py-3">
                            <span className={`font-medium ${bus.availableSeats < 5 ? 'text-red-500' : 'text-green-600'}`}>{bus.availableSeats}</span>
                            <span className="text-gray-400">/{bus.totalSeats}</span>
                          </td>
                          <td className="px-4 py-3 font-semibold text-orange-600">{formatCurrency(bus.price)}</td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <button onClick={()=>showToast('Edit functionality coming soon', 'info')} className="text-blue-500 hover:underline text-xs">Edit</button>
                              <button onClick={()=>showToast('Bus deactivated (mock)', 'warning')} className="text-red-500 hover:underline text-xs">Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <Pagination page={busPage} totalPages={busTotalPages} goTo={goBus} />
            </motion.div>
          )}

          {/* BOOKINGS */}
          {activeTab === 'bookings' && (
            <motion.div key="bookings" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
              <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">All Bookings ({filteredBookings.length})</h2>
                <input value={bookingSearch} onChange={e=>setBookingSearch(e.target.value)} placeholder="Search bookings..." className="input-base text-sm py-2 w-60" />
              </div>
              <div className="glass-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-700">
                        {['Booking ID','Route','Date','Passengers','Amount','Status','Payment','Booked On'].map(h=>(
                          <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                      {paginatedBookings.map(b => (
                        <tr key={b.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <td className="px-4 py-3 font-mono text-xs font-bold text-gray-700 dark:text-gray-300">{b.id}</td>
                          <td className="px-4 py-3 font-medium text-gray-900 dark:text-white whitespace-nowrap">{b.from} → {b.to}</td>
                          <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{formatShortDate(b.date)}</td>
                          <td className="px-4 py-3 text-gray-500">{b.passengers?.length || 1}</td>
                          <td className="px-4 py-3 font-semibold text-orange-600">{formatCurrency(b.totalAmount)}</td>
                          <td className="px-4 py-3"><span className={`badge ${getStatusColor(b.status)}`}>{b.status}</span></td>
                          <td className="px-4 py-3 text-gray-500 text-xs">{b.paymentMethod}</td>
                          <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{formatShortDate(b.bookedOn)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <Pagination page={bkPage} totalPages={bkTotalPages} goTo={goBk} />
            </motion.div>
          )}

          {/* USERS */}
          {activeTab === 'users' && (
            <motion.div key="users" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5">User Management</h2>
              <div className="glass-card p-6 text-center">
                <div className="text-5xl mb-4">👥</div>
                <p className="text-gray-500">User management panel — shows registered users, booking activity, and account controls.</p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  {[{l:'Total Users',v:ADMIN_STATS.totalUsers},{l:'Active Today',v:1240},{l:'New This Month',v:342},{l:'Premium Users',v:890}].map(s=>(
                    <div key={s.l} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">{s.v.toLocaleString()}</div>
                      <div className="text-sm text-gray-500">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ROUTES */}
          {activeTab === 'routes' && (
            <motion.div key="routes" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Route Management</h2>
                <button onClick={()=>showToast('Add Route form coming soon','info')} className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors">➕ Add Route</button>
              </div>
              <div className="glass-card p-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {from:'Mumbai',to:'Pune',buses:12,active:true},{from:'Bangalore',to:'Chennai',buses:8,active:true},
                    {from:'Delhi',to:'Jaipur',buses:10,active:true},{from:'Hyderabad',to:'Bangalore',buses:6,active:true},
                    {from:'Mumbai',to:'Goa',buses:9,active:true},{from:'Chennai',to:'Coimbatore',buses:7,active:false},
                  ].map((r,i) => (
                    <div key={i} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-white">{r.from} → {r.to}</div>
                        <div className="text-xs text-gray-500">{r.buses} buses on route</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${r.active?'bg-green-500':'bg-red-500'}`} />
                        <button onClick={()=>showToast('Route edit coming soon','info')} className="text-blue-500 text-xs hover:underline">Edit</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Add Bus Modal */}
      {addBusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-lg">
            <div className="flex justify-between mb-5">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Add New Bus</h3>
              <button onClick={()=>setAddBusModal(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[{l:'Bus Number',p:'KA01-AB1234'},{l:'Operator Name',p:'Operator'},{l:'From City',p:'Mumbai'},{l:'To City',p:'Pune'},{l:'Departure Time',p:'08:00'},{l:'Price (₹)',p:'500'}].map(f=>(
                <div key={f.l}>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">{f.l}</label>
                  <input placeholder={f.p} className="input-base text-sm" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Bus Type</label>
                <select className="input-base text-sm">
                  <option>AC Seater</option><option>Non-AC Seater</option><option>AC Sleeper</option><option>Volvo Multi-Axle</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Total Seats</label>
                <input type="number" placeholder="40" className="input-base text-sm" />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={()=>setAddBusModal(false)} className="flex-1 py-3 border border-gray-200 dark:border-gray-700 rounded-xl font-semibold text-gray-700 dark:text-gray-300">Cancel</button>
              <button onClick={()=>{showToast('Bus added successfully! (mock)','success');setAddBusModal(false)}} className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors">Add Bus</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
