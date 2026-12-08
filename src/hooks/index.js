import { useState, useEffect, useMemo, useCallback } from 'react'
import { BUSES } from '../data'

// ─── useLocalStorage ────────────────────────────────────────────────────────
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try { const item = localStorage.getItem(key); return item ? JSON.parse(item) : initialValue }
    catch { return initialValue }
  })
  const setItem = (val) => {
    try { const v = typeof val === 'function' ? val(value) : val; setValue(v); localStorage.setItem(key, JSON.stringify(v)) }
    catch {}
  }
  return [value, setItem]
}

// ─── useBusSearch ────────────────────────────────────────────────────────────
export function useBusSearch(params) {
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState([])

  useEffect(() => {
    if (!params) return
    setLoading(true)
    // Simulate API call with mock filter
    const timer = setTimeout(() => {
      const { from, to } = params
      // Filter buses matching route or generate route-specific results
      let filtered = BUSES.filter(b =>
        (b.from.toLowerCase() === from?.toLowerCase() && b.to.toLowerCase() === to?.toLowerCase()) ||
        (from && b.from.toLowerCase().includes(from.toLowerCase())) ||
        true // Always show results for demo
      ).slice(0, 20)
      // Apply route info to results
      filtered = filtered.map(b => ({ ...b, from: from || b.from, to: to || b.to }))
      setResults(filtered)
      setLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [params?.from, params?.to, params?.date])

  return { loading, results }
}

// ─── useFilters ─────────────────────────────────────────────────────────────
export function useFilters(buses) {
  const [filters, setFilters] = useState({
    priceRange: [0, 3000],
    busTypes: [],
    departureTimes: [],
    ratings: 0,
    sortBy: 'price_asc',
  })

  const updateFilter = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }, [])

  const resetFilters = () => setFilters({ priceRange:[0,3000], busTypes:[], departureTimes:[], ratings:0, sortBy:'price_asc' })

  const filtered = useMemo(() => {
    let result = [...buses]
    // Price
    result = result.filter(b => b.price >= filters.priceRange[0] && b.price <= filters.priceRange[1])
    // Bus type
    if (filters.busTypes.length > 0) result = result.filter(b => filters.busTypes.includes(b.type))
    // Rating
    if (filters.ratings > 0) result = result.filter(b => b.rating >= filters.ratings)
    // Departure time
    if (filters.departureTimes.length > 0) {
      result = result.filter(b => {
        const h = parseInt(b.departure.split(':')[0])
        return filters.departureTimes.some(slot => {
          if (slot === 'morning') return h >= 6 && h < 12
          if (slot === 'afternoon') return h >= 12 && h < 18
          if (slot === 'evening') return h >= 18 && h < 22
          if (slot === 'night') return h >= 22 || h < 6
          return false
        })
      })
    }
    // Sort
    switch (filters.sortBy) {
      case 'price_asc': result.sort((a,b) => a.price - b.price); break
      case 'price_desc': result.sort((a,b) => b.price - a.price); break
      case 'duration': result.sort((a,b) => a.durationMinutes - b.durationMinutes); break
      case 'departure': result.sort((a,b) => a.departure.localeCompare(b.departure)); break
      case 'arrival': result.sort((a,b) => a.arrival.localeCompare(b.arrival)); break
      case 'rating': result.sort((a,b) => b.rating - a.rating); break
    }
    return result
  }, [buses, filters])

  return { filters, updateFilter, resetFilters, filtered }
}

// ─── usePagination ──────────────────────────────────────────────────────────
export function usePagination(items, perPage = 10) {
  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(items.length / perPage)
  const paginated = items.slice((page - 1) * perPage, page * perPage)
  const goTo = (p) => setPage(Math.max(1, Math.min(p, totalPages)))
  return { page, totalPages, paginated, goTo }
}

// ─── useForm ────────────────────────────────────────────────────────────────
export function useForm(initialValues, validations = {}) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const set = (name, value) => {
    setValues(prev => ({ ...prev, [name]: value }))
    if (errors[name]) validate({ ...values, [name]: value })
  }

  const touch = (name) => setTouched(prev => ({ ...prev, [name]: true }))

  const validate = (vals = values) => {
    const newErrors = {}
    Object.entries(validations).forEach(([field, rules]) => {
      const v = vals[field]
      if (rules.required && !v) newErrors[field] = `${field} is required`
      else if (rules.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) newErrors[field] = 'Invalid email address'
      else if (rules.phone && !/^[6-9]\d{9}$/.test(v)) newErrors[field] = 'Invalid phone number'
      else if (rules.minLength && v?.length < rules.minLength) newErrors[field] = `Minimum ${rules.minLength} characters`
      else if (rules.min && Number(v) < rules.min) newErrors[field] = `Minimum value is ${rules.min}`
      else if (rules.max && Number(v) > rules.max) newErrors[field] = `Maximum value is ${rules.max}`
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    set(name, value)
  }

  const handleBlur = (e) => touch(e.target.name)

  const reset = () => { setValues(initialValues); setErrors({}); setTouched({}) }

  return { values, errors, touched, set, touch, validate, handleChange, handleBlur, reset }
}
