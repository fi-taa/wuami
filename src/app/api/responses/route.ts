import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    const authCode = request.nextUrl.searchParams.get('code')
    const secretCode = process.env.SECRET_CODE || 'fitaa2024'
    
    if (authCode !== secretCode) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const responses = await prisma.surveyResponse.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({ responses })
  } catch (error) {
    console.error('Error fetching survey responses:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
      )
  }
}
