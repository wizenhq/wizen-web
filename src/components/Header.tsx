import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-gray-900">
          <span className="text-primary-600">Wizen</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-primary-600 transition-colors">How it works</a>
          <a
            href="#waitlist"
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Join waitlist
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          className="sm:hidden p-2 text-gray-500 hover:text-gray-900"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="sm:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-4 text-sm font-medium text-gray-600">
          <a href="#features" onClick={() => setMenuOpen(false)} className="hover:text-primary-600">Features</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="hover:text-primary-600">How it works</a>
          <a
            href="#waitlist"
            onClick={() => setMenuOpen(false)}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg text-center"
          >
            Join waitlist
          </a>
        </div>
      )}
    </header>
  )
}
