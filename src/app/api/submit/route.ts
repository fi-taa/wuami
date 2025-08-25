import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { response } = await request.json()

    if (!response || typeof response !== 'string' || response.trim().length === 0) {
      return NextResponse.json(
        { error: 'Response is required and must be a non-empty string' },
        { status: 400 }
      )
    }

    const surveyResponse = await prisma.surveyResponse.create({
      data: {
        response: response.trim(),
      },
    })

    return NextResponse.json({ success: true, id: surveyResponse.id })
  } catch (error) {
    console.error('Error creating survey response:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
