import React from 'react'

const StatsBanner = () => {
  return (
    <section className="py-10 relative overflow-hidden">
    <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(90deg, transparent, rgba(229,107,21,0.06), transparent)"
      }}
    />
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="glass-orange rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center border border-[#E56B15]/15">
        <div>
          <div className="text-3xl sm:text-4xl font-black grad-text">
            $2.4B+
          </div>
          <div className="text-white/40 text-sm mt-1">Assets Managed</div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-black grad-text">180K+</div>
          <div className="text-white/40 text-sm mt-1">Global Traders</div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-black grad-text">500+</div>
          <div className="text-white/40 text-sm mt-1">Trading Pairs</div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-black grad-text">4.9★</div>
          <div className="text-white/40 text-sm mt-1">User Rating</div>
        </div>
      </div>
    </div>
  </section>
  )
}

export default StatsBanner
