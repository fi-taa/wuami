'use client'

import { useEffect, useState } from 'react'

export function ResponseCounter() {
  const [count, setCount] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchCount()
    
    // Refresh count every 30 seconds
    const interval = setInterval(fetchCount, 30000)
    
    return () => clearInterval(interval)
  }, [])

  const fetchCount = async () => {
    try {
      const res = await fetch('/api/count')
      if (res.ok) {
        const data = await res.json()
        setCount(data.count)
      }
    } catch (error) {
      console.error('Error fetching count:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
        <div className="w-3 h-3 bg-white/60 rounded-full animate-pulse mr-2"></div>
        <span className="text-white/80 text-sm">Loading...</span>
      </div>
    )
  }

  return (
    <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
      <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
      <span className="text-white/80 text-sm">
        Survey • {count !== null ? `${count} Response${count !== 1 ? 's' : ''}` : '0 Responses'}
      </span>
    </div>
  )
}
