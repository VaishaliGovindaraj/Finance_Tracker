export const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Education',
  'Travel',
  'Personal Care',
  'Housing',
  'Insurance',
  'Savings & Investments',
  'Gifts & Donations',
  'Other',
] as const

export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number]

export const CATEGORY_ICONS: Record<string, string> = {
  'Food & Dining': '🍽️',
  'Transportation': '🚗',
  'Shopping': '🛍️',
  'Entertainment': '🎬',
  'Bills & Utilities': '📄',
  'Healthcare': '🏥',
  'Education': '📚',
  'Travel': '✈️',
  'Personal Care': '💇',
  'Housing': '🏠',
  'Insurance': '🛡️',
  'Savings & Investments': '💰',
  'Gifts & Donations': '🎁',
  'Other': '📦',
}

export const CATEGORY_COLORS: Record<string, string> = {
  'Food & Dining': '#FF6384',
  'Transportation': '#36A2EB',
  'Shopping': '#FFCE56',
  'Entertainment': '#4BC0C0',
  'Bills & Utilities': '#9966FF',
  'Healthcare': '#FF9F40',
  'Education': '#FF6384',
  'Travel': '#C9CBCF',
  'Personal Care': '#4BC0C0',
  'Housing': '#FF6384',
  'Insurance': '#36A2EB',
  'Savings & Investments': '#FFCE56',
  'Gifts & Donations': '#9966FF',
  'Other': '#95a5a6',
}
