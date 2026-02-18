import WaitlistForm from './WaitlistForm'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white py-20 sm:py-28">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-100 rounded-full opacity-40 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary-200 rounded-full opacity-30 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-wide">
          Coming soon
        </span>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-5">
          Sell faster with{' '}
          <span className="text-primary-600">AI-powered</span>
          <br className="hidden sm:block" /> marketplace listings
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-500 mb-10">
          Snap a photo, and Wizen instantly writes compelling titles, descriptions, and pricing suggestions —
          ready to post on Facebook Marketplace, eBay, Craigslist, and more.
        </p>

        {/* Waitlist form */}
        <div id="waitlist" className="max-w-xl mx-auto mb-10">
          <WaitlistForm />
          <p className="mt-3 text-xs text-gray-400">No spam. We'll only email you when the app is ready.</p>
        </div>

        {/* App store badges */}
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <div
            className="flex items-center gap-2 bg-gray-100 text-gray-400 px-5 py-3 rounded-xl cursor-not-allowed select-none border border-gray-200"
            title="Coming soon"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <span className="text-sm font-medium">App Store — Coming soon</span>
          </div>
          <div
            className="flex items-center gap-2 bg-gray-100 text-gray-400 px-5 py-3 rounded-xl cursor-not-allowed select-none border border-gray-200"
            title="Coming soon"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3.18 23.76c.28.15.6.18.9.07l12.39-7.17-2.58-2.59-10.71 9.69zM.4 1.09C.15 1.39 0 1.82 0 2.38v19.26c0 .56.15.99.4 1.29l.07.07 10.79-10.79v-.25L.47 1.02.4 1.09zm17.98 11.49-2.77-1.6L12.79 12l2.82 2.82 2.77-1.6c.79-.46.79-1.2 0-1.64zM3.18.26L15.57 7.43l-2.58 2.58L2.28.32c.3-.11.62-.08.9.06l.0-.12z" />
            </svg>
            <span className="text-sm font-medium">Google Play — Coming soon</span>
          </div>
        </div>
      </div>
    </section>
  )
}
