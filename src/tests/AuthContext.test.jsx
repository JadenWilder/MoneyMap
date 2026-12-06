
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AuthProvider } from '../context/AuthContext.jsx'
import { useAuth } from '../hooks/useAuth'

const supabaseMocks = vi.hoisted(() => ({
  getSession: vi.fn(),
  onAuthStateChange: vi.fn(),
  signUp: vi.fn(),
  signInWithPassword: vi.fn(),
  signOut: vi.fn(),
}))

vi.mock('../lib/supabase', () => ({
  supabase: {
    auth: supabaseMocks,
  },
}))

function AuthTestApp() {
  const { user, loading, register, login, logout } = useAuth()

  return (
    <div>
      <p>{loading ? 'Loading' : user ? user.email : 'Logged out'}</p>
      <button onClick={() => register('test@example.com', 'password123')}>
        Register
      </button>
      <button onClick={() => login('test@example.com', 'password123')}>
        Login
      </button>
      <button onClick={logout}>Logout</button>
    </div>
  )
}

describe('AuthContext', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    supabaseMocks.getSession.mockResolvedValue({
      data: { session: null },
      error: null,
    })

    supabaseMocks.onAuthStateChange.mockReturnValue({
      data: {
        subscription: { unsubscribe: vi.fn() },
      },
    })
  })

  it('starts with no logged-in user', async () => {
    render(
      <AuthProvider>
        <AuthTestApp />
      </AuthProvider>
    )

    expect(await screen.findByText('Logged out')).toBeInTheDocument()
  })

  it('calls Supabase registration', async () => {
    supabaseMocks.signUp.mockResolvedValue({
      data: { user: { email: 'test@example.com' }, session: null },
      error: null,
    })

    render(
      <AuthProvider>
        <AuthTestApp />
      </AuthProvider>
    )

    fireEvent.click(await screen.findByText('Register'))

    await waitFor(() => {
      expect(supabaseMocks.signUp).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      })
    })
  })

  it('calls Supabase login', async () => {
    supabaseMocks.signInWithPassword.mockResolvedValue({
      data: { user: { email: 'test@example.com' }, session: {} },
      error: null,
    })

    render(
      <AuthProvider>
        <AuthTestApp />
      </AuthProvider>
    )

    fireEvent.click(await screen.findByText('Login'))

    await waitFor(() => {
      expect(supabaseMocks.signInWithPassword).toHaveBeenCalled()
    })
  })

  it('calls Supabase logout', async () => {
    supabaseMocks.signOut.mockResolvedValue({ error: null })

    render(
      <AuthProvider>
        <AuthTestApp />
      </AuthProvider>
    )

    fireEvent.click(await screen.findByText('Logout'))

    await waitFor(() => {
      expect(supabaseMocks.signOut).toHaveBeenCalled()
    })
  })
})
