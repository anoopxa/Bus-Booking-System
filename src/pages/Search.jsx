import React, { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import SearchForm from '../components/bus/SearchForm'
import BusCard from '../components/bus/BusCard'
import FilterPanel from '../components/bus/FilterPanel'
import SeatSelector from '../components/seat/SeatSelector'
import Pagination from '../components/ui/Pagination'
import Modal from '../components/ui/Modal'
import { SkeletonList } from '../components/ui/Skeleton'
import { useBusSearch, useFilters, usePagination } from '../hooks'
import { useApp } from '../context/AppContext'
import { formatDate } from '../utils'

export default function Search() {
  const [qp] = useSearchParams()
  const navigate = useNavigate()
  const { user, showToast } = useApp()
  const params = { from: qp.get('from'), to: qp.get('to'), date: qp.get('date'), passengers: qp.get('passengers') || 1 }
  const { loading, results } = useBusSearch(params)
  const { filters, updateFilter, resetFilters, filtered } = useFilters(results)
  const { page, totalPages, paginated, goTo } = usePagination(filtered, 8)
  const [selectedBus, setSelectedBus] = useState(null)
  const [seatModalOpen, setSeatModalOpen] = useState(false)
  const [selectedSeats, setSelectedSeats] = useState([])
  const [showFilters, setShowFilters] = useState(false)

  const handleViewSeats = (bus) => {
    setSelectedBus(bus)
    setSelectedSeats([])
    setSeatModalOpen(true)
  }

  const handleProceed = () => {
    if (!user) { showToast('Please login to continue booking', 'warning'); navigate('/login'); return }
    if (selectedSeats.length === 0) { showToast('Please select at least one seat', 'warning'); return }
    // Pass booking state via sessionStorage
    sessionStorage.setItem('bookingDraft', JSON.stringify({ bus: selectedBus, seats: selectedSeats, ...params }))
    navigate('/booking/passenger-info')
    setSeatModalOpen(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-16">
      {/* Search bar */}
      <div className="bg-white dark:bg-gray-800 shadow-sm py-4 sticky top-16 z-30">
        <div className="max-w-6xl mx-auto px-4">
          <SearchForm compact />
        </div>
      </div>

      {/* Route header */}
      {params.from && params.to && (
        <div className="max-w-6xl mx-auto px-4 py-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                {params.from} → {params.to}
              </h1>
              <p className="text-sm text-gray-500">{formatDate(params.date)} · {params.passengers} Passenger{params.passengers>1?'s':''}</p>
            </div>
            <button onClick={() => setShowFilters(v=>!v)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-xl text-sm font-medium">
              🔧 Filters {filtered.length !== results.length && `(${filtered.length}/${results.length})`}
            </button>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex gap-6">
          {/* Filter sidebar desktop */}
          <div className="hidden lg:block w-72 flex-shrink-0">
            <FilterPanel filters={filters} updateFilter={updateFilter} resetFilters={resetFilters} count={filtered.length} />
          </div>

          {/* Mobile filter drawer */}
          <AnimatePresence>
            {showFilters && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
                className="fixed inset-0 z-50 lg:hidden" onClick={() => setShowFilters(false)}>
                <div className="absolute inset-0 bg-black/50" />
                <motion.div initial={{x:'-100%'}} animate={{x:0}} exit={{x:'-100%'}}
                  className="absolute left-0 top-0 bottom-0 w-80 bg-white dark:bg-gray-800 overflow-y-auto p-4"
                  onClick={e => e.stopPropagation()}>
                  <button onClick={() => setShowFilters(false)} className="mb-4 float-right text-gray-500">✕</button>
                  <FilterPanel filters={filters} updateFilter={updateFilter} resetFilters={resetFilters} count={filtered.length} />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <SkeletonList count={5} />
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🚌</div>
                <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300">No buses found</h3>
                <p className="text-gray-500 mt-2">Try different filters or route</p>
                <button onClick={resetFilters} className="mt-4 px-5 py-2 bg-orange-500 text-white rounded-xl font-medium">Reset Filters</button>
              </div>
            ) : (
              <>
                <div className="text-sm text-gray-500 mb-4">{filtered.length} buses available</div>
                <div className="space-y-4">
                  {paginated.map(bus => <BusCard key={bus.id} bus={bus} onViewSeats={handleViewSeats} />)}
                </div>
                <Pagination page={page} totalPages={totalPages} goTo={goTo} />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Seat Selection Modal */}
      <Modal open={seatModalOpen} onClose={() => setSeatModalOpen(false)} title={`Select Seats — ${selectedBus?.operator?.name}`} size="lg">
        {selectedBus && (
          <div className="space-y-5">
            {/* Bus info summary */}
            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-4 flex flex-wrap gap-6 text-sm">
              <span>🚌 <strong>{selectedBus.type}</strong></span>
              <span>🕐 {selectedBus.departure} → {selectedBus.arrival}</span>
              <span>📍 {selectedBus.from} → {selectedBus.to}</span>
              <span>💺 {selectedBus.availableSeats} available</span>
            </div>

            <SeatSelector bus={selectedBus} selectedSeats={selectedSeats} onSeatsChange={setSelectedSeats} maxSeats={Number(params.passengers)} />

            <div className="flex gap-3 pt-2">
              <button onClick={() => setSeatModalOpen(false)} className="flex-1 py-3 border border-gray-200 dark:border-gray-700 rounded-xl font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                Cancel
              </button>
              <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}}
                onClick={handleProceed} disabled={selectedSeats.length === 0}
                className="flex-1 py-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-bold rounded-xl transition-colors">
                Proceed to Book ({selectedSeats.length} seat{selectedSeats.length!==1?'s':''})
              </motion.button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
