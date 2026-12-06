
import { useMemo, useState } from 'react'
import { FinanceContext } from './FinanceContext'

const initialTransactions = [
  {
    id: '1',
    title: 'Monthly Salary',
    category: 'Income',
    amount: 5200,
    type: 'income',
    date: '2026-11-01',
  },
  {
    id: '2',
    title: 'Rent Payment',
    category: 'Housing',
    amount: 1200,
    type: 'expense',
    date: '2026-11-03',
  },
  {
    id: '3',
    title: 'Groceries',
    category: 'Food',
    amount: 250,
    type: 'expense',
    date: '2026-11-05',
  },
  {
    id: '4',
    title: 'Electric Bill',
    category: 'Utilities',
    amount: 150,
    type: 'expense',
    date: '2026-11-07',
  },
]

const initialBudgets = [
  { id: '1', category: 'Food', limit: 500 },
  { id: '2', category: 'Housing', limit: 1400 },
  { id: '3', category: 'Transportation', limit: 300 },
  { id: '4', category: 'Utilities', limit: 250 },
]

const initialGoals = [
  { id: '1', name: 'New Laptop', target: 1500, saved: 600 },
  { id: '2', name: 'Emergency Fund', target: 5000, saved: 1800 },
]

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(initialTransactions)
  const [budgets, setBudgets] = useState(initialBudgets)
  const [goals, setGoals] = useState(initialGoals)

  // Calculate spending directly from expense transactions.
  const budgetsWithSpending = useMemo(() => {
    return budgets.map((budget) => {
      const spent = transactions
        .filter(
          (transaction) =>
            transaction.type === 'expense' &&
            transaction.category === budget.category
        )
        .reduce(
          (total, transaction) => total + Number(transaction.amount || 0),
          0
        )

      return {
        ...budget,
        spent,
        remaining: budget.limit - spent,
      }
    })
  }, [budgets, transactions])

  const addTransaction = (transaction) => {
    setTransactions((current) => [
      {
        ...transaction,
        id: crypto.randomUUID(),
      },
      ...current,
    ])
  }

  const deleteTransaction = (id) => {
    setTransactions((current) =>
      current.filter((transaction) => transaction.id !== id)
    )
  }

  const addGoal = (goal) => {
    setGoals((current) => [
      ...current,
      {
        ...goal,
        id: crypto.randomUUID(),
      },
    ])
  }

  const value = {
    transactions,
    budgets: budgetsWithSpending,
    goals,
    setBudgets,
    setGoals,
    addTransaction,
    deleteTransaction,
    addGoal,
  }

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  )
}
