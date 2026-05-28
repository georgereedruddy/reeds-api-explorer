import { Outlet, NavLink } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
]

export default function Layout() {
  const { isAuthenticated, login, logout, loading, token } = useAuth()

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-56 bg-spoton-dark text-white flex flex-col shrink-0">
        <div className="px-5 py-6 border-b border-white/10">
          <span className="font-bold text-lg tracking-tight">SpotOn API Explorer</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-spoton-blue text-white'
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-white/10">
          {isAuthenticated ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
                <span className="text-xs text-gray-300 truncate">Token active</span>
              </div>
              <button
                onClick={logout}
                className="w-full text-xs text-gray-400 hover:text-white transition-colors text-left"
              >
                Clear token
              </button>
            </div>
          ) : (
            <button
              onClick={login}
              disabled={loading}
              className="w-full bg-spoton-blue hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-medium py-2 px-3 rounded-md transition-colors"
            >
              {loading ? 'Authenticating…' : 'Get Token'}
            </button>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <h1 className="text-lg font-semibold text-gray-800">SpotOn Developer APIs</h1>
        </header>
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
