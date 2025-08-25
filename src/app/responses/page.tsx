'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ResponsesList } from '@/components/responses-list'

export default function ResponsesPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault()
    // Use environment variable for secret code
    const secretCode = process.env.NEXT_PUBLIC_SECRET_CODE || 'fitaa2024'
    if (code === secretCode) {
      setIsAuthenticated(true)
      setError('')
    } else {
      setError('Invalid code')
      setCode('')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-indigo-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-md mx-auto px-8 py-20">
          <div className="text-center mb-10">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent mb-4">
              Access Required
            </h1>
            <p className="text-xl text-white/80">Enter the secret code to view responses</p>
          </div>

          <Card className="border-0 bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5"></div>
            <CardHeader className="relative text-center">
              <CardTitle className="text-2xl text-white font-bold">Authentication</CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <form onSubmit={handleAuth} className="space-y-6">
                <div>
                  <Input
                    type="password"
                    placeholder="Enter secret code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="border-white/20 bg-white/10 text-white placeholder-white/50 focus:border-blue-400 focus:ring-0 rounded-xl backdrop-blur-sm"
                    required
                  />
                  {error && <p className="text-red-400 text-sm mt-2 text-center">{error}</p>}
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 rounded-xl transition-all duration-200"
                >
                  Access Responses
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="text-center mt-8">
            <Link href="/">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-200">
                ← Back to Survey
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-indigo-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent mb-4">
            All Responses
          </h1>
          <p className="text-2xl text-white/80">See what others think about "who am I for you"</p>
        </div>

        <div className="mb-10 text-center space-x-4">
          <Link href="/">
            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-200">
              ← Back to Survey
            </Button>
          </Link>
          <Button 
            variant="outline" 
            onClick={() => setIsAuthenticated(false)}
            className="border-white/30 text-white hover:bg-white/50 transition-all duration-200"
          >
            Lock Access
          </Button>
        </div>

        <ResponsesList />
      </div>
    </div>
  )
}
