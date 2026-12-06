
import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  Link,
  Outlet,
  useNavigate,
} from 'react-router-dom'

import Sidebar from './components/Sidebar'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Budgets from './pages/Budgets'
import Goals from './pages/Goals'
import Login from './pages/Login'
import Register from './pages/Register'

import { useFinance } from './hooks/useFinance'
import { useAuth } from './hooks/useAuth'

import './App.css'

function TransactionDetails() {
  const { transactionId } = useParams()
  const { transactions } = useFinance()

  const transaction = transactions.find(
    (item) => item.id === transactionId
  )

  const formatMoney = (amount) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(Number(amount) || 0)

  if (!transaction) {
    return (
      <div>
        <h2>Transaction Not Found</h2>
        <Link to="/transactions">Back to Transactions</Link>
      </div>
    )
  }

  return (
    <div>
      <h1>Transaction Details</h1>

      <p>Name: {transaction.name || transaction.title}</p>
      <p>Amount: {formatMoney(transaction.amount)}</p>
      <p>Category: {transaction.category}</p>
      <p>Type: {transaction.type}</p>
      <p>Date: {transaction.date || 'Not provided'}</p>

      <Link to="/transactions">Back to Transactions</Link>
    </div>
  )
}

function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <Link to="/">Return to Dashboard</Link>
    </div>
  )
}

function AppLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    const { error } = await logout()

    if (error) {
      alert(error.message)
      return
    }

    navigate('/login')
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <div className="app-topbar">
          <button onClick={handleLogout}>Logout</button>
        </div>

        <Outlet />
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route
            path="/transactions/:transactionId"
            element={<TransactionDetails />}
          />
          <Route path="/budgets" element={<Budgets />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
