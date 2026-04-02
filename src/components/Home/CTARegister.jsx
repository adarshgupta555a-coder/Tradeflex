import React from 'react'

const CTARegister = () => {
  return (
    <section id="register" className="py-20 relative overflow-hidden">
    <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(135deg, rgba(229,107,21,0.08) 0%, transparent 60%)"
      }}
    />
    <div className="absolute inset-0 border-y border-[#E56B15]/10" />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
      <h2 className="text-4xl sm:text-5xl font-black mb-5">
        Ready to <span className="grad-text">Trade Smarter?</span>
      </h2>
      <p className="text-white/50 text-base mb-10 max-w-xl mx-auto">
        Join over 180,000 traders worldwide. Start with a free account. No
        credit card required.
      </p>
      <div className="glass-orange rounded-3xl p-8 border border-[#E56B15]/20 max-w-md mx-auto">
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="form-input w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 border border-white/10 transition-all"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="form-input w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 border border-white/10 transition-all"
          />
          <input
            type="password"
            placeholder="Create Password"
            className="form-input w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 border border-white/10 transition-all"
          />
          <button className="w-full shimmer-btn py-3.5 rounded-xl font-bold text-white text-sm shadow-xl hover:scale-[1.02] transition-transform glow-orange">
            🚀 Create Free Account
          </button>
        </div>
        <p className="text-xs text-white/25 mt-4">
          By signing up, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  </section>
  )
}

export default CTARegister
