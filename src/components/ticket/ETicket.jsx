import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { formatDate, formatCurrency, generateQRPattern } from '../../utils'

export default function ETicket({ booking }) {
  const ticketRef = useRef()
  const qr = generateQRPattern(booking.id)

  const handleDownload = () => {
    // Simple print-based "download" for frontend-only
    window.print()
  }

  return (
    <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} className="max-w-2xl mx-auto">
      {/* Ticket */}
      <div ref={ticketRef} className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-700">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🚌</span>
              <span className="font-display text-2xl font-bold">BusGo</span>
            </div>
            <div className="text-right">
              <div className="text-xs opacity-80 uppercase tracking-wide">Booking ID</div>
              <div className="font-mono text-xl font-bold">{booking.id}</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div>
              <div className="text-3xl font-bold">{booking.departure || booking.departureTime}</div>
              <div className="text-sm opacity-80">{booking.from}</div>
            </div>
            <div className="flex-1 text-center">
              <div className="text-sm opacity-80">{booking.duration}</div>
              <div className="flex items-center gap-2 my-1">
                <div className="h-px flex-1 bg-white/50" />
                <span>🚌</span>
                <div className="h-px flex-1 bg-white/50" />
              </div>
              <div className="text-xs opacity-70">{formatDate(booking.date)}</div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{booking.arrival || booking.arrivalTime}</div>
              <div className="text-sm opacity-80">{booking.to}</div>
            </div>
          </div>
        </div>

        {/* Dotted separator */}
        <div className="flex items-center">
          <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-900 -ml-3" />
          <div className="flex-1 border-t-2 border-dashed border-gray-200 dark:border-gray-700" />
          <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-900 -mr-3" />
        </div>

        {/* Body */}
        <div className="p-6 grid grid-cols-2 gap-6">
          {/* Passenger details */}
          <div className="space-y-4">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Passenger Details</div>
            {booking.passengers?.map((p, i) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-3">
                <div className="font-semibold text-gray-900 dark:text-white">{p.name}</div>
                <div className="text-xs text-gray-500">{p.gender} · Age {p.age}</div>
                <div className="text-xs text-orange-600 font-bold mt-1">Seat: {p.seat}</div>
              </div>
            ))}
          </div>

          {/* Trip info + QR */}
          <div className="space-y-3">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Trip Details</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Operator</span><span className="font-medium text-gray-900 dark:text-white">{booking.operator}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Bus Type</span><span className="font-medium text-gray-900 dark:text-white">{booking.busType}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Boarding</span><span className="font-medium text-gray-900 dark:text-white text-xs text-right">{booking.boardingPoint}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Dropping</span><span className="font-medium text-gray-900 dark:text-white text-xs text-right">{booking.droppingPoint}</span></div>
              <div className="flex justify-between border-t pt-2 dark:border-gray-700"><span className="font-semibold text-gray-700 dark:text-gray-300">Total Paid</span><span className="font-bold text-orange-600">{formatCurrency(booking.totalAmount)}</span></div>
            </div>

            {/* QR Code */}
            <div className="mt-3 flex flex-col items-center">
              <div className="p-2 bg-white rounded-xl border-2 border-orange-200">
                <div className="grid gap-0.5" style={{gridTemplateColumns:`repeat(${qr[0]?.length || 8}, 1fr)`}}>
                  {qr.map((row, ri) => row.map((cell, ci) => (
                    <div key={`${ri}-${ci}`} className={`w-3 h-3 ${cell ? 'bg-gray-900' : 'bg-white'}`} />
                  )))}
                </div>
              </div>
              <div className="text-xs text-gray-400 mt-1">Scan to verify</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-gray-700 px-6 py-4 flex items-center justify-between">
          <div className="text-xs text-gray-500">Booked on {formatDate(booking.bookedOn)}</div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-xs text-green-600 font-semibold uppercase">Confirmed</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-5">
        <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}}
          onClick={handleDownload}
          className="flex-1 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
          📥 Download Ticket
        </motion.button>
        <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}}
          onClick={() => navigator.share?.({ title:`BusGo Ticket ${booking.id}`, text:`My trip from ${booking.from} to ${booking.to}` }).catch(()=>{})}
          className="px-5 py-3 border border-gray-200 dark:border-gray-700 rounded-xl font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2">
          📤 Share
        </motion.button>
      </div>
    </motion.div>
  )
}
