import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import { categorizeExpense } from '@/lib/ai-categorization'

const expenseSchema = z.object({
  description: z.string().min(1, 'Description is required'),
  amount: z.number().positive('Amount must be positive'),
  category: z.string().optional(),
  date: z.string().optional(),
  notes: z.string().optional(),
  useAI: z.boolean().optional(),
})

// GET /api/expenses - List expenses
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where: any = { userId: session.user.id }

    if (category) {
      where.category = category
    }

    if (startDate || endDate) {
      where.date = {}
      if (startDate) where.date.gte = new Date(startDate)
      if (endDate) where.date.lte = new Date(endDate)
    }

    const [expenses, total] = await Promise.all([
      prisma.expense.findMany({
        where,
        orderBy: { date: 'desc' },
        take: limit,
        skip: offset,
      }),
      prisma.expense.count({ where }),
    ])

    return NextResponse.json({ expenses, total, limit, offset })
  } catch (error) {
    console.error('GET expenses error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/expenses - Create expense
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validationResult = expenseSchema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.errors[0].message },
        { status: 400 }
      )
    }

    const { description, amount, category, date, notes, useAI } = validationResult.data

    // Use AI categorization if requested and no category provided
    let finalCategory = category
    let isAICategorized = false

    if (useAI && !category) {
      finalCategory = await categorizeExpense(description)
      isAICategorized = true
    }

    // Default to 'Other' if still no category
    if (!finalCategory) {
      finalCategory = 'Other'
    }

    const expense = await prisma.expense.create({
      data: {
        userId: session.user.id,
        description,
        amount,
        category: finalCategory,
        date: date ? new Date(date) : new Date(),
        notes,
        isAICategorized,
      },
    })

    return NextResponse.json({ expense }, { status: 201 })
  } catch (error) {
    console.error('POST expense error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
