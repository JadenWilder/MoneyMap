
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { FinanceProvider } from '../context/FinanceContext.jsx'
import { useFinance } from '../hooks/useFinance'

function FinanceTestApp() {
  const {
    transactions,
    budgets,
    goals,
    addTransaction,
    deleteTransaction,
    addGoal,
  } = useFinance()

  return (
    <div>
      <h1>Transactions</h1>

      {transactions.map((transaction) => (
        <div key={transaction.id}>
          <span>
            {transaction.title}: {transaction.amount}
          </span>

          <button onClick={() => deleteTransaction(transaction.id)}>
            Delete {transaction.title}
          </button>
        </div>
      ))}

      <h2>Budgets</h2>

      {budgets.map((budget) => (
        <div key={budget.id}>
          <span>
            {budget.category}: {budget.spent} spent, {budget.remaining} remaining
          </span>
        </div>
      ))}

      <h2>Goals</h2>

      {goals.map((goal) => (
        <div key={goal.id}>
          {goal.name}: {goal.saved}/{goal.target}
        </div>
      ))}

      <button
        onClick={() =>
          addTransaction({
            title: 'Test Groceries',
            category: 'Food',
            amount: 75,
            type: 'expense',
            date: '2026-12-06',
          })
        }
      >
        Add Expense
      </button>

      <button
        onClick={() =>
          addTransaction({
            title: 'Test Income',
            category: 'Income',
            amount: 500,
            type: 'income',
            date: '2026-12-06',
          })
        }
      >
        Add Income
      </button>

      <button
        onClick={() =>
          addGoal({
            name: 'Vacation',
            target: 2000,
            saved: 300,
          })
        }
      >
        Add Goal
      </button>
    </div>
  )
}

function renderFinanceApp() {
  return render(
    <FinanceProvider>
      <FinanceTestApp />
    </FinanceProvider>
  )
}

describe('FinanceContext', () => {
  it('loads initial transactions, budgets, and goals', () => {
    renderFinanceApp()

    expect(screen.getByText('Monthly Salary: 5200')).toBeInTheDocument()
    expect(
      screen.getByText('Food: 250 spent, 250 remaining')
    ).toBeInTheDocument()
    expect(screen.getByText('New Laptop: 600/1500')).toBeInTheDocument()
  })

  it('adds an expense and updates the correct budget', () => {
    renderFinanceApp()

    fireEvent.click(screen.getByText('Add Expense'))

    expect(screen.getByText('Test Groceries: 75')).toBeInTheDocument()
    expect(
      screen.getByText('Food: 325 spent, 175 remaining')
    ).toBeInTheDocument()
  })

  it('does not count income as budget spending', () => {
    renderFinanceApp()

    fireEvent.click(screen.getByText('Add Income'))

    expect(screen.getByText('Test Income: 500')).toBeInTheDocument()
    expect(
      screen.getByText('Food: 250 spent, 250 remaining')
    ).toBeInTheDocument()
  })

  it('updates the budget when an expense is deleted', () => {
    renderFinanceApp()

    fireEvent.click(screen.getByText('Delete Groceries'))

    expect(
      screen.getByText('Food: 0 spent, 500 remaining')
    ).toBeInTheDocument()
    expect(screen.queryByText('Groceries: 250')).not.toBeInTheDocument()
  })

  it('adds a savings goal', () => {
    renderFinanceApp()

    fireEvent.click(screen.getByText('Add Goal'))

    expect(screen.getByText('Vacation: 300/2000')).toBeInTheDocument()
  })
})
