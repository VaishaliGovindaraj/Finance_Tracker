import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET /api/dashboard/stats - Get dashboard statistics
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const period = searchParams.get('period') || '30' // days

    const startDate = new Date()
    startDate.setDate(startDate.getDate() - parseInt(period))

    // Get total spending
    const totalSpending = await prisma.expense.aggregate({
      where: {
        userId: session.user.id,
        date: { gte: startDate },
      },
      _sum: { amount: true },
    })

    // Get spending by category
    const expensesByCategory = await prisma.expense.groupBy({
      by: ['category'],
      where: {
        userId: session.user.id,
        date: { gte: startDate },
      },
      _sum: { amount: true },
    })

    const categoryData = expensesByCategory.map((item) => ({
      category: item.category,
      amount: item._sum.amount || 0,
    }))

    // Get monthly trends (last 6 months)
    const sixMonthsAgo = new Date()
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

    const expenses = await prisma.expense.findMany({
      where: {
        userId: session.user.id,
        date: { gte: sixMonthsAgo },
      },
      select: {
        amount: true,
        date: true,
      },
    })

    // Group by month
    const monthlyData: { [key: string]: number } = {}
    expenses.forEach((expense) => {
      const monthKey = `${expense.date.getFullYear()}-${String(expense.date.getMonth() + 1).padStart(2, '0')}`
      monthlyData[monthKey] = (monthlyData[monthKey] || 0) + expense.amount
    })

    const monthlyTrends = Object.entries(monthlyData)
      .map(([month, amount]) => ({
        month,
        amount,
      }))
      .sort((a, b) => a.month.localeCompare(b.month))

    // Get recent expenses
    const recentExpenses = await prisma.expense.findMany({
      where: { userId: session.user.id },
      orderBy: { date: 'desc' },
      take: 5,
    })

    // Get budget status
    const activeBudgets = await prisma.budget.findMany({
      where: {
        userId: session.user.id,
        startDate: { lte: new Date() },
        endDate: { gte: new Date() },
      },
    })

    const budgetStatus = await Promise.all(
      activeBudgets.map(async (budget) => {
        const spent = await prisma.expense.aggregate({
          where: {
            userId: session.user.id,
            category: budget.category,
            date: {
              gte: budget.startDate,
              lte: budget.endDate,
            },
          },
          _sum: { amount: true },
        })

        const spentAmount = spent._sum.amount || 0
        return {
          category: budget.category,
          budgetAmount: budget.amount,
          spent: spentAmount,
          remaining: budget.amount - spentAmount,
          percentage: (spentAmount / budget.amount) * 100,
        }
      })
    )

    return NextResponse.json({
      totalSpending: totalSpending._sum.amount || 0,
      categoryData,
      monthlyTrends,
      recentExpenses,
      budgetStatus,
      period: parseInt(period),
    })
  } catch (error) {
    console.error('GET dashboard stats error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
