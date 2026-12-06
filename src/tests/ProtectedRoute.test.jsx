
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import ProtectedRoute from '../components/ProtectedRoute'

const supabaseMocks = vi.hoisted(() => ({
  getSession: vi.fn(),
  onAuthStateChange: vi.fn(),
}))

vi.mock('../lib/supabase', () => ({
  supabase: {
    auth: supabaseMocks,
  },
}))

describe('ProtectedRoute', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    supabaseMocks.onAuthStateChange.mockReturnValue({
      data: {
        subscription: { unsubscribe: vi.fn() },
      },
    })
  })

  it('redirects logged-out users to login', async () => {
    supabaseMocks.getSession.mockResolvedValue({
      data: { session: null },
      error: null,
    })

    render(
      <MemoryRouter initialEntries={['/budgets']}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<p>Login Page</p>} />
            <Route
              path="/budgets"
              element={
                <ProtectedRoute>
                  <p>Budgets Page</p>
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    )

    expect(await screen.findByText('Login Page')).toBeInTheDocument()
    expect(screen.queryByText('Budgets Page')).not.toBeInTheDocument()
  })

  it('allows logged-in users to access protected pages', async () => {
    supabaseMocks.getSession.mockResolvedValue({
      data: {
        session: {
          user: { email: 'test@example.com' },
        },
      },
      error: null,
    })

    render(
      <MemoryRouter initialEntries={['/budgets']}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<p>Login Page</p>} />
            <Route
              path="/budgets"
              element={
                <ProtectedRoute>
                  <p>Budgets Page</p>
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    )

    await waitFor(() => {
      expect(screen.getByText('Budgets Page')).toBeInTheDocument()
    })
  })
})
