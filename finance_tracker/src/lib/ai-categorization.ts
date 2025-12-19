import OpenAI from 'openai'
import { EXPENSE_CATEGORIES } from './categories'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function categorizeExpense(description: string): Promise<string> {
  try {
    const prompt = `You are a financial expense categorization expert. Given an expense description, categorize it into ONE of these categories:

${EXPENSE_CATEGORIES.map((cat, idx) => `${idx + 1}. ${cat}`).join('\n')}

Expense description: "${description}"

Instructions:
- Respond with ONLY the category name, nothing else
- Choose the most appropriate category based on the description
- If unsure, use "Other"

Examples:
- "Starbucks coffee" → Food & Dining
- "Uber ride to work" → Transportation
- "Netflix subscription" → Entertainment
- "Electric bill payment" → Bills & Utilities
- "Doctor appointment" → Healthcare

Category:`

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 50,
    })

    const category = response.choices[0]?.message?.content?.trim() || 'Other'

    // Validate that the category is one of our predefined categories
    if (EXPENSE_CATEGORIES.includes(category as any)) {
      return category
    }

    // If AI returns invalid category, try to match it
    const lowerCategory = category.toLowerCase()
    const matchedCategory = EXPENSE_CATEGORIES.find(
      cat => cat.toLowerCase() === lowerCategory
    )

    return matchedCategory || 'Other'
  } catch (error) {
    console.error('AI categorization error:', error)
    // Fallback to simple keyword matching if AI fails
    return fallbackCategorization(description)
  }
}

// Fallback categorization using keywords
function fallbackCategorization(description: string): string {
  const desc = description.toLowerCase()

  if (desc.includes('restaurant') || desc.includes('food') || desc.includes('coffee') ||
      desc.includes('lunch') || desc.includes('dinner') || desc.includes('breakfast'))
    return 'Food & Dining'

  if (desc.includes('uber') || desc.includes('lyft') || desc.includes('taxi') ||
      desc.includes('gas') || desc.includes('fuel') || desc.includes('parking'))
    return 'Transportation'

  if (desc.includes('store') || desc.includes('shop') || desc.includes('amazon') ||
      desc.includes('clothes') || desc.includes('clothing'))
    return 'Shopping'

  if (desc.includes('movie') || desc.includes('netflix') || desc.includes('spotify') ||
      desc.includes('game') || desc.includes('concert'))
    return 'Entertainment'

  if (desc.includes('electric') || desc.includes('water') || desc.includes('internet') ||
      desc.includes('phone bill') || desc.includes('utility'))
    return 'Bills & Utilities'

  if (desc.includes('doctor') || desc.includes('hospital') || desc.includes('pharmacy') ||
      desc.includes('medical') || desc.includes('health'))
    return 'Healthcare'

  if (desc.includes('school') || desc.includes('course') || desc.includes('book') ||
      desc.includes('tuition') || desc.includes('education'))
    return 'Education'

  if (desc.includes('flight') || desc.includes('hotel') || desc.includes('airbnb') ||
      desc.includes('vacation') || desc.includes('travel'))
    return 'Travel'

  if (desc.includes('rent') || desc.includes('mortgage') || desc.includes('apartment'))
    return 'Housing'

  if (desc.includes('insurance'))
    return 'Insurance'

  return 'Other'
}

// Batch categorization for multiple expenses
export async function categorizeMultipleExpenses(descriptions: string[]): Promise<string[]> {
  const categories = await Promise.all(
    descriptions.map(desc => categorizeExpense(desc))
  )
  return categories
}
