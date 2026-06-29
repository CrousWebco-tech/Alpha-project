'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabase'
import { isAdminEmail } from '../../lib/admin'
import AlphaLogo from '../components/AlphaLogo'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setIsError(false)

    if (!supabase) {
      setIsError(true)
      setMessage('Login is not set up yet. Add your Supabase keys (see the setup guide).')
      setLoading(false)
      return
    }

    if (!email || !password) {
      setIsError(true)
      setMessage('Please enter both your email and password.')
      setLoading(false)
      return
    }

    if (!isAdminEmail(email)) {
      setIsError(true)
      setMessage('This email is not authorised for admin access.')
      setLoading(false)
      return
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })
      if (error) {
        setIsError(true)
        setMessage('Incorrect email or password. Please try again.')
        setLoading(false)
        return
      }
      setMessage('Welcome back! Taking you to your dashboard…')
      setTimeout(() => router.push('/admin/dashboard'), 700)
    } catch (err: any) {
      setIsError(true)
      setMessage(err?.message || 'Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero px-4">
      <div className="bg-alpha-navy-light rounded-2xl shadow-alpha p-8 md:p-10 w-full max-w-md border border-alpha-line">
        <div className="text-center mb-8">
          <div className="mb-5 flex justify-center">
            <AlphaLogo size="md" />
          </div>
          <h1 className="font-display font-bold uppercase tracking-wide text-2xl text-alpha-white">
            Admin Sign In
          </h1>
          <p className="text-alpha-steel text-sm mt-2">
            Sign in to manage your website.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-alpha-white mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
              className="w-full px-4 py-3 bg-alpha-navy border border-alpha-line rounded-lg text-alpha-white placeholder:text-alpha-steel-dark focus:outline-none focus:border-alpha-green"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-alpha-white mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              autoComplete="current-password"
              required
              className="w-full px-4 py-3 bg-alpha-navy border border-alpha-line rounded-lg text-alpha-white placeholder:text-alpha-steel-dark focus:outline-none focus:border-alpha-green"
            />
          </div>

          {message && (
            <div
              className={`text-sm p-3 rounded-lg border ${
                isError
                  ? 'text-red-300 bg-red-950/40 border-red-900'
                  : 'text-alpha-green bg-alpha-green/10 border-alpha-green/30'
              }`}
            >
              {message}
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-green w-full disabled:opacity-60">
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="text-xs text-alpha-steel-dark text-center mt-6">
          Trouble signing in? Contact your developer.
        </p>
      </div>
    </div>
  )
}
