import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const budgetSchema = z.object({
  category: z.string().min(1, 'Category is required'),
  amount: z.number().positive('Amount must be positive'),
  period: z.enum(['weekly', 'monthly', 'yearly']),
  startDate: z.string(),
  endDate: z.string(),
})

// GET /api/budgets - List budgets with progress
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const budgets = await prisma.budget.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
    })

    // Calculate spending for each budget
    const budgetsWithProgress = await Promise.all(
      budgets.map(async (budget) => {
        const expenses = await prisma.expense.aggregate({
          where: {
            userId: session.user.id,
            category: budget.category,
            date: {
              gte: budget.startDate,
              lte: budget.endDate,
            },
          },
          _sum: {
            amount: true,
          },
        })

        const spent = expenses._sum.amount || 0
        const remaining = budget.amount - spent
        const percentage = (spent / budget.amount) * 100

        return {
          ...budget,
          spent,
          remaining,
          percentage: Math.min(percentage, 100),
          isExceeded: spent > budget.amount,
        }
      })
    )

    return NextResponse.json({ budgets: budgetsWithProgress })
  } catch (error) {
    console.error('GET budgets error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/budgets - Create budget
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validationResult = budgetSchema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.errors[0].message },
        { status: 400 }
      )
    }

    const { category, amount, period, startDate, endDate } = validationResult.data

    // Check for overlapping budgets
    const overlappingBudget = await prisma.budget.findFirst({
      where: {
        userId: session.user.id,
        category,
        OR: [
          {
            AND: [
              { startDate: { lte: new Date(startDate) } },
              { endDate: { gte: new Date(startDate) } },
            ],
          },
          {
            AND: [
              { startDate: { lte: new Date(endDate) } },
              { endDate: { gte: new Date(endDate) } },
            ],
          },
        ],
      },
    })

    if (overlappingBudget) {
      return NextResponse.json(
        { error: 'A budget for this category already exists in this period' },
        { status: 400 }
      )
    }

    const budget = await prisma.budget.create({
      data: {
        userId: session.user.id,
        category,
        amount,
        period,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      },
    })

    return NextResponse.json({ budget }, { status: 201 })
  } catch (error) {
    console.error('POST budget error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
