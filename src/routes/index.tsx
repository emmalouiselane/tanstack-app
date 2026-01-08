import { createFileRoute } from '@tanstack/react-router'
import { useAuth } from '../contexts/AuthContext'
import { ProtectedRoute } from '../components/ProtectedRoute'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  const { user } = useAuth()

  return (
    <ProtectedRoute>
      {user && (
        <div className="p-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-bold">Welcome to Spark Lane</h1>
              <div className="flex items-center space-x-4">
                
              </div>
            </div>

            <div className="text-center">
              <div className="mt-8 bg-green-50 p-6 rounded-lg shadow-md max-w-2xl mx-auto">
                <h3 className="text-xl font-semibold mb-4 text-green-800">Welcome back, {user.name}!</h3>
                <div className="space-y-2 text-green-700">
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>User ID:</strong> {user.id}</p>
                </div>
              </div>
              
              <p className="text-lg text-gray-400 mt-4">
                This is a React app with TanStack Router and Google OAuth set up.
              </p>
            </div>
          </div>
        </div>
      )}
    </ProtectedRoute>
  )
}
