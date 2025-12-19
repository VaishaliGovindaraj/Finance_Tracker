import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { categorizeExpense } from '@/lib/ai-categorization'
import { z } from 'zod'

const categorizeSchema = z.object({
  description: z.string().min(1, 'Description is required'),
})

// POST /api/ai/categorize - Categorize expense description
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validationResult = categorizeSchema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.errors[0].message },
        { status: 400 }
      )
    }

    const { description } = validationResult.data

    const startTime = Date.now()
    const category = await categorizeExpense(description)
    const responseTime = Date.now() - startTime

    return NextResponse.json({
      category,
      description,
      responseTime,
    })
  } catch (error) {
    console.error('AI categorization error:', error)
    return NextResponse.json(
      { error: 'Categorization failed' },
      { status: 500 }
    )
  }
}
