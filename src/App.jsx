import React from 'react'
import { NavLink } from 'react-router-dom'
import Home from './Pages/Home'
import GameDetail from './Pages/GameDetail'
import NotFound from './Pages/NotFound'

const App = () => {
  return (
    <div className="min-h-screen bg-dark-50 text-dark-900">
      <nav className="border-b dark:border-dark-800 bg-white dark:bg-dark-900 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center px-6 h-16">
          <NavLink to="/" className="font-semibold text-dark-800 dark:text-dark-100 hover:text-primary-600 dark:hover:text-primary-400">
            Games Wiki
          </NavLink>

          <div className="ml-auto hidden md:flex items-center gap-4">
            <NavLink to="/games" className="text-sm text-dark-600 dark:text-dark-400 hover underline">
              All Games
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-4 md:p-6">
        <div className="mb-6">
          <Home />
        </div>
      </main>

      <footer className="border-t dark:border-dark-800 mt-8 py-6 text-sm text-dark-600 dark:text-dark-400">
        <div className="max-w-7xl mx-auto">
          <p className="text-center">
            Games Wiki &copy; 2026 • Professional games database
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App