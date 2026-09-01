'use client'

import { signup } from '@/app/login/actions'
import Link from 'next/link'
import { useState } from 'react'

export default function SignupPage({ searchParams }: { searchParams: { error?: string, message?: string } }) {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState(searchParams?.error || '')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (password !== confirmPassword) {
      e.preventDefault()
      setErrorMsg("Passwords do not match.")
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-surface-container justify-center items-center px-6">
      <div className="w-full max-w-sm bg-surface-container-high p-8 rounded-2xl shadow-sm border border-outline-variant flex flex-col gap-6 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/20 rounded-bl-full pointer-events-none -z-0"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-tertiary-container/20 rounded-tr-full pointer-events-none -z-0"></div>

        <div className="z-10 flex flex-col gap-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-on-surface">Sign Up</h1>
          <p className="text-on-surface-variant text-sm">Create an account to start tracking your attendance.</p>
        </div>

        <div className="z-10 flex flex-col gap-4 w-full">
          <form action={signup} onSubmit={handleSubmit} className="flex flex-col gap-4 text-on-surface">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold" htmlFor="email">
                Email
              </label>
              <input
                className="rounded-lg px-4 py-3 bg-surface-container border border-outline-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold" htmlFor="password">
                Password
              </label>
              <input
                className="rounded-lg px-4 py-3 bg-surface-container border border-outline-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                type="password"
                name="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <input
                className="rounded-lg px-4 py-3 bg-surface-container border border-outline-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value)
                  setErrorMsg('')
                }}
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full bg-primary text-on-primary font-semibold py-2.5 rounded-xl active:scale-[0.98] transition-transform flex justify-center items-center shadow-sm"
            >
              Sign up
            </button>

            {errorMsg && (
              <p className="mt-2 p-3 bg-error-container/50 text-on-error-container text-center text-sm rounded-lg border border-error-container">
                {errorMsg}
              </p>
            )}
            
            {searchParams?.message && (
              <p className="mt-2 p-3 bg-primary-container/50 text-on-primary-container text-center text-sm rounded-lg border border-primary-container">
                {searchParams.message}
              </p>
            )}
          </form>

          <p className="text-center text-sm text-on-surface-variant mt-2">
            Already have an account?{' '}
            <Link href="/login" className="text-primary font-semibold hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
