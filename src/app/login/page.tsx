import { login, signup } from './actions'

export default function LoginPage({ searchParams }: { searchParams: { error: string } }) {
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

        <form className="flex-1 flex flex-col w-full justify-center gap-4 text-on-surface z-10">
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

          <div className="flex flex-col gap-3 mt-4">
            <button
              formAction={login}
              className="w-full bg-primary text-on-primary font-semibold py-3 px-4 rounded-full active:scale-[0.98] transition-transform flex justify-center items-center"
            >
              Log in
            </button>
            <button
              formAction={signup}
              className="w-full bg-secondary-container text-on-secondary-container font-semibold py-3 px-4 rounded-full active:scale-[0.98] transition-transform flex justify-center items-center"
            >
              Sign up
            </button>
          </div>

          {searchParams?.error && (
            <p className="mt-4 p-3 bg-error-container/50 text-on-error-container text-center text-sm rounded-lg">
              {searchParams.error}
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
