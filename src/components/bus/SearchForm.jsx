import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CITIES } from '../../data'
import { getToday, getTomorrow } from '../../utils'
import { useApp } from '../../context/AppContext'

export default function SearchForm({ compact = false }) {
  const { setSearchParams, showToast } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ from:'', to:'', date: getTomorrow(), returnDate:'', passengers:1, tripType:'one-way' })
  const [fromSuggest, setFromSuggest] = useState([])
  const [toSuggest, setToSuggest] = useState([])

  const suggest = (val) => CITIES.filter(c => c.toLowerCase().includes(val.toLowerCase())).slice(0,6)

  const set = (k, v) => setForm(p => ({...p, [k]: v}))

  const handleSwap = () => setForm(p => ({...p, from: p.to, to: p.from}))

  const handleSearch = (e) => {
    e.preventDefault()
    if (!form.from || !form.to) { showToast('Please select From and To cities', 'error'); return }
    if (form.from === form.to) { showToast('From and To cities cannot be the same', 'error'); return }
    setSearchParams({ ...form })
    navigate(`/search?from=${encodeURIComponent(form.from)}&to=${encodeURIComponent(form.to)}&date=${form.date}&passengers=${form.passengers}`)
  }

  return (
    <form onSubmit={handleSearch} className={`${compact ? '' : 'bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6'}`}>
      {!compact && (
        <div className="flex gap-4 mb-5">
          {['one-way','round-trip'].map(t => (
            <button type="button" key={t} onClick={() => set('tripType', t)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${form.tripType === t ? 'bg-orange-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
              {t === 'one-way' ? '→ One Way' : '⇄ Round Trip'}
            </button>
          ))}
        </div>
      )}

      <div className={`grid ${compact ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'}`}>
        {/* From */}
        <div className="relative">
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">From</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-500">📍</span>
            <input value={form.from} onChange={e => { set('from', e.target.value); setFromSuggest(suggest(e.target.value)) }}
              onBlur={() => setTimeout(() => setFromSuggest([]), 200)}
              placeholder="Departure City" required
              className="input-base pl-9 text-sm" />
          </div>
          {fromSuggest.length > 0 && (
            <div className="absolute top-full left-0 right-0 z-20 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700 mt-1 overflow-hidden">
              {fromSuggest.map(c => (
                <button type="button" key={c} onMouseDown={() => { set('from', c); setFromSuggest([]) }}
                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-orange-50 dark:hover:bg-orange-900/20 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  🏙️ {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Swap + To */}
        <div className="relative">
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">To</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-500">🎯</span>
            <input value={form.to} onChange={e => { set('to', e.target.value); setToSuggest(suggest(e.target.value)) }}
              onBlur={() => setTimeout(() => setToSuggest([]), 200)}
              placeholder="Destination City" required
              className="input-base pl-9 text-sm" />
            <button type="button" onClick={handleSwap}
              className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-orange-600 transition-colors z-10 text-xs font-bold hidden sm:flex">
              ⇄
            </button>
          </div>
          {toSuggest.length > 0 && (
            <div className="absolute top-full left-0 right-0 z-20 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700 mt-1 overflow-hidden">
              {toSuggest.map(c => (
                <button type="button" key={c} onMouseDown={() => { set('to', c); setToSuggest([]) }}
                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-orange-50 dark:hover:bg-orange-900/20 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  🏙️ {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Date */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">Journey Date</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-500">📅</span>
            <input type="date" value={form.date} min={getToday()} onChange={e => set('date', e.target.value)}
              required className="input-base pl-9 text-sm" />
          </div>
        </div>

        {/* Passengers */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">Passengers</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-500">👤</span>
            <select value={form.passengers} onChange={e => set('passengers', Number(e.target.value))}
              className="input-base pl-9 text-sm">
              {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Passenger{n>1?'s':''}</option>)}
            </select>
          </div>
        </div>

        {/* Search button */}
        <div className={compact ? '' : 'sm:col-span-2 lg:col-span-4'}>
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide opacity-0">Search</label>
          <motion.button type="submit" whileHover={{scale:1.02}} whileTap={{scale:0.98}}
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-sm flex items-center justify-center gap-2">
            🔍 Search Buses
          </motion.button>
        </div>
      </div>
    </form>
  )
}
