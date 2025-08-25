'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'

interface SurveyFormProps {
  onResponseSubmitted?: () => void
}

export function SurveyForm({ onResponseSubmitted }: SurveyFormProps) {
  const [response, setResponse] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!response.trim()) return

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ response: response.trim() }),
      })

      if (res.ok) {
        setIsSubmitted(true)
        setResponse('')
        // Trigger stats refresh
        if (onResponseSubmitted) {
          onResponseSubmitted()
        }
      }
    } catch (error) {
      console.error('Error submitting response:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <Card className="border-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-sm">
        <CardContent className="pt-8 pb-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Thank you for sharing!
            </h3>
            <p className="text-white/80 text-lg mb-6 leading-relaxed">
              Your response has been recorded and will help me understand myself better. 
              Every perspective matters in this journey.
            </p>
            <Button 
              onClick={() => setIsSubmitted(false)}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-200"
            >
              Submit Another Response
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="response" className="block text-sm font-semibold text-white/90 mb-3">
          Your Honest Response
        </label>
        <Textarea
          id="response"
          placeholder="Tell me who I am for you... Share your honest thoughts, feelings, or observations about me. Be authentic and genuine."
          value={response}
          onChange={(e) => setResponse(e.target.value)}
          className="min-h-[160px] resize-none border-white/20 bg-white/10 text-white placeholder-white/50 focus:border-blue-400 focus:ring-0 text-base leading-relaxed rounded-xl backdrop-blur-sm"
          required
        />
        <div className="flex items-center justify-between mt-3">
          <p className="text-xs text-white/60">
            Be honest and authentic. Your perspective is valuable.
          </p>
          <div className="text-xs text-white/40">
            {response.length}/1000
          </div>
        </div>
      </div>
      
      <Button 
        type="submit" 
        disabled={isSubmitting || !response.trim()}
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-4 text-lg rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
      >
        {isSubmitting ? (
          <div className="flex items-center justify-center">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
            Submitting Your Response...
          </div>
        ) : (
          <div className="flex items-center justify-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            Submit Your Response
          </div>
        )}
      </Button>
    </form>
  )
}
