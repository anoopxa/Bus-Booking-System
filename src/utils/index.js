// ─── Utility Functions ─────────────────────────────────────────────────────

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

export const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

export const formatShortDate = (dateStr) => {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

export const getToday = () => new Date().toISOString().split('T')[0]
export const getTomorrow = () => { const d = new Date(); d.setDate(d.getDate() + 1); return d.toISOString().split('T')[0] }

export const calcTax = (amount) => Math.round(amount * 0.09)

export const calcTotal = (baseAmount, tax, discount = 0) => baseAmount + tax - discount

export const applyPromo = (code, amount, OFFERS) => {
  const offer = OFFERS.find(o => o.code === code.toUpperCase())
  if (!offer) return { valid: false, message: 'Invalid promo code', discount: 0 }
  if (amount < offer.minAmount) return { valid: false, message: `Minimum booking amount ₹${offer.minAmount}`, discount: 0 }
  const discount = offer.type === 'percent' ? Math.round((offer.discount / 100) * amount) : offer.discount
  return { valid: true, message: `${offer.title} applied!`, discount, offer }
}

export const getStatusColor = (status) => {
  if (status === 'upcoming') return 'badge-blue'
  if (status === 'completed') return 'badge-green'
  if (status === 'cancelled') return 'badge-red'
  return 'badge-gray'
}

export const getRatingStars = (rating) => {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  return { full, half, empty: 5 - full - (half ? 1 : 0) }
}

export const generateQRPattern = (text) => {
  // Simple visual QR placeholder
  const size = 8
  return Array.from({ length: size }, (_, r) =>
    Array.from({ length: size }, (_, c) => {
      const seed = (text.charCodeAt((r * size + c) % text.length) + r + c) % 3
      return seed === 0
    })
  )
}
