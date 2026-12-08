import React from 'react'

export default function Pagination({ page, totalPages, goTo }) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: Math.min(totalPages, 7) }, (_, i) => i + 1)

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button onClick={() => goTo(page - 1)} disabled={page === 1}
        className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-40 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors text-sm">
        ← Prev
      </button>
      {pages.map(p => (
        <button key={p} onClick={() => goTo(p)}
          className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors
            ${p === page ? 'bg-orange-500 text-white' : 'border border-gray-200 dark:border-gray-700 hover:bg-orange-50 dark:hover:bg-orange-900/20 text-gray-700 dark:text-gray-300'}`}>
          {p}
        </button>
      ))}
      {totalPages > 7 && <span className="text-gray-400">...</span>}
      <button onClick={() => goTo(page + 1)} disabled={page === totalPages}
        className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-40 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors text-sm">
        Next →
      </button>
    </div>
  )
}
