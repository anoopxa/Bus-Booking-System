import React from 'react'

export default function StarRating({ rating, size = 'sm', showNumber = true }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  const sz = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base'

  return (
    <span className={`inline-flex items-center gap-1 ${sz}`}>
      {Array.from({length: full}, (_,i) => <span key={`f${i}`} className="text-yellow-400">★</span>)}
      {half && <span className="text-yellow-400">☆</span>}
      {Array.from({length: empty}, (_,i) => <span key={`e${i}`} className="text-gray-300 dark:text-gray-600">★</span>)}
      {showNumber && <span className="text-gray-600 dark:text-gray-400 ml-1 font-medium">{rating.toFixed(1)}</span>}
    </span>
  )
}
