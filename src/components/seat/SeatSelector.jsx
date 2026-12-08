import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { formatCurrency } from '../../utils'

export default function SeatSelector({ bus, selectedSeats, onSeatsChange, maxSeats = 6 }) {
  const { seats } = bus

  const handleSeat = (seat) => {
    if (seat.status === 'booked') return
    const isSelected = selectedSeats.find(s => s.id === seat.id)
    if (isSelected) {
      onSeatsChange(selectedSeats.filter(s => s.id !== seat.id))
    } else {
      if (selectedSeats.length >= maxSeats) return
      onSeatsChange([...selectedSeats, seat])
    }
  }

  const getSeatClass = (seat) => {
    if (seat.status === 'booked') return 'seat seat-booked'
    if (selectedSeats.find(s => s.id === seat.id)) return 'seat seat-selected'
    if (seat.isFemale) return 'seat seat-female'
    return 'seat seat-available'
  }

  // Layout: rows of 4 seats (2 + aisle + 2), last row 5
  const rows = []
  const seatsArr = seats || []
  for (let i = 0; i < seatsArr.length; i += 4) {
    rows.push(seatsArr.slice(i, i + 4))
  }

  const totalPrice = selectedSeats.reduce((sum, s) => sum + s.price, 0)

  return (
    <div className="space-y-6">
      {/* Legend */}
      <div className="flex flex-wrap gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl">
        {[
          { cls:'seat seat-available w-8 h-8', label:'Available' },
          { cls:'seat seat-selected w-8 h-8', label:'Selected' },
          { cls:'seat seat-booked w-8 h-8', label:'Booked' },
          { cls:'seat seat-female w-8 h-8', label:'Ladies Only' },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-2">
            <div className={item.cls} />
            <span className="text-xs text-gray-600 dark:text-gray-400">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Bus layout */}
      <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-5">
        {/* Driver */}
        <div className="flex justify-end mb-4">
          <div className="seat seat-driver w-10 h-10 text-lg" title="Driver">🚗</div>
        </div>

        {/* Seats grid */}
        <div className="space-y-2">
          {rows.map((row, ri) => (
            <div key={ri} className="flex items-center gap-2">
              <span className="text-xs text-gray-400 w-5 text-center">{ri + 1}</span>
              <div className="flex gap-2">
                {row.slice(0, 2).map(seat => (
                  <motion.button
                    key={seat.id}
                    type="button"
                    whileHover={seat.status !== 'booked' ? { scale: 1.1 } : {}}
                    whileTap={seat.status !== 'booked' ? { scale: 0.95 } : {}}
                    onClick={() => handleSeat(seat)}
                    className={getSeatClass(seat)}
                    title={`Seat ${seat.number} — ${formatCurrency(seat.price)}`}
                  >
                    {seat.number}
                  </motion.button>
                ))}
              </div>
              {/* Aisle */}
              <div className="w-6" />
              <div className="flex gap-2">
                {row.slice(2, 4).map(seat => (
                  <motion.button
                    key={seat.id}
                    type="button"
                    whileHover={seat.status !== 'booked' ? { scale: 1.1 } : {}}
                    whileTap={seat.status !== 'booked' ? { scale: 0.95 } : {}}
                    onClick={() => handleSeat(seat)}
                    className={getSeatClass(seat)}
                    title={`Seat ${seat.number} — ${formatCurrency(seat.price)}`}
                  >
                    {seat.number}
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selection summary */}
      {selectedSeats.length > 0 && (
        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}}
          className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-orange-800 dark:text-orange-300">
                {selectedSeats.length} Seat{selectedSeats.length > 1 ? 's' : ''} Selected
              </div>
              <div className="text-sm text-orange-600 dark:text-orange-400 mt-1">
                Seats: {selectedSeats.map(s => s.number).join(', ')}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-orange-600">Total Fare</div>
              <div className="text-xl font-bold text-orange-700 dark:text-orange-400">{formatCurrency(totalPrice)}</div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
