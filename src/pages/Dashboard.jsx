import { useAuth } from '../auth/AuthContext'

export default function Dashboard() {
  const { isAuthenticated, login, loading, error } = useAuth()

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Dashboard</h2>
        <p className="text-sm text-gray-500 mt-1">
          Start by authenticating with Okta to enable API calls.
        </p>
      </div>

      {!isAuthenticated && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
          <div className="flex items-start gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 mt-1 shrink-0" />
            <div>
              <p className="text-sm font-medium text-gray-800">Not authenticated</p>
              <p className="text-sm text-gray-500 mt-0.5">
                Request an Okta token to make authenticated API calls.
              </p>
            </div>
          </div>
          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
              {error}
            </div>
          )}
          <button
            onClick={login}
            disabled={loading}
            className="bg-spoton-blue hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-medium py-2 px-4 rounded-md transition-colors"
          >
            {loading ? 'Requesting token…' : 'Authenticate with Okta'}
          </button>
        </div>
      )}

      {isAuthenticated && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 shrink-0" />
            <p className="text-sm font-medium text-gray-800">Authenticated</p>
          </div>
          <p className="text-sm text-gray-500">
            Token is active. API calls are ready. Add your first endpoint below.
          </p>
          {/* Placeholder for first API call */}
          <div className="mt-4 border border-dashed border-gray-300 rounded-md p-4 text-center text-sm text-gray-400">
            First API call visualization will appear here
          </div>
        </div>
      )}
    </div>
  )
}
