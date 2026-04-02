import React from 'react'

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
    <div className="orb w-80 h-80 bg-[#E56B15] opacity-5 top-0 left-0" />
    {/* Section header (unchanged) */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 glass-orange px-4 py-1.5 rounded-full mb-5">
          <span className="text-xs text-[#E56B15] font-medium tracking-widest uppercase">
            Reviews
          </span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-black">
          What Traders <span className="grad-text">Say</span>
        </h2>
        <p className="mt-4 text-white/50 text-base max-w-lg mx-auto">
          Real stories from real traders who transformed their financial journey
          with TradeFlex.
        </p>
      </div>
    </div>
    {/*
    SLIDER ARCHITECTURE
    ─────────────────────────────────────────────────────
    .slider-viewport   → clips overflow + edge fade mask + triggers pause-on-hover
.slider-scroll-layer → overflow-x:auto for manual touch/mouse scroll + snap
  .slider-track      → flex row, animated translateX(-50%) for seamless loop
                       Contains TWO identical copies of all 20 cards.
                       translateX(-50%) = shift by exactly one full copy → loop.
    ─────────────────────────────────────────────────────
  */}
    <div className="slider-viewport">
      <div className="slider-scroll-layer">
        <div className="slider-track">
          {/* ═══════════════ SET 1 (original) ═══════════════ */}
          {/* 1 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                RJ
              </div>
              <div>
                <div className="text-sm font-semibold">Rahul Joshi</div>
                <div className="text-xs text-white/40">Mumbai, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex completely changed how I approach trading. The
              real-time alerts and smart charts helped me double my portfolio in
              6 months!"
            </p>
          </div>
          {/* 2 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                SM
              </div>
              <div>
                <div className="text-sm font-semibold">Sarah Mitchell</div>
                <div className="text-xs text-white/40">New York, US</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The automated trading bots are absolutely incredible. Set it up
              once and watch your money work. Customer support is world-class."
            </p>
          </div>
          {/* 3 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                AK
              </div>
              <div>
                <div className="text-sm font-semibold">Arjun Kumar</div>
                <div className="text-xs text-white/40">Delhi, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Best crypto trading platform I've ever used. Zero lag, instant
              execution, and the portfolio tracker is gorgeous. Highly
              recommend!"
            </p>
          </div>
          {/* 4 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-red-400 flex items-center justify-center text-sm font-bold flex-shrink-0">
                LP
              </div>
              <div>
                <div className="text-sm font-semibold">Lisa Park</div>
                <div className="text-xs text-white/40">Seoul, KR</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex has a stunning UI and even better performance. I
              switched from 3 other apps to just this one. No regrets
              whatsoever!"
            </p>
          </div>
          {/* 5 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                DT
              </div>
              <div>
                <div className="text-sm font-semibold">Dev Thakur</div>
                <div className="text-xs text-white/40">Bangalore, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Phenomenal platform for both beginners and pros. The learning
              resources and community forums helped me become a confident
              trader."
            </p>
          </div>
          {/* 6 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                MB
              </div>
              <div>
                <div className="text-sm font-semibold">Marco Bianchi</div>
                <div className="text-xs text-white/40">Milan, IT</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The copy trading feature is a game changer. I followed top
              traders and made consistent profits from day one. Worth every
              penny!"
            </p>
          </div>
          {/* 7 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                PV
              </div>
              <div>
                <div className="text-sm font-semibold">Priya Verma</div>
                <div className="text-xs text-white/40">Pune, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Security is top-notch. My assets feel safe here. The 2FA and cold
              wallet storage give me peace of mind I never had before."
            </p>
          </div>
          {/* 8 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-orange-400 flex items-center justify-center text-sm font-bold flex-shrink-0">
                JW
              </div>
              <div>
                <div className="text-sm font-semibold">James Wilson</div>
                <div className="text-xs text-white/40">London, UK</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Fast execution, low fees, brilliant charts. TradeFlex is the only
              platform I trust for my daily stock trades. Absolutely stellar!"
            </p>
          </div>
          {/* 9 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-green-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                NR
              </div>
              <div>
                <div className="text-sm font-semibold">Nisha Rao</div>
                <div className="text-xs text-white/40">Chennai, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The AI insights feature predicted the BTC rally before it
              happened. I made huge gains. TradeFlex is simply the smartest
              platform!"
            </p>
          </div>
          {/* 10 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-blue-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                TN
              </div>
              <div>
                <div className="text-sm font-semibold">Takeshi Nakamura</div>
                <div className="text-xs text-white/40">Tokyo, JP</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Clean interface, powerful features. The forex trading tools are
              exceptional. I've tripled my investment in under a year with
              TradeFlex."
            </p>
          </div>
          {/* 11 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-300 to-yellow-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                KS
              </div>
              <div>
                <div className="text-sm font-semibold">Kavya Sharma</div>
                <div className="text-xs text-white/40">Hyderabad, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex turned me from a passive saver into an active investor.
              The beginner mode is super helpful and the transition to pro mode
              is seamless."
            </p>
          </div>
          {/* 12 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-lime-400 to-green-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                OA
              </div>
              <div>
                <div className="text-sm font-semibold">Oliver Adams</div>
                <div className="text-xs text-white/40">Sydney, AU</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The mobile app is just as powerful as the desktop version. I
              trade on the go without missing a beat. Notifications are
              perfectly timed."
            </p>
          </div>
          {/* 13 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                FM
              </div>
              <div>
                <div className="text-sm font-semibold">Fatima Malik</div>
                <div className="text-xs text-white/40">Dubai, UAE</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Compliance-ready, shariah-friendly options available. TradeFlex
              cares about all traders. The support team is incredibly
              responsive."
            </p>
          </div>
          {/* 14 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-cyan-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                CL
              </div>
              <div>
                <div className="text-sm font-semibold">Carlos Lopez</div>
                <div className="text-xs text-white/40">Mexico City, MX</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The risk management tools saved me from massive losses during the
              market crash. Stop-loss and alerts worked perfectly. Brilliant
              platform!"
            </p>
          </div>
          {/* 15 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                SK
              </div>
              <div>
                <div className="text-sm font-semibold">Sunita Kaur</div>
                <div className="text-xs text-white/40">Chandigarh, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Instant withdrawals and deposits. No hidden fees. TradeFlex is
              completely transparent with pricing. My trust level is 10/10!"
            </p>
          </div>
          {/* 16 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-purple-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                HM
              </div>
              <div>
                <div className="text-sm font-semibold">Hans Mueller</div>
                <div className="text-xs text-white/40">Berlin, DE</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "As a hedge fund analyst, I need precision tools. TradeFlex
              delivers institutional-grade analytics at a fraction of the cost.
              Impressive!"
            </p>
          </div>
          {/* 17 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                RC
              </div>
              <div>
                <div className="text-sm font-semibold">Riya Chopra</div>
                <div className="text-xs text-white/40">Kolkata, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The social trading feature let me follow pro traders and learn
              while earning. My portfolio grew 40% in just three months.
              Life-changing!"
            </p>
          </div>
          {/* 18 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-fuchsia-400 to-pink-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                AG
              </div>
              <div>
                <div className="text-sm font-semibold">Ahmed Ghazi</div>
                <div className="text-xs text-white/40">Cairo, EG</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Multi-language support, 24/7 live chat, and blazing-fast trades.
              TradeFlex serves global traders with local sensitivity. Love it!"
            </p>
          </div>
          {/* 19 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-300 to-rose-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                VK
              </div>
              <div>
                <div className="text-sm font-semibold">Vikram Khanna</div>
                <div className="text-xs text-white/40">Jaipur, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Detailed performance reports, tax calculation tools, and
              pro-level analytics. TradeFlex thinks of everything. My accountant
              loves it too!"
            </p>
          </div>
          {/* 20 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-300 to-indigo-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                SW
              </div>
              <div>
                <div className="text-sm font-semibold">Sophie Wang</div>
                <div className="text-xs text-white/40">Singapore, SG</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex is in a class of its own. Beautiful design, lightning
              execution, and AI that actually works. I recommend it to every
              trader I know!"
            </p>
          </div>
          {/* ═══════════════ SET 2 (duplicate — enables seamless loop) ═══════════════ */}
          {/* 1 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                RJ
              </div>
              <div>
                <div className="text-sm font-semibold">Rahul Joshi</div>
                <div className="text-xs text-white/40">Mumbai, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex completely changed how I approach trading. The
              real-time alerts and smart charts helped me double my portfolio in
              6 months!"
            </p>
          </div>
          {/* 2 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                SM
              </div>
              <div>
                <div className="text-sm font-semibold">Sarah Mitchell</div>
                <div className="text-xs text-white/40">New York, US</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The automated trading bots are absolutely incredible. Set it up
              once and watch your money work. Customer support is world-class."
            </p>
          </div>
          {/* 3 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                AK
              </div>
              <div>
                <div className="text-sm font-semibold">Arjun Kumar</div>
                <div className="text-xs text-white/40">Delhi, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Best crypto trading platform I've ever used. Zero lag, instant
              execution, and the portfolio tracker is gorgeous. Highly
              recommend!"
            </p>
          </div>
          {/* 4 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-red-400 flex items-center justify-center text-sm font-bold flex-shrink-0">
                LP
              </div>
              <div>
                <div className="text-sm font-semibold">Lisa Park</div>
                <div className="text-xs text-white/40">Seoul, KR</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex has a stunning UI and even better performance. I
              switched from 3 other apps to just this one. No regrets
              whatsoever!"
            </p>
          </div>
          {/* 5 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                DT
              </div>
              <div>
                <div className="text-sm font-semibold">Dev Thakur</div>
                <div className="text-xs text-white/40">Bangalore, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Phenomenal platform for both beginners and pros. The learning
              resources and community forums helped me become a confident
              trader."
            </p>
          </div>
          {/* 6 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                MB
              </div>
              <div>
                <div className="text-sm font-semibold">Marco Bianchi</div>
                <div className="text-xs text-white/40">Milan, IT</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The copy trading feature is a game changer. I followed top
              traders and made consistent profits from day one. Worth every
              penny!"
            </p>
          </div>
          {/* 7 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                PV
              </div>
              <div>
                <div className="text-sm font-semibold">Priya Verma</div>
                <div className="text-xs text-white/40">Pune, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Security is top-notch. My assets feel safe here. The 2FA and cold
              wallet storage give me peace of mind I never had before."
            </p>
          </div>
          {/* 8 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-orange-400 flex items-center justify-center text-sm font-bold flex-shrink-0">
                JW
              </div>
              <div>
                <div className="text-sm font-semibold">James Wilson</div>
                <div className="text-xs text-white/40">London, UK</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Fast execution, low fees, brilliant charts. TradeFlex is the only
              platform I trust for my daily stock trades. Absolutely stellar!"
            </p>
          </div>
          {/* 9 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-green-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                NR
              </div>
              <div>
                <div className="text-sm font-semibold">Nisha Rao</div>
                <div className="text-xs text-white/40">Chennai, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The AI insights feature predicted the BTC rally before it
              happened. I made huge gains. TradeFlex is simply the smartest
              platform!"
            </p>
          </div>
          {/* 10 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-blue-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                TN
              </div>
              <div>
                <div className="text-sm font-semibold">Takeshi Nakamura</div>
                <div className="text-xs text-white/40">Tokyo, JP</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Clean interface, powerful features. The forex trading tools are
              exceptional. I've tripled my investment in under a year with
              TradeFlex."
            </p>
          </div>
          {/* 11 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-300 to-yellow-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                KS
              </div>
              <div>
                <div className="text-sm font-semibold">Kavya Sharma</div>
                <div className="text-xs text-white/40">Hyderabad, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex turned me from a passive saver into an active investor.
              The beginner mode is super helpful and the transition to pro mode
              is seamless."
            </p>
          </div>
          {/* 12 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-lime-400 to-green-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                OA
              </div>
              <div>
                <div className="text-sm font-semibold">Oliver Adams</div>
                <div className="text-xs text-white/40">Sydney, AU</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The mobile app is just as powerful as the desktop version. I
              trade on the go without missing a beat. Notifications are
              perfectly timed."
            </p>
          </div>
          {/* 13 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                FM
              </div>
              <div>
                <div className="text-sm font-semibold">Fatima Malik</div>
                <div className="text-xs text-white/40">Dubai, UAE</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Compliance-ready, shariah-friendly options available. TradeFlex
              cares about all traders. The support team is incredibly
              responsive."
            </p>
          </div>
          {/* 14 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-cyan-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                CL
              </div>
              <div>
                <div className="text-sm font-semibold">Carlos Lopez</div>
                <div className="text-xs text-white/40">Mexico City, MX</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The risk management tools saved me from massive losses during the
              market crash. Stop-loss and alerts worked perfectly. Brilliant
              platform!"
            </p>
          </div>
          {/* 15 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                SK
              </div>
              <div>
                <div className="text-sm font-semibold">Sunita Kaur</div>
                <div className="text-xs text-white/40">Chandigarh, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Instant withdrawals and deposits. No hidden fees. TradeFlex is
              completely transparent with pricing. My trust level is 10/10!"
            </p>
          </div>
          {/* 16 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-purple-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                HM
              </div>
              <div>
                <div className="text-sm font-semibold">Hans Mueller</div>
                <div className="text-xs text-white/40">Berlin, DE</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "As a hedge fund analyst, I need precision tools. TradeFlex
              delivers institutional-grade analytics at a fraction of the cost.
              Impressive!"
            </p>
          </div>
          {/* 17 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                RC
              </div>
              <div>
                <div className="text-sm font-semibold">Riya Chopra</div>
                <div className="text-xs text-white/40">Kolkata, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The social trading feature let me follow pro traders and learn
              while earning. My portfolio grew 40% in just three months.
              Life-changing!"
            </p>
          </div>
          {/* 18 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-fuchsia-400 to-pink-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                AG
              </div>
              <div>
                <div className="text-sm font-semibold">Ahmed Ghazi</div>
                <div className="text-xs text-white/40">Cairo, EG</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Multi-language support, 24/7 live chat, and blazing-fast trades.
              TradeFlex serves global traders with local sensitivity. Love it!"
            </p>
          </div>
          {/* 19 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-300 to-rose-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                VK
              </div>
              <div>
                <div className="text-sm font-semibold">Vikram Khanna</div>
                <div className="text-xs text-white/40">Jaipur, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Detailed performance reports, tax calculation tools, and
              pro-level analytics. TradeFlex thinks of everything. My accountant
              loves it too!"
            </p>
          </div>
          {/* 20 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-300 to-indigo-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                SW
              </div>
              <div>
                <div className="text-sm font-semibold">Sophie Wang</div>
                <div className="text-xs text-white/40">Singapore, SG</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex is in a class of its own. Beautiful design, lightning
              execution, and AI that actually works. I recommend it to every
              trader I know!"
            </p>
          </div>
        </div>
        {/* /.slider-track */}
      </div>
      {/* /.slider-scroll-layer */}
    </div>

    <div className="slider-viewport">
      <div className="slider-scroll-layer">
        <div className="slider-track-reverse">
          {/* ═══════════════ SET 1 (original) ═══════════════ */}
          {/* 1 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                RJ
              </div>
              <div>
                <div className="text-sm font-semibold">Rahul Joshi</div>
                <div className="text-xs text-white/40">Mumbai, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex completely changed how I approach trading. The
              real-time alerts and smart charts helped me double my portfolio in
              6 months!"
            </p>
          </div>
          {/* 2 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                SM
              </div>
              <div>
                <div className="text-sm font-semibold">Sarah Mitchell</div>
                <div className="text-xs text-white/40">New York, US</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The automated trading bots are absolutely incredible. Set it up
              once and watch your money work. Customer support is world-class."
            </p>
          </div>
          {/* 3 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                AK
              </div>
              <div>
                <div className="text-sm font-semibold">Arjun Kumar</div>
                <div className="text-xs text-white/40">Delhi, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Best crypto trading platform I've ever used. Zero lag, instant
              execution, and the portfolio tracker is gorgeous. Highly
              recommend!"
            </p>
          </div>
          {/* 4 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-red-400 flex items-center justify-center text-sm font-bold flex-shrink-0">
                LP
              </div>
              <div>
                <div className="text-sm font-semibold">Lisa Park</div>
                <div className="text-xs text-white/40">Seoul, KR</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex has a stunning UI and even better performance. I
              switched from 3 other apps to just this one. No regrets
              whatsoever!"
            </p>
          </div>
          {/* 5 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                DT
              </div>
              <div>
                <div className="text-sm font-semibold">Dev Thakur</div>
                <div className="text-xs text-white/40">Bangalore, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Phenomenal platform for both beginners and pros. The learning
              resources and community forums helped me become a confident
              trader."
            </p>
          </div>
          {/* 6 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                MB
              </div>
              <div>
                <div className="text-sm font-semibold">Marco Bianchi</div>
                <div className="text-xs text-white/40">Milan, IT</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The copy trading feature is a game changer. I followed top
              traders and made consistent profits from day one. Worth every
              penny!"
            </p>
          </div>
          {/* 7 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                PV
              </div>
              <div>
                <div className="text-sm font-semibold">Priya Verma</div>
                <div className="text-xs text-white/40">Pune, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Security is top-notch. My assets feel safe here. The 2FA and cold
              wallet storage give me peace of mind I never had before."
            </p>
          </div>
          {/* 8 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-orange-400 flex items-center justify-center text-sm font-bold flex-shrink-0">
                JW
              </div>
              <div>
                <div className="text-sm font-semibold">James Wilson</div>
                <div className="text-xs text-white/40">London, UK</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Fast execution, low fees, brilliant charts. TradeFlex is the only
              platform I trust for my daily stock trades. Absolutely stellar!"
            </p>
          </div>
          {/* 9 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-green-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                NR
              </div>
              <div>
                <div className="text-sm font-semibold">Nisha Rao</div>
                <div className="text-xs text-white/40">Chennai, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The AI insights feature predicted the BTC rally before it
              happened. I made huge gains. TradeFlex is simply the smartest
              platform!"
            </p>
          </div>
          {/* 10 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-blue-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                TN
              </div>
              <div>
                <div className="text-sm font-semibold">Takeshi Nakamura</div>
                <div className="text-xs text-white/40">Tokyo, JP</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Clean interface, powerful features. The forex trading tools are
              exceptional. I've tripled my investment in under a year with
              TradeFlex."
            </p>
          </div>
          {/* 11 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-300 to-yellow-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                KS
              </div>
              <div>
                <div className="text-sm font-semibold">Kavya Sharma</div>
                <div className="text-xs text-white/40">Hyderabad, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex turned me from a passive saver into an active investor.
              The beginner mode is super helpful and the transition to pro mode
              is seamless."
            </p>
          </div>
          {/* 12 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-lime-400 to-green-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                OA
              </div>
              <div>
                <div className="text-sm font-semibold">Oliver Adams</div>
                <div className="text-xs text-white/40">Sydney, AU</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The mobile app is just as powerful as the desktop version. I
              trade on the go without missing a beat. Notifications are
              perfectly timed."
            </p>
          </div>
          {/* 13 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                FM
              </div>
              <div>
                <div className="text-sm font-semibold">Fatima Malik</div>
                <div className="text-xs text-white/40">Dubai, UAE</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Compliance-ready, shariah-friendly options available. TradeFlex
              cares about all traders. The support team is incredibly
              responsive."
            </p>
          </div>
          {/* 14 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-cyan-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                CL
              </div>
              <div>
                <div className="text-sm font-semibold">Carlos Lopez</div>
                <div className="text-xs text-white/40">Mexico City, MX</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The risk management tools saved me from massive losses during the
              market crash. Stop-loss and alerts worked perfectly. Brilliant
              platform!"
            </p>
          </div>
          {/* 15 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                SK
              </div>
              <div>
                <div className="text-sm font-semibold">Sunita Kaur</div>
                <div className="text-xs text-white/40">Chandigarh, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Instant withdrawals and deposits. No hidden fees. TradeFlex is
              completely transparent with pricing. My trust level is 10/10!"
            </p>
          </div>
          {/* 16 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-purple-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                HM
              </div>
              <div>
                <div className="text-sm font-semibold">Hans Mueller</div>
                <div className="text-xs text-white/40">Berlin, DE</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "As a hedge fund analyst, I need precision tools. TradeFlex
              delivers institutional-grade analytics at a fraction of the cost.
              Impressive!"
            </p>
          </div>
          {/* 17 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                RC
              </div>
              <div>
                <div className="text-sm font-semibold">Riya Chopra</div>
                <div className="text-xs text-white/40">Kolkata, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The social trading feature let me follow pro traders and learn
              while earning. My portfolio grew 40% in just three months.
              Life-changing!"
            </p>
          </div>
          {/* 18 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-fuchsia-400 to-pink-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                AG
              </div>
              <div>
                <div className="text-sm font-semibold">Ahmed Ghazi</div>
                <div className="text-xs text-white/40">Cairo, EG</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Multi-language support, 24/7 live chat, and blazing-fast trades.
              TradeFlex serves global traders with local sensitivity. Love it!"
            </p>
          </div>
          {/* 19 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-300 to-rose-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                VK
              </div>
              <div>
                <div className="text-sm font-semibold">Vikram Khanna</div>
                <div className="text-xs text-white/40">Jaipur, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Detailed performance reports, tax calculation tools, and
              pro-level analytics. TradeFlex thinks of everything. My accountant
              loves it too!"
            </p>
          </div>
          {/* 20 */}
          <div className="test-card glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-300 to-indigo-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                SW
              </div>
              <div>
                <div className="text-sm font-semibold">Sophie Wang</div>
                <div className="text-xs text-white/40">Singapore, SG</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex is in a class of its own. Beautiful design, lightning
              execution, and AI that actually works. I recommend it to every
              trader I know!"
            </p>
          </div>
          {/* ═══════════════ SET 2 (duplicate — enables seamless loop) ═══════════════ */}
          {/* 1 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                RJ
              </div>
              <div>
                <div className="text-sm font-semibold">Rahul Joshi</div>
                <div className="text-xs text-white/40">Mumbai, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex completely changed how I approach trading. The
              real-time alerts and smart charts helped me double my portfolio in
              6 months!"
            </p>
          </div>
          {/* 2 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                SM
              </div>
              <div>
                <div className="text-sm font-semibold">Sarah Mitchell</div>
                <div className="text-xs text-white/40">New York, US</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The automated trading bots are absolutely incredible. Set it up
              once and watch your money work. Customer support is world-class."
            </p>
          </div>
          {/* 3 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                AK
              </div>
              <div>
                <div className="text-sm font-semibold">Arjun Kumar</div>
                <div className="text-xs text-white/40">Delhi, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Best crypto trading platform I've ever used. Zero lag, instant
              execution, and the portfolio tracker is gorgeous. Highly
              recommend!"
            </p>
          </div>
          {/* 4 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-red-400 flex items-center justify-center text-sm font-bold flex-shrink-0">
                LP
              </div>
              <div>
                <div className="text-sm font-semibold">Lisa Park</div>
                <div className="text-xs text-white/40">Seoul, KR</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex has a stunning UI and even better performance. I
              switched from 3 other apps to just this one. No regrets
              whatsoever!"
            </p>
          </div>
          {/* 5 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                DT
              </div>
              <div>
                <div className="text-sm font-semibold">Dev Thakur</div>
                <div className="text-xs text-white/40">Bangalore, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Phenomenal platform for both beginners and pros. The learning
              resources and community forums helped me become a confident
              trader."
            </p>
          </div>
          {/* 6 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                MB
              </div>
              <div>
                <div className="text-sm font-semibold">Marco Bianchi</div>
                <div className="text-xs text-white/40">Milan, IT</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The copy trading feature is a game changer. I followed top
              traders and made consistent profits from day one. Worth every
              penny!"
            </p>
          </div>
          {/* 7 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                PV
              </div>
              <div>
                <div className="text-sm font-semibold">Priya Verma</div>
                <div className="text-xs text-white/40">Pune, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Security is top-notch. My assets feel safe here. The 2FA and cold
              wallet storage give me peace of mind I never had before."
            </p>
          </div>
          {/* 8 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-orange-400 flex items-center justify-center text-sm font-bold flex-shrink-0">
                JW
              </div>
              <div>
                <div className="text-sm font-semibold">James Wilson</div>
                <div className="text-xs text-white/40">London, UK</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Fast execution, low fees, brilliant charts. TradeFlex is the only
              platform I trust for my daily stock trades. Absolutely stellar!"
            </p>
          </div>
          {/* 9 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-green-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                NR
              </div>
              <div>
                <div className="text-sm font-semibold">Nisha Rao</div>
                <div className="text-xs text-white/40">Chennai, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The AI insights feature predicted the BTC rally before it
              happened. I made huge gains. TradeFlex is simply the smartest
              platform!"
            </p>
          </div>
          {/* 10 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-blue-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                TN
              </div>
              <div>
                <div className="text-sm font-semibold">Takeshi Nakamura</div>
                <div className="text-xs text-white/40">Tokyo, JP</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Clean interface, powerful features. The forex trading tools are
              exceptional. I've tripled my investment in under a year with
              TradeFlex."
            </p>
          </div>
          {/* 11 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-300 to-yellow-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                KS
              </div>
              <div>
                <div className="text-sm font-semibold">Kavya Sharma</div>
                <div className="text-xs text-white/40">Hyderabad, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex turned me from a passive saver into an active investor.
              The beginner mode is super helpful and the transition to pro mode
              is seamless."
            </p>
          </div>
          {/* 12 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-lime-400 to-green-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                OA
              </div>
              <div>
                <div className="text-sm font-semibold">Oliver Adams</div>
                <div className="text-xs text-white/40">Sydney, AU</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The mobile app is just as powerful as the desktop version. I
              trade on the go without missing a beat. Notifications are
              perfectly timed."
            </p>
          </div>
          {/* 13 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                FM
              </div>
              <div>
                <div className="text-sm font-semibold">Fatima Malik</div>
                <div className="text-xs text-white/40">Dubai, UAE</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Compliance-ready, shariah-friendly options available. TradeFlex
              cares about all traders. The support team is incredibly
              responsive."
            </p>
          </div>
          {/* 14 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-cyan-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                CL
              </div>
              <div>
                <div className="text-sm font-semibold">Carlos Lopez</div>
                <div className="text-xs text-white/40">Mexico City, MX</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The risk management tools saved me from massive losses during the
              market crash. Stop-loss and alerts worked perfectly. Brilliant
              platform!"
            </p>
          </div>
          {/* 15 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                SK
              </div>
              <div>
                <div className="text-sm font-semibold">Sunita Kaur</div>
                <div className="text-xs text-white/40">Chandigarh, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Instant withdrawals and deposits. No hidden fees. TradeFlex is
              completely transparent with pricing. My trust level is 10/10!"
            </p>
          </div>
          {/* 16 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-purple-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                HM
              </div>
              <div>
                <div className="text-sm font-semibold">Hans Mueller</div>
                <div className="text-xs text-white/40">Berlin, DE</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "As a hedge fund analyst, I need precision tools. TradeFlex
              delivers institutional-grade analytics at a fraction of the cost.
              Impressive!"
            </p>
          </div>
          {/* 17 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                RC
              </div>
              <div>
                <div className="text-sm font-semibold">Riya Chopra</div>
                <div className="text-xs text-white/40">Kolkata, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "The social trading feature let me follow pro traders and learn
              while earning. My portfolio grew 40% in just three months.
              Life-changing!"
            </p>
          </div>
          {/* 18 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-fuchsia-400 to-pink-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                AG
              </div>
              <div>
                <div className="text-sm font-semibold">Ahmed Ghazi</div>
                <div className="text-xs text-white/40">Cairo, EG</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Multi-language support, 24/7 live chat, and blazing-fast trades.
              TradeFlex serves global traders with local sensitivity. Love it!"
            </p>
          </div>
          {/* 19 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-300 to-rose-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                VK
              </div>
              <div>
                <div className="text-sm font-semibold">Vikram Khanna</div>
                <div className="text-xs text-white/40">Jaipur, IN</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "Detailed performance reports, tax calculation tools, and
              pro-level analytics. TradeFlex thinks of everything. My accountant
              loves it too!"
            </p>
          </div>
          {/* 20 dup */}
          <div
            className="test-card glass rounded-2xl p-5 border border-white/5"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-300 to-indigo-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                SW
              </div>
              <div>
                <div className="text-sm font-semibold">Sophie Wang</div>
                <div className="text-xs text-white/40">Singapore, SG</div>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2 text-base">⭐⭐⭐⭐⭐</div>
            <p className="text-xs text-white/55 leading-relaxed">
              "TradeFlex is in a class of its own. Beautiful design, lightning
              execution, and AI that actually works. I recommend it to every
              trader I know!"
            </p>
          </div>
        </div>
        {/* /.slider-track */}
      </div>
      {/* /.slider-scroll-layer */}
    </div>
    {/* /.slider-viewport */}
    {/* Hint label */}
    <p className="text-center text-xs text-white/20 mt-6 tracking-widest">
      HOVER TO PAUSE &nbsp;·&nbsp; DRAG TO EXPLORE
    </p>
  </section>
  )
}

export default Testimonials
