import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    // Get total count
    const totalCount = await prisma.surveyResponse.count()
    
    // Get today's count
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const todayCount = await prisma.surveyResponse.count({
      where: {
        createdAt: {
          gte: today
        }
      }
    })
    
    // Get total characters
    const responses = await prisma.surveyResponse.findMany({
      select: {
        response: true
      }
    })
    
    const totalCharacters = responses.reduce((sum, response) => {
      return sum + response.response.length
    }, 0)
    
    return NextResponse.json({
      count: totalCount,
      todayCount: todayCount,
      totalCharacters: totalCharacters
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
