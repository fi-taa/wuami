'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SurveyForm } from '@/components/survey-form'
import { ResponseCounter } from '@/components/response-counter'
import { LiveStats } from '@/components/live-stats'

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0)

  const handleResponseSubmitted = () => {
    // Trigger refresh of both counter and stats
    setRefreshKey(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-pink-500/20 rounded-full blur-2xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6">
        <div className="text-2xl font-bold text-white">WUAMI</div>
        <div className="hidden md:flex space-x-8 text-white/80">
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <ResponseCounter key={refreshKey} />
              
              <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                  WHO AM I
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                  FOR YOU?
                </span>
              </h1>
              
              <div className="space-y-4 max-w-lg">
                <p className="text-xl text-white/90 leading-relaxed">
                  I really need your help to understand how I'm perceived by others. 
                  This survey has been sent to <span className="text-yellow-300 font-semibold">more than 100 people</span>, and every response matters.
                </p>
                <p className="text-lg text-white/70">
                  Your honest thoughts will help me grow and understand my impact on others. 
                  Please take a moment to share your perspective.
                </p>
              </div>
            </div>

            {/* Live Stats */}
            <LiveStats key={refreshKey} />
          </div>

          {/* Right Content - Survey Form */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl"></div>
            <Card className="relative border-0 bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5"></div>
              <CardHeader className="relative text-center pb-8 pt-10">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <CardTitle className="text-3xl text-white font-bold mb-2">
                  Share Your Honest Thoughts
                </CardTitle>
                <CardDescription className="text-white/80 text-lg">
                  Tell me who I am for you. Your response will be anonymous and shared with others.
                </CardDescription>
              </CardHeader>
              <CardContent className="relative px-10 pb-10">
                <SurveyForm onResponseSubmitted={handleResponseSubmitted} />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="inline-flex items-center space-x-2 text-white/60 text-sm">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
            <span>Thank you for being part of this journey of self-discovery</span>
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
