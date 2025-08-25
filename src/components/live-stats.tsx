'use client'

import { useEffect, useState } from 'react'

export function LiveStats() {
  const [stats, setStats] = useState({
    count: 0,
    todayCount: 0,
    totalCharacters: 0
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchStats()
    
    // Refresh stats every 30 seconds
    const interval = setInterval(fetchStats, 30000)
    
    return () => clearInterval(interval)
  }, [])

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats')
      if (res.ok) {
        const data = await res.json()
        setStats(data)
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="text-center">
            <div className="w-16 h-8 bg-white/10 rounded-lg mx-auto mb-2 animate-pulse"></div>
            <div className="w-20 h-4 bg-white/10 rounded mx-auto animate-pulse"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="text-center group">
        <div className="text-3xl font-bold text-yellow-300 mb-1 group-hover:scale-110 transition-transform duration-200">
          {stats.count}
        </div>
        <div className="text-white/60 text-sm">Total Responses</div>
      </div>
      
      <div className="text-center group">
        <div className="text-3xl font-bold text-blue-300 mb-1 group-hover:scale-110 transition-transform duration-200">
          {stats.todayCount}
        </div>
        <div className="text-white/60 text-sm">Today</div>
      </div>
      
      <div className="text-center group">
        <div className="text-3xl font-bold text-purple-300 mb-1 group-hover:scale-110 transition-transform duration-200">
          {stats.totalCharacters > 1000 ? `${Math.round(stats.totalCharacters / 1000)}k` : stats.totalCharacters}
        </div>
        <div className="text-white/60 text-sm">Characters</div>
      </div>
    </div>
  )
}
