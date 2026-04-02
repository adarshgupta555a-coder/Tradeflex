import React from 'react'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <section
    id="hero"
    className="relative min-h-screen bg-grid pt-28 overflow-hidden"
  >
    {/* Background Orbs */}
    <div className="orb w-96 h-96 bg-[#E56B15] opacity-10 top-10 left-1/4 -translate-x-1/2" />
    <div className="orb w-80 h-80 bg-[#E56B15] opacity-8 bottom-20 right-10" />
    <div className="orb w-64 h-64 bg-purple-600 opacity-5 top-1/2 right-1/3" />
    {/* Subtle animated lines */}
    <svg
      className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="50%" stopColor="#E56B15" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
      <line
        x1={0}
        y1={200}
        x2="100%"
        y2={200}
        stroke="url(#lineGrad)"
        strokeWidth={1}
      />
      <line
        x1={0}
        y1={400}
        x2="100%"
        y2={400}
        stroke="url(#lineGrad)"
        strokeWidth="0.5"
      />
      <line
        x1={0}
        y1={600}
        x2="100%"
        y2={600}
        stroke="url(#lineGrad)"
        strokeWidth={1}
      />
    </svg>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[85vh]">
        {/* LEFT: Content */}
        <div className="flex flex-col justify-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass-orange px-4 py-2 rounded-full w-fit">
            <span className="w-2 h-2 rounded-full bg-[#E56B15] animate-pulse2" />
            <span className="text-xs text-[#E56B15] font-medium tracking-widest uppercase">
              Live Trading Platform
            </span>
          </div>
          {/* Heading */}
          <div>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black leading-[1.1] tracking-tight">
              Trade Smarter
              <br />
              with <span className="grad-text glow-text">TradeFlex</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/55 leading-relaxed max-w-lg">
              Next-generation trading platform powered by real-time data,
              advanced analytics, and AI-driven insights. Execute trades with
              precision and confidence.
            </p>
          </div>
          {/* Stats Row */}
          <div className="flex gap-6 flex-wrap">
            <div className="glass px-4 py-3 rounded-2xl">
              <div className="text-2xl font-black grad-text">$2.4B+</div>
              <div className="text-xs text-white/40 mt-0.5">Volume Traded</div>
            </div>
            <div className="glass px-4 py-3 rounded-2xl">
              <div className="text-2xl font-black grad-text">180K+</div>
              <div className="text-xs text-white/40 mt-0.5">Active Traders</div>
            </div>
            <div className="glass px-4 py-3 rounded-2xl">
              <div className="text-2xl font-black grad-text">99.9%</div>
              <div className="text-xs text-white/40 mt-0.5">Uptime</div>
            </div>
          </div>
          {/* CTA Buttons */}
          <div className="flex gap-4 flex-wrap">
            <Link
              to="/register"
              className="shimmer-btn px-8 py-3.5 rounded-2xl font-bold text-white shadow-2xl hover:scale-105 transition-all glow-orange text-sm"
            >
              🚀 Start Trading
            </Link>
            <a
              href="#services"
              className="glass px-8 py-3.5 rounded-2xl font-semibold text-white/80 hover:text-white hover:border-[#E56B15]/40 transition-all text-sm border border-white/10"
            >
              Explore →
            </a>
          </div>
        </div>
        {/* RIGHT: Phone Mockup with sticky scroll illusion */}
        <div className="relative flex justify-center items-center py-10">
          {/* Floating partner images */}
          <img
            src="https://investeq.in/images/image1.png"
            className="absolute -left-8 top-0 w-28 sm:w-36 animate-float z-20 drop-shadow-2xl"
            style={{
              filter:
                "drop-shadow(0 0 20px rgba(229,107,21,0.4)) drop-shadow(0 20px 40px rgba(0,0,0,0.5))"
            }}
            onerror="this.style.display='none'"
            alt="partner"
          />
          <img
            src="https://investeq.in/images/image2.png"
            className="absolute -right-4 bottom-10 w-24 sm:w-32 animate-float z-20 drop-shadow-2xl"
            style={{
              filter:
                "drop-shadow(0 0 20px rgba(229,107,21,0.35)) drop-shadow(0 20px 40px rgba(0,0,0,0.5))"
            }}
            onerror="this.style.display='none'"
            alt="partner"
          />
          {/* Glow ring behind phone */}
          <div className="absolute w-80 h-80 rounded-full bg-[#E56B15] opacity-10 blur-3xl animate-glow" />
          {/* Sticky Phone Container */}
          <div className="scroll-phone-container z-10">
            {/* Phone Mockup */}
            <div className="phone-mockup animate-float">
              {/* Shine overlay */}
              <div
                className="absolute inset-0 rounded-[38px] pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 60%)"
                }}
              />
              {/* Side buttons */}
              <div className="absolute -right-1 top-24 w-1 h-12 bg-[#333] rounded-l-full" />
              <div className="absolute -left-1 top-20 w-1 h-8 bg-[#333] rounded-r-full" />
              <div className="absolute -left-1 top-32 w-1 h-8 bg-[#333] rounded-r-full" />
              {/* Screen */}
              <div className="phone-screen">
                {/* Notch */}
                <div className="phone-notch" />
                {/* Dashboard Content */}
                <div className="px-3 pb-4 space-y-2.5 overflow-hidden">
                  {/* Header */}
                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <div className="text-[9px] text-white/40">Portfolio</div>
                      <div className="text-base font-black text-white">
                        $48,240.50
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-green-500/15 px-2 py-1 rounded-lg">
                      <span className="text-green-400 text-[9px] font-bold">
                        ▲ 12.4%
                      </span>
                    </div>
                  </div>
                  {/* Chart */}
                  <div className="glass-orange rounded-2xl p-2.5">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[9px] text-white/60">BTC/USD</span>
                      <div className="flex gap-1">
                        <span className="text-[7px] glass px-1.5 py-0.5 rounded text-white/40">
                          1H
                        </span>
                        <span className="text-[7px] bg-[#E56B15]/20 border border-[#E56B15]/40 px-1.5 py-0.5 rounded text-[#E56B15]">
                          1D
                        </span>
                        <span className="text-[7px] glass px-1.5 py-0.5 rounded text-white/40">
                          1W
                        </span>
                      </div>
                    </div>
                    <svg viewBox="0 0 220 70" className="w-full h-16">
                      <defs>
                        <linearGradient
                          id="chartGrad"
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop
                            offset="0%"
                            stopColor="#E56B15"
                            stopOpacity="0.4"
                          />
                          <stop
                            offset="100%"
                            stopColor="#E56B15"
                            stopOpacity={0}
                          />
                        </linearGradient>
                        <filter id="glow">
                          <feGaussianBlur
                            stdDeviation={2}
                            result="coloredBlur"
                          />
                          <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>
                      {/* Area fill */}
                      <path
                        d="M0,60 L20,50 L40,45 L60,35 L80,38 L100,28 L120,22 L140,18 L160,24 L180,15 L200,10 L220,8 L220,70 L0,70 Z"
                        fill="url(#chartGrad)"
                      />
                      {/* Line */}
                      <path
                        className="chart-line"
                        d="M0,60 L20,50 L40,45 L60,35 L80,38 L100,28 L120,22 L140,18 L160,24 L180,15 L200,10 L220,8"
                        fill="none"
                        stroke="#E56B15"
                        strokeWidth={2}
                        filter="url(#glow)"
                        strokeDasharray={500}
                        strokeDashoffset={0}
                      />
                      {/* Dot */}
                      <circle
                        cx={220}
                        cy={8}
                        r={3}
                        fill="#E56B15"
                        filter="url(#glow)"
                      />
                      <circle
                        cx={220}
                        cy={8}
                        r={6}
                        fill="#E56B15"
                        opacity="0.2"
                      />
                    </svg>
                  </div>
                  {/* Assets List */}
                  <div className="space-y-1.5">
                    {/* BTC */}
                    <div className="flex items-center justify-between glass rounded-xl px-2.5 py-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-[#F7931A] flex items-center justify-center text-[8px] font-black text-white">
                          ₿
                        </div>
                        <div>
                          <div className="text-[9px] font-semibold">BTC</div>
                          <div className="text-[7px] text-white/40">
                            Bitcoin
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[9px] font-bold">$67,430</div>
                        <div className="text-[7px] text-green-400">▲ 2.4%</div>
                      </div>
                    </div>
                    {/* ETH */}
                    <div className="flex items-center justify-between glass rounded-xl px-2.5 py-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-[#627EEA] flex items-center justify-center text-[8px] font-black text-white">
                          Ξ
                        </div>
                        <div>
                          <div className="text-[9px] font-semibold">ETH</div>
                          <div className="text-[7px] text-white/40">
                            Ethereum
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[9px] font-bold">$3,280</div>
                        <div className="text-[7px] text-red-400">▼ 0.8%</div>
                      </div>
                    </div>
                    {/* SOL */}
                    <div className="flex items-center justify-between glass rounded-xl px-2.5 py-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-green-400 flex items-center justify-center text-[8px] font-black text-white">
                          S
                        </div>
                        <div>
                          <div className="text-[9px] font-semibold">SOL</div>
                          <div className="text-[7px] text-white/40">Solana</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[9px] font-bold">$182.40</div>
                        <div className="text-[7px] text-green-400">▲ 5.6%</div>
                      </div>
                    </div>
                  </div>
                  {/* Buy/Sell Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button className="bg-green-500 rounded-xl py-2 text-[10px] font-bold text-white hover:bg-green-400 transition-colors">
                      ▲ BUY
                    </button>
                    <button className="bg-red-500 rounded-xl py-2 text-[10px] font-bold text-white hover:bg-red-400 transition-colors">
                      ▼ SELL
                    </button>
                  </div>
                  {/* Logo badge */}
                  <div className="text-center">
                    <span className="text-[18px] text-[#E56B15] font-bold tracking-widest">
                      TRADEFLEX
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating stat badges */}
            <div className="absolute -left-16 top-24 glass-orange px-3 py-2 rounded-xl border border-[#E56B15]/20 stat-badge hidden sm:block">
              <div className="text-[9px] text-white/50">Live P&amp;L</div>
              <div className="text-sm font-black text-green-400">+$1,420</div>
            </div>
            <div
              className="absolute -right-14 bottom-28 glass px-3 py-2 rounded-xl border border-white/10 stat-badge hidden sm:block"
              style={{ animationDelay: "1.5s" }}
            >
              <div className="text-[9px] text-white/50">Win Rate</div>
              <div className="text-sm font-black text-[#E56B15]">78.3%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  )
}

export default HeroSection
