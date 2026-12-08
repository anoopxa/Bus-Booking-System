import React from 'react'

export function SkeletonCard() {
  return (
    <div className="glass-card p-5 space-y-4">
      <div className="flex justify-between">
        <div className="skeleton h-5 w-32 rounded" />
        <div className="skeleton h-5 w-20 rounded" />
      </div>
      <div className="flex items-center gap-8">
        <div className="space-y-2">
          <div className="skeleton h-7 w-16 rounded" />
          <div className="skeleton h-4 w-24 rounded" />
        </div>
        <div className="flex-1 skeleton h-1 rounded" />
        <div className="space-y-2">
          <div className="skeleton h-7 w-16 rounded" />
          <div className="skeleton h-4 w-24 rounded" />
        </div>
        <div className="text-right space-y-2">
          <div className="skeleton h-7 w-20 rounded" />
          <div className="skeleton h-5 w-28 rounded" />
        </div>
      </div>
      <div className="flex gap-2">
        {[1,2,3,4].map(i => <div key={i} className="skeleton h-6 w-16 rounded-full" />)}
      </div>
    </div>
  )
}

export function SkeletonList({ count = 4 }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }, (_, i) => <SkeletonCard key={i} />)}
    </div>
  )
}

export function Skeleton({ className = '' }) {
  return <div className={`skeleton ${className}`} />
}
