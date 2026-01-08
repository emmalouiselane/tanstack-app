import { createRootRoute, Outlet, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'

export const Route = createRootRoute({
  component: () => {
    const navigate = useNavigate()
    const { user, isLoading, logout } = useAuth()

    useEffect(() => {
      if (!isLoading) {
        if (user) {
          navigate({ to: '/' })
        } else {
          navigate({ to: '/landing' })
        }
      }
    }, [user, isLoading, navigate])

    if (isLoading) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-pink-100 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      )
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-pink-100">
        {/* Navigation Bar */}
        <nav className="shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <h1 className="text-xl font-bold text-gray-800">Spark Lane</h1>
              </div>
              
              <div className="flex items-center space-x-4">
                {user ? (
                  <>
                    <span className="text-gray-600">Welcome, {user.name}!</span>
                    
                    <div className="flex items-center space-x-2">
                      <img
                        src={user.picture}
                        alt={user.name}
                        className="w-8 h-8 rounded-full"
                      />
                    </div>

                    <button
                      onClick={logout}
                      className="px-4 py-2 text-sm font-medium text-white bg-pink-600 rounded-md hover:bg-pink-700"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => navigate({ to: '/login' })}
                      className="px-4 py-2 text-sm font-medium text-white bg-pink-600 rounded-lg hover:bg-pink-700 transition-colors"
                    >
                      Sign In
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </nav>
        
        {/* Page Content */}
        <Outlet />
      </div>
    )
  },
})
