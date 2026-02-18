import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <span className="text-white font-bold text-lg">
          <span className="text-primary-400">Wizen</span>
        </span>

        {/* Links */}
        <nav className="flex items-center gap-6 text-sm">
          <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
        </nav>

        {/* Copyright */}
        <p className="text-xs text-gray-500">
          &copy; {year} Wizen. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
