import React from 'react'

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
    <div className="orb w-96 h-96 bg-[#E56B15] opacity-5 -top-20 right-0" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 glass-orange px-4 py-1.5 rounded-full mb-5">
          <span className="text-xs text-[#E56B15] font-medium tracking-widest uppercase">
            What We Offer
          </span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-black">
          Premium <span className="grad-text">Services</span>
        </h2>
        <p className="mt-4 text-white/50 text-base max-w-xl mx-auto">
          Everything you need to trade like a professional, all in one platform.
        </p>
      </div>
      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="service-card glass rounded-3xl p-7 border border-white/5 group">
          <div className="w-14 h-14 glass-orange rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <svg
              width={26}
              height={26}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E56B15"
              strokeWidth={2}
            >
              <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
            </svg>
          </div>
          <h3 className="text-lg font-bold mb-3">Real-Time Analytics</h3>
          <p className="text-white/50 text-sm leading-relaxed">
            Live market data streams with advanced charting tools, technical
            indicators, and AI-powered pattern recognition to spot winning
            trades.
          </p>
        </div>
        {/* Card 2 */}
        <div className="service-card glass rounded-3xl p-7 border border-white/5 group">
          <div className="w-14 h-14 glass-orange rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <svg
              width={26}
              height={26}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E56B15"
              strokeWidth={2}
            >
              <rect x={3} y={3} width={18} height={18} rx={2} />
              <path d="M9 9h6M9 12h6M9 15h4" />
            </svg>
          </div>
          <h3 className="text-lg font-bold mb-3">Smart Portfolio</h3>
          <p className="text-white/50 text-sm leading-relaxed">
            Intelligent portfolio management with automated rebalancing, risk
            scoring, and diversification recommendations across all asset
            classes.
          </p>
        </div>
        {/* Card 3 */}
        <div className="service-card glass rounded-3xl p-7 border border-white/5 group">
          <div className="w-14 h-14 glass-orange rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <svg
              width={26}
              height={26}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E56B15"
              strokeWidth={2}
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <h3 className="text-lg font-bold mb-3">Crypto &amp; Stocks</h3>
          <p className="text-white/50 text-sm leading-relaxed">
            Trade 500+ cryptocurrencies and 10,000+ global stocks all from a
            single unified dashboard with zero-commission trades.
          </p>
        </div>
        {/* Card 4 */}
        <div className="service-card glass rounded-3xl p-7 border border-white/5 group">
          <div className="w-14 h-14 glass-orange rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <svg
              width={26}
              height={26}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E56B15"
              strokeWidth={2}
            >
              <circle cx={12} cy={12} r={10} />
              <path d="M12 8v4l3 3" />
            </svg>
          </div>
          <h3 className="text-lg font-bold mb-3">24/7 Automated Trading</h3>
          <p className="text-white/50 text-sm leading-relaxed">
            Set up algorithmic trading bots that work around the clock. Define
            strategies, risk limits, and let your portfolio grow while you
            sleep.
          </p>
        </div>
        {/* Card 5 */}
        <div className="service-card glass rounded-3xl p-7 border border-white/5 group">
          <div className="w-14 h-14 glass-orange rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <svg
              width={26}
              height={26}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E56B15"
              strokeWidth={2}
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold mb-3">Bank-Grade Security</h3>
          <p className="text-white/50 text-sm leading-relaxed">
            256-bit encryption, 2FA authentication, cold wallet storage, and
            institutional-level security protocols protecting your assets
            always.
          </p>
        </div>
        {/* Card 6 */}
        <div className="service-card glass rounded-3xl p-7 border border-white/5 group">
          <div className="w-14 h-14 glass-orange rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <svg
              width={26}
              height={26}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E56B15"
              strokeWidth={2}
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx={9} cy={7} r={4} />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <h3 className="text-lg font-bold mb-3">Expert Community</h3>
          <p className="text-white/50 text-sm leading-relaxed">
            Join 180K+ traders, share strategies, copy top performers, and
            access daily market briefings from certified financial analysts.
          </p>
        </div>
      </div>
    </div>
  </section>
  )
}

export default ServicesSection
