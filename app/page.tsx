export default function Page() {
  const faqs = [
    {
      q: 'Which analytics platforms do you support?',
      a: 'We integrate with Google Analytics, Mixpanel, and Amplitude out of the box. More connectors are added regularly.'
    },
    {
      q: 'How are cohorts calculated?',
      a: 'Our engine automatically groups users by acquisition date and tracks their retention week-over-week or month-over-month, giving you clean triangular cohort tables.'
    },
    {
      q: 'Can I cancel anytime?',
      a: 'Yes. Cancel from your dashboard at any time. You keep access until the end of your billing period with no questions asked.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Startup Growth Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Visual cohort analysis<br />
          <span className="text-[#58a6ff]">for startup metrics</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your analytics APIs and generate beautiful cohort retention charts with automated insights — built for SaaS founders and growth teams.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start for $39 / mo
        </a>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[['Google Analytics', 'GA4 ready'],['Mixpanel', 'Event-level'],['Amplitude', 'Behavioral']].map(([name, tag]) => (
            <div key={name} className="rounded-lg bg-[#161b22] border border-[#30363d] p-4">
              <p className="text-white font-medium text-sm">{name}</p>
              <p className="text-[#58a6ff] text-xs mt-1">{tag}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl bg-[#161b22] border border-[#30363d] p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$39</p>
          <p className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited cohort charts',
              'GA4, Mixpanel & Amplitude',
              'Automated retention insights',
              'Multiple data sources',
              'CSV export',
              'Email support'
            ].map(f => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-lg bg-[#161b22] border border-[#30363d] p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Cohort Retention Tracker. All rights reserved.
      </footer>
    </main>
  )
}
