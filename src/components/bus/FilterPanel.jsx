import React from 'react'
import { BUS_TYPES } from '../../data'
import { formatCurrency } from '../../utils'

const SORT_OPTIONS = [
  { value:'price_asc', label:'Lowest Price' },
  { value:'price_desc', label:'Highest Price' },
  { value:'duration', label:'Fastest Journey' },
  { value:'departure', label:'Departure Time' },
  { value:'arrival', label:'Arrival Time' },
  { value:'rating', label:'Best Rating' },
]
const DEP_SLOTS = [
  { value:'morning', label:'Morning', sub:'6AM–12PM', icon:'🌅' },
  { value:'afternoon', label:'Afternoon', sub:'12PM–6PM', icon:'☀️' },
  { value:'evening', label:'Evening', sub:'6PM–10PM', icon:'🌆' },
  { value:'night', label:'Night', sub:'10PM–6AM', icon:'🌙' },
]

export default function FilterPanel({ filters, updateFilter, resetFilters, count }) {
  const toggleArr = (key, val) => {
    const arr = filters[key]
    updateFilter(key, arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val])
  }

  return (
    <div className="glass-card p-5 space-y-6 sticky top-24">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-gray-900 dark:text-white">Filters</h3>
        <button onClick={resetFilters} className="text-xs text-orange-500 hover:underline font-medium">Reset All</button>
      </div>
      <div className="text-sm text-gray-500">{count} buses found</div>

      {/* Sort */}
      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Sort By</div>
        <select value={filters.sortBy} onChange={e => updateFilter('sortBy', e.target.value)}
          className="input-base text-sm py-2">
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Price Range</div>
        <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-2">
          <span>{formatCurrency(filters.priceRange[0])}</span>
          <span>{formatCurrency(filters.priceRange[1])}</span>
        </div>
        <input type="range" min="0" max="3000" step="50" value={filters.priceRange[1]}
          onChange={e => updateFilter('priceRange', [0, Number(e.target.value)])}
          className="w-full accent-orange-500" />
      </div>

      {/* Bus Types */}
      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Bus Type</div>
        <div className="space-y-2">
          {BUS_TYPES.map(t => (
            <label key={t} className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" checked={filters.busTypes.includes(t)}
                onChange={() => toggleArr('busTypes', t)}
                className="accent-orange-500 w-4 h-4 rounded" />
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-orange-500 transition-colors">{t}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Departure Time */}
      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Departure Time</div>
        <div className="grid grid-cols-2 gap-2">
          {DEP_SLOTS.map(s => (
            <button key={s.value} type="button" onClick={() => toggleArr('departureTimes', s.value)}
              className={`p-2 rounded-xl border text-center transition-all text-xs
                ${filters.departureTimes.includes(s.value)
                  ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400'
                  : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-orange-300'}`}>
              <div className="text-base">{s.icon}</div>
              <div className="font-medium">{s.label}</div>
              <div className="text-gray-400" style={{fontSize:'10px'}}>{s.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Minimum Rating</div>
        <div className="flex gap-2">
          {[0,3,3.5,4,4.5].map(r => (
            <button key={r} onClick={() => updateFilter('ratings', r)}
              className={`px-2 py-1 rounded-lg text-xs border transition-colors
                ${filters.ratings === r ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-700' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-orange-300'}`}>
              {r === 0 ? 'Any' : `${r}★+`}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
