
import { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext.js'
import { supabase } from '../lib/supabase'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function getInitialSession() {
      const { data, error } = await supabase.auth.getSession()

      if (error) {
        console.error('Session error:', error.message)
      }

      setUser(data?.session?.user ?? null)
      setLoading(false)
    }

    getInitialSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function register(email, password) {
    return await supabase.auth.signUp({ email, password })
  }

  async function login(email, password) {
    return await supabase.auth.signInWithPassword({ email, password })
  }

  async function logout() {
    return await supabase.auth.signOut()
  }

  const value = {
    user,
    loading,
    register,
    login,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
