import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import StarRating from '../ui/StarRating'
import { formatCurrency } from '../../utils'

const AMENITY_ICONS = {
  'WiFi':'📶','Charging Point':'🔌','Blanket':'🛏️','Water Bottle':'💧',
  'GPS Tracking':'🗺️','CCTV':'📷','Emergency Support':'🆘','Snacks':'🍿'
}

export default function BusCard({ bus, onViewSeats }) {
  const [expanded, setExpanded] = useState(false)
  const navigate = useNavigate()

  const typeColor = {
    'AC Seater':'badge-blue','Non-AC Seater':'badge-gray',
    'AC Sleeper':'badge-orange','Volvo Multi-Axle':'badge-green','Semi Sleeper':'badge-gray'
  }

  return (
    <motion.div
      initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
      className="glass-card p-5 hover:shadow-xl transition-all duration-300"
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-5">
        {/* Operator + Name */}
        <div className="lg:w-44 flex-shrink-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">{bus.operator.logo}</span>
            <div>
              <div className="font-semibold text-gray-900 dark:text-white text-sm leading-tight">{bus.operator.name}</div>
              <div className="text-xs text-gray-500">{bus.busNumber}</div>
            </div>
          </div>
          <div><span className={`badge ${typeColor[bus.type] || 'badge-gray'} text-xs`}>{bus.type}</span></div>
        </div>

        {/* Route & timing */}
        <div className="flex-1 flex items-center gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{bus.departure}</div>
            <div className="text-xs text-gray-500 mt-0.5">{bus.from}</div>
          </div>
          <div className="flex-1 flex flex-col items-center gap-1">
            <div className="text-xs text-gray-400">{bus.duration}</div>
            <div className="w-full flex items-center gap-1">
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-600" />
              <span className="text-gray-400 text-xs">🚌</span>
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-600" />
            </div>
            {bus.liveTracking && <div className="text-xs text-green-600 font-medium">● Live Tracking</div>}
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{bus.arrival}</div>
            <div className="text-xs text-gray-500 mt-0.5">{bus.to}</div>
          </div>
        </div>

        {/* Rating + Seats */}
        <div className="lg:w-32 text-center">
          <StarRating rating={bus.rating} size="sm" />
          <div className="text-xs text-gray-500 mt-0.5">{bus.reviews} reviews</div>
          <div className={`text-xs mt-1 font-medium ${bus.availableSeats < 10 ? 'text-red-500' : 'text-green-600'}`}>
            {bus.availableSeats} seats left
          </div>
        </div>

        {/* Price + CTA */}
        <div className="lg:w-40 flex flex-col items-end gap-2">
          <div>
            <div className="text-2xl font-bold text-orange-500">{formatCurrency(bus.price)}</div>
            <div className="text-xs text-gray-500 text-right">per seat</div>
          </div>
          <motion.button
            whileHover={{scale:1.03}} whileTap={{scale:0.97}}
            onClick={() => onViewSeats ? onViewSeats(bus) : navigate(`/bus/${bus.id}`)}
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold rounded-xl transition-colors shadow-md w-full">
            View Seats →
          </motion.button>
          <button onClick={() => setExpanded(v => !v)}
            className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
            {expanded ? 'Hide details ▲' : 'More details ▼'}
          </button>
        </div>
      </div>

      {/* Expanded details */}
      {expanded && (
        <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}
          className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Amenities */}
          <div>
            <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Amenities</div>
            <div className="flex flex-wrap gap-2">
              {bus.amenities.map(a => (
                <span key={a} className="flex items-center gap-1 text-xs bg-gray-50 dark:bg-gray-700 rounded-lg px-2 py-1">
                  {AMENITY_ICONS[a] || '✅'} {a}
                </span>
              ))}
            </div>
          </div>
          {/* Boarding */}
          <div>
            <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Boarding Points</div>
            {bus.boardingPoints.map(bp => (
              <div key={bp.id} className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-2 mb-1">
                <span className="text-orange-500">📍</span>{bp.name} — <strong>{bp.time}</strong>
              </div>
            ))}
          </div>
          {/* Dropping */}
          <div>
            <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Dropping Points</div>
            {bus.droppingPoints.map(dp => (
              <div key={dp.id} className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-2 mb-1">
                <span className="text-green-500">🎯</span>{dp.name} — <strong>{dp.time}</strong>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
