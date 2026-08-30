import { login, signup, loginWithGoogle } from './actions'

export default function LoginPage({ searchParams }: { searchParams: { error?: string, message?: string } }) {
  return (
    <div className="flex flex-col min-h-screen bg-surface-container justify-center items-center px-6">
      <div className="w-full max-w-sm bg-surface-container-high p-8 rounded-2xl shadow-sm border border-outline-variant flex flex-col gap-6 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/20 rounded-bl-full pointer-events-none -z-0"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-tertiary-container/20 rounded-tr-full pointer-events-none -z-0"></div>

        <div className="z-10 flex flex-col gap-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-on-surface">UniBuddy</h1>
          <p className="text-on-surface-variant text-sm">Log in or create an account to sync your academic progress.</p>
        </div>

        <div className="z-10 flex flex-col gap-4 w-full">
          {/* Google Login Button */}
          <form action={loginWithGoogle}>
            <button className="w-full bg-white text-gray-900 border border-gray-300 font-semibold py-2.5 px-4 rounded-xl active:scale-[0.98] transition-all hover:bg-gray-50 flex justify-center items-center gap-3 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                <path fill="none" d="M0 0h48v48H0z"></path>
              </svg>
              Continue with Google
            </button>
          </form>

          <div className="flex items-center gap-3">
            <hr className="flex-1 border-outline-variant" />
            <span className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">OR</span>
            <hr className="flex-1 border-outline-variant" />
          </div>

          <form className="flex flex-col gap-4 text-on-surface">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold" htmlFor="email">
                Email
              </label>
              <input
                className="rounded-lg px-4 py-3 bg-surface-container border border-outline-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                name="email"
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
                required
              />
            </div>

            <div className="flex gap-3 mt-2">
              <button
                formAction={signup}
                className="flex-1 bg-surface-container border border-outline-variant text-on-surface font-semibold py-2.5 rounded-xl active:scale-[0.98] transition-transform flex justify-center items-center hover:bg-surface-container-highest"
              >
                Sign up
              </button>
              <button
                formAction={login}
                className="flex-1 bg-primary text-on-primary font-semibold py-2.5 rounded-xl active:scale-[0.98] transition-transform flex justify-center items-center shadow-sm"
              >
                Log in
              </button>
            </div>

            {searchParams?.error && (
              <p className="mt-2 p-3 bg-error-container/50 text-on-error-container text-center text-sm rounded-lg border border-error-container">
                {searchParams.error}
              </p>
            )}
            
            {searchParams?.message && (
              <p className="mt-2 p-3 bg-primary-container/50 text-on-primary-container text-center text-sm rounded-lg border border-primary-container">
                {searchParams.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
