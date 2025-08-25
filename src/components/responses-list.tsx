'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'

interface SurveyResponse {
  id: string
  response: string
  createdAt: string
}

export function ResponsesList() {
  const [responses, setResponses] = useState<SurveyResponse[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchResponses()
  }, [])

  const fetchResponses = async () => {
    try {
      const secretCode = process.env.NEXT_PUBLIC_SECRET_CODE || 'fitaa2024'
      const res = await fetch(`/api/responses?code=${secretCode}`)
      if (res.ok) {
        const data = await res.json()
        setResponses(data.responses)
      } else if (res.status === 401) {
        setError('Authentication required')
      } else {
        setError('Failed to fetch responses')
      }
    } catch (error) {
      setError('Error loading responses')
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
        <p className="text-white/80 text-lg">Loading responses...</p>
      </div>
    )
  }

  if (error) {
    return (
      <Card className="border-0 bg-red-500/20 backdrop-blur-sm">
        <CardContent className="pt-8 pb-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <p className="text-red-300 text-lg font-medium">{error}</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (responses.length === 0) {
    return (
      <Card className="border-0 bg-white/10 backdrop-blur-sm">
        <CardContent className="pt-12 pb-12">
          <div className="text-center">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">No Responses Yet</h3>
            <p className="text-white/70 text-lg leading-relaxed">
              Be the first to share your thoughts and help me understand myself better!
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {responses.map((response, index) => (
        <Card key={response.id} className="border-0 bg-white/10 backdrop-blur-sm hover:bg-white/15 transition-all duration-300 transform hover:scale-[1.01]">
          <CardContent className="pt-8 pb-8">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">{index + 1}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-lg leading-relaxed mb-4">
                  "{response.response}"
                </p>
                <div className="flex items-center space-x-2 text-white/50 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>
                    {new Date(response.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
