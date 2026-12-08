import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BUSES } from '../data'
import SeatSelector from '../components/seat/SeatSelector'
import StarRating from '../components/ui/StarRating'
import { formatCurrency, formatDate } from '../utils'
import { useApp } from '../context/AppContext'

const AMENITY_ICONS = { 'WiFi':'📶','Charging Point':'🔌','Blanket':'🛏️','Water Bottle':'💧','GPS Tracking':'🗺️','CCTV':'📷','Emergency Support':'🆘','Snacks':'🍿' }

export default function BusDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, showToast } = useApp()
  const bus = BUSES.find(b => b.id === id)
  const [selectedSeats, setSelectedSeats] = useState([])
  const [activeTab, setActiveTab] = useState('seats')

  if (!bus) return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center"><div className="text-5xl mb-4">🚌</div><h2 className="text-xl font-bold text-gray-700 dark:text-gray-300">Bus not found</h2>
        <button onClick={()=>navigate(-1)} className="mt-4 px-5 py-2 bg-orange-500 text-white rounded-xl">Go Back</button></div>
    </div>
  )

  const handleBook = () => {
    if (!user) { showToast('Please login to book', 'warning'); navigate('/login'); return }
    if (selectedSeats.length === 0) { showToast('Please select at least one seat', 'warning'); return }
    sessionStorage.setItem('bookingDraft', JSON.stringify({ bus, seats: selectedSeats, from: bus.from, to: bus.to, date: new Date(Date.now()+86400000).toISOString().split('T')[0], passengers: selectedSeats.length }))
    navigate('/booking/passenger-info')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-16">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm py-5 mb-6">
        <div className="max-w-6xl mx-auto px-4">
          <button onClick={()=>navigate(-1)} className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-orange-500 mb-4 text-sm">← Back to Results</button>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center justify-center text-3xl">{bus.operator.logo}</div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">{bus.operator.name}</h1>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <span>{bus.busNumber}</span>
                  <span className="badge badge-blue">{bus.type}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-orange-500">{formatCurrency(bus.price)}<span className="text-sm text-gray-400 font-normal"> /seat</span></div>
              <StarRating rating={bus.rating} size="sm" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        {/* Route info */}
        <div className="glass-card p-5 mb-6">
          <div className="flex items-center justify-center gap-6">
            <div className="text-center"><div className="text-3xl font-bold text-gray-900 dark:text-white">{bus.departure}</div><div className="text-sm text-gray-500">{bus.from}</div></div>
            <div className="flex-1 max-w-48 text-center">
              <div className="text-sm text-gray-400 mb-1">{bus.duration}</div>
              <div className="flex items-center gap-2"><div className="h-px flex-1 bg-gray-200 dark:bg-gray-600" /><span className="text-lg">🚌</span><div className="h-px flex-1 bg-gray-200 dark:bg-gray-600" /></div>
              {bus.liveTracking && <div className="text-xs text-green-600 mt-1">● Live Tracking</div>}
            </div>
            <div className="text-center"><div className="text-3xl font-bold text-gray-900 dark:text-white">{bus.arrival}</div><div className="text-sm text-gray-500">{bus.to}</div></div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white dark:bg-gray-800 p-1.5 rounded-2xl shadow-sm overflow-x-auto">
          {[{id:'seats',label:'🪑 Seats'},{id:'amenities',label:'⭐ Amenities'},{id:'points',label:'📍 Boarding/Dropping'},{id:'reviews',label:'💬 Reviews'}].map(t=>(
            <button key={t.id} onClick={()=>setActiveTab(t.id)}
              className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeTab===t.id?'bg-orange-500 text-white':'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {activeTab==='seats' && <SeatSelector bus={bus} selectedSeats={selectedSeats} onSeatsChange={setSelectedSeats} />}
            {activeTab==='amenities' && (
              <div className="glass-card p-6">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Amenities & Facilities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {bus.amenities.map(a => (
                    <div key={a} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                      <span className="text-2xl">{AMENITY_ICONS[a]||'✅'}</span>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab==='points' && (
              <div className="glass-card p-6 space-y-6">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><span className="text-orange-500">📍</span> Boarding Points</h3>
                  {bus.boardingPoints.map(bp=>(
                    <div key={bp.id} className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl mb-2">
                      <div className="font-medium text-gray-900 dark:text-white text-sm">{bp.name}</div>
                      <span className="badge badge-orange">{bp.time}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><span className="text-green-500">🎯</span> Dropping Points</h3>
                  {bus.droppingPoints.map(dp=>(
                    <div key={dp.id} className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-xl mb-2">
                      <div className="font-medium text-gray-900 dark:text-white text-sm">{dp.name}</div>
                      <span className="badge badge-green">{dp.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab==='reviews' && (
              <div className="glass-card p-6">
                <div className="flex items-center gap-6 mb-6">
                  <div className="text-center"><div className="text-5xl font-bold text-orange-500">{bus.rating}</div><StarRating rating={bus.rating} size="lg" showNumber={false}/><div className="text-xs text-gray-500 mt-1">{bus.reviews} reviews</div></div>
                  <div className="flex-1 space-y-2">
                    {[5,4,3,2,1].map(n=>(
                      <div key={n} className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 w-4">{n}★</span>
                        <div className="flex-1 h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-400 rounded-full" style={{width:`${n===5?60:n===4?25:n===3?10:3}%`}} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  {[{name:'Rahul K.',text:'Very comfortable journey. Bus was clean and on time. AC worked perfectly.',rating:5},{name:'Priya S.',text:'Good experience overall. Charging point was helpful. Will book again.',rating:4},{name:'Amit R.',text:'Bus was slightly late but the journey itself was comfortable.',rating:4}].map((r,i)=>(
                    <div key={i} className="border-b dark:border-gray-700 pb-4 last:border-0">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">{r.name[0]}</div>
                        <div><div className="text-sm font-medium text-gray-900 dark:text-white">{r.name}</div><StarRating rating={r.rating} size="sm" showNumber={false}/></div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{r.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Booking sidebar */}
          <div className="glass-card p-5 h-fit sticky top-24">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">Booking Summary</div>
            <div className="space-y-3 text-sm mb-5">
              <div className="flex justify-between"><span className="text-gray-500">Route</span><span className="font-medium dark:text-white">{bus.from} → {bus.to}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Duration</span><span className="font-medium dark:text-white">{bus.duration}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Seats Available</span><span className={`font-medium ${bus.availableSeats<5?'text-red-500':'text-green-600'}`}>{bus.availableSeats}</span></div>
              {selectedSeats.length>0 && <>
                <div className="flex justify-between"><span className="text-gray-500">Selected</span><span className="font-medium dark:text-white">{selectedSeats.map(s=>s.number).join(', ')}</span></div>
                <div className="border-t pt-3 dark:border-gray-700 flex justify-between"><span className="font-semibold dark:text-white">Total</span><span className="font-bold text-orange-500 text-lg">{formatCurrency(selectedSeats.reduce((s,seat)=>s+seat.price,0))}</span></div>
              </>}
            </div>
            <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={handleBook}
              disabled={selectedSeats.length===0}
              className="w-full py-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-bold rounded-xl transition-colors">
              {selectedSeats.length>0?`Book ${selectedSeats.length} Seat${selectedSeats.length>1?'s':''}` : 'Select Seats to Book'}
            </motion.button>
            <p className="text-xs text-gray-400 text-center mt-3">🔒 Secure booking · Free cancellation</p>
          </div>
        </div>
      </div>
    </div>
  )
}
