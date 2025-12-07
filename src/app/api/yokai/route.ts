import { NextResponse } from 'next/server'
import { getYokaiStore } from './data'

export async function GET() {
  try {
    const yokai = getYokaiStore()
    return NextResponse.json(yokai)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch yokai' },
      { status: 500 }
    )
  }
}

export const dynamic = 'force-dynamic'

