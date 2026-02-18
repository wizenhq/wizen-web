import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to home
        </Link>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Terms of Service</h1>
        <p className="text-gray-500 mb-8 text-sm">Last updated: coming soon</p>
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 text-gray-500 text-center">
          <p className="text-lg font-medium text-gray-700 mb-2">Terms of Service — Coming soon</p>
          <p className="text-sm">
            Our full terms of service will be published here before the app launches.
            If you have questions in the meantime, please contact us.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
