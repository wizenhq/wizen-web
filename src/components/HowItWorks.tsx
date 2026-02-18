const steps = [
  {
    number: '01',
    title: 'Snap your photos',
    description:
      'Open Wizen and take a few photos of your item — front, back, any details. The more angles, the better the listing.',
  },
  {
    number: '02',
    title: 'AI analyses your item',
    description:
      'Our AI identifies the item, its condition, and key features. It then generates a complete, buyer-ready listing in seconds.',
  },
  {
    number: '03',
    title: 'Get a ready-to-post listing',
    description:
      'Review your listing, tweak anything you like, then copy it to your chosen marketplace with a single tap.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            From photo to listing in seconds
          </h2>
          <p className="max-w-xl mx-auto text-gray-500 text-lg">
            Three simple steps are all it takes to create a polished, professional marketplace listing.
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-3 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden sm:block absolute top-8 left-[calc(33%+1rem)] right-[calc(33%+1rem)] h-px bg-primary-200" />

          {steps.map((step, index) => (
            <div key={step.number} className="relative flex flex-col items-center text-center">
              {/* Step number */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-primary-600 text-white flex items-center justify-center text-xl font-extrabold mb-6 shadow-lg">
                {index + 1}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
