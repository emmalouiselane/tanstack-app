import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/landing')({
  component: Landing,
})

function Landing() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Welcome to <span className="text-green-600"> Spark Lane</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Whats coming soon?
        </p>
      </div>

        {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-10">
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <span className="text-blue-600 text-2xl">💰</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Budget Tracking</h3>
          <p className="text-gray-600">
            Monitor expenses and manage your monthly budgets.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <span className="text-purple-600 text-2xl">🎯</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">75 Soft Challenge</h3>
          <p className="text-gray-600">
            Follow the 75-day program to achieve your goals.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <span className="text-green-600 text-2xl">✓</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Habit Tracker</h3>
          <p className="text-gray-600">
            Build positive habits and track your daily progress.
          </p>
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="bg-white rounded-2xl shadow-xl p-12 mb-10">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">Technology Stack</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-3">
              <span className="text-blue-600 text-3xl">⚛️</span>
            </div>
            <h4 className="font-semibold text-gray-800">React 18</h4>
            <p className="text-sm text-gray-600">Modern React with hooks</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-3">
              <span className="text-green-600 text-3xl">📘</span>
            </div>
            <h4 className="font-semibold text-gray-800">TypeScript</h4>
            <p className="text-sm text-gray-600">Type-safe development</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-50 rounded-xl flex items-center justify-center mx-auto mb-3">
              <span className="text-purple-600 text-3xl">🚀</span>
            </div>
            <h4 className="font-semibold text-gray-800">TanStack Router</h4>
            <p className="text-sm text-gray-600">Modern routing solution</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-50 rounded-xl flex items-center justify-center mx-auto mb-3">
              <span className="text-orange-600 text-3xl">⚡</span>
            </div>
            <h4 className="font-semibold text-gray-800">Vite</h4>
            <p className="text-sm text-gray-600">Fast build tool</p>
          </div>
        </div>
      </div>
    </div>
  )
}
