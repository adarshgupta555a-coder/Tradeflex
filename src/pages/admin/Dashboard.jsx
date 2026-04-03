import React from 'react'
import "../../css/dashboard.css"
const Dashboard = () => {
  return (
    <>
  {/* Fixed ambient orbs */}
  <div className="orb w-96 h-96 bg-[#E56B15] opacity-[0.06] top-0 left-60" />
  <div className="orb w-80 h-80 bg-[#E56B15] opacity-[0.04] bottom-10 right-10" />
  {/* ════════════════════════════════
     SIDEBAR
════════════════════════════════ */}
  <input type="checkbox" id="sidebar-toggle" className="hidden" />
  <div className="sidebar-overlay" />
  <aside className="sidebar">
    {/* Logo */}
    <div className="px-5 py-5 border-b border-white/[0.05]">
      <a href="tradeflex.html" className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl shimmer-btn flex items-center justify-center shadow-lg flex-shrink-0">
          <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
            <path
              d="M3 17l4-8 4 4 4-6 4 4"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx={18} cy={6} r={2} fill="white" />
          </svg>
        </div>
        <div>
          <div className="text-base font-black grad-text leading-none">
            TradeFlex
          </div>
          <div className="text-[9px] text-white/25 font-medium tracking-widest mt-0.5">
            ADMIN PANEL
          </div>
        </div>
      </a>
    </div>
    {/* Nav */}
    <nav className="flex-1 px-4 py-5 space-y-1 overflow-y-auto">
      <div className="text-[9px] text-white/20 font-bold tracking-widest uppercase px-3 mb-3">
        Main
      </div>
      <a href="#" className="sidebar-link active">
        <svg
          className="nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <rect x={3} y={3} width={7} height={7} rx={1} />
          <rect x={14} y={3} width={7} height={7} rx={1} />
          <rect x={3} y={14} width={7} height={7} rx={1} />
          <rect x={14} y={14} width={7} height={7} rx={1} />
        </svg>
        Dashboard
      </a>
      <a href="tradeflex.html" className="sidebar-link">
        <svg
          className="nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
        Home
      </a>
      <a href="#users-section" className="sidebar-link">
        <svg
          className="nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx={9} cy={7} r={4} />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
        Users
      </a>
      <div className="text-[9px] text-white/20 font-bold tracking-widest uppercase px-3 mb-3 mt-5">
        Platform
      </div>
      <a href="#" className="sidebar-link">
        <svg
          className="nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
        </svg>
        Analytics
      </a>
      <a href="#" className="sidebar-link">
        <svg
          className="nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <circle cx={12} cy={12} r={3} />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
        </svg>
        Live Trades
      </a>
      <a href="#" className="sidebar-link">
        <svg
          className="nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
        Security
      </a>
      <div className="text-[9px] text-white/20 font-bold tracking-widest uppercase px-3 mb-3 mt-5">
        Account
      </div>
      <a href="tradeflex-register.html" className="sidebar-link">
        <svg
          className="nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx={12} cy={7} r={4} />
        </svg>
        Register
      </a>
      <a href="#" className="sidebar-link">
        <svg
          className="nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <circle cx={12} cy={12} r={3} />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
        Settings
      </a>
    </nav>
    {/* Admin profile */}
    <div className="px-4 py-4 border-t border-white/[0.05]">
      <div className="flex items-center gap-3 glass rounded-2xl p-3">
        <div className="w-9 h-9 rounded-xl shimmer-btn flex items-center justify-center text-xs font-black text-white flex-shrink-0">
          AD
        </div>
        <div className="overflow-hidden">
          <div className="text-xs font-semibold text-white/90 truncate">
            Admin User
          </div>
          <div className="text-[10px] text-white/30 truncate">
            admin@tradeflex.io
          </div>
        </div>
        <div className="ml-auto w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
      </div>
    </div>
  </aside>
  {/* ════════════════════════════════
     MAIN CONTENT
════════════════════════════════ */}
  <div className="main-wrap relative z-10">
    {/* ── TOP BAR ── */}
    <header className="topbar px-6 py-3.5 flex items-center justify-between gap-4">
      {/* Mobile sidebar toggle */}
      <label
        htmlFor="sidebar-toggle"
        className="cursor-pointer p-2 glass rounded-xl lg:hidden"
      >
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth={2}
        >
          <line x1={3} y1={6} x2={21} y2={6} />
          <line x1={3} y1={12} x2={21} y2={12} />
          <line x1={3} y1={18} x2={21} y2={18} />
        </svg>
      </label>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-white/30 font-medium hidden sm:flex">
        <span>TradeFlex</span>
        <span className="text-white/15">/</span>
        <span className="text-[#E56B15]">Dashboard</span>
      </div>
      {/* Right: date + actions */}
      <div className="flex items-center gap-3 ml-auto">
        {/* Date pill */}
        <div className="hidden md:flex items-center gap-2 glass px-3 py-2 rounded-xl">
          <svg
            width={12}
            height={12}
            viewBox="0 0 24 24"
            fill="none"
            stroke="#E56B15"
            strokeWidth={2}
          >
            <rect x={3} y={4} width={18} height={18} rx={2} />
            <line x1={16} y1={2} x2={16} y2={6} />
            <line x1={8} y1={2} x2={8} y2={6} />
            <line x1={3} y1={10} x2={21} y2={10} />
          </svg>
          <span className="text-[11px] text-white/40" id="today-date">
            Loading...
          </span>
        </div>
        {/* Notification */}
        <button className="relative glass p-2.5 rounded-xl hover:border-[#E56B15]/30 transition-all border border-white/5">
          <svg
            width={15}
            height={15}
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth={2}
          >
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#E56B15] pulse2" />
        </button>
        {/* Export */}
        <button className="hidden sm:flex items-center gap-2 shimmer-btn px-4 py-2 rounded-xl text-xs font-bold text-white hover:scale-[1.03] transition-transform shadow-lg">
          <svg
            width={13}
            height={13}
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1={12} y1={15} x2={12} y2={3} />
          </svg>
          Export
        </button>
      </div>
    </header>
    {/* ── PAGE CONTENT ── */}
    <div className="flex-1 p-5 sm:p-7 space-y-8">
      {/* Page title */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black">
            Welcome back, <span className="grad-text">Admin</span> 👋
          </h1>
          <p className="text-white/35 text-sm mt-1">
            Here's what's happening on TradeFlex today.
          </p>
        </div>
        {/* Live indicator */}
        <div className="flex items-center gap-2 glass-orange px-4 py-2 rounded-full">
          <span className="w-2 h-2 rounded-full bg-[#E56B15] pulse2" />
          <span className="text-xs text-[#E56B15] font-semibold">
            Live Data
          </span>
        </div>
      </div>
      {/* ════════════════════════
   INFORMATION SECTION
    ════════════════════════ */}
      <section aria-label="Information Overview">
        {/* Stat cards row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {/* ─ Total Registered ─ */}
          <div
            className="stat-card"
            style={{
              background:
                "linear-gradient(135deg,rgba(229,107,21,0.09) 0%,rgba(255,255,255,0.02) 100%)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-white/35 font-semibold tracking-widest uppercase mb-1">
                  Total Registered
                </p>
                <div
                  className="text-4xl font-black stat-num grad-text"
                  style={{ animationDelay: "0.1s" }}
                >
                  24,891
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="text-green-400 text-xs font-bold">
                    ▲ 12.4%
                  </span>
                  <span className="text-white/25 text-xs">vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 glass-orange rounded-2xl flex items-center justify-center flex-shrink-0">
                <svg
                  width={22}
                  height={22}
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
            </div>
            {/* Mini bar chart */}
            <div className="flex items-end gap-1 h-8 mt-2">
              <div className="mini-bar" style={{ height: "40%" }} />
              <div className="mini-bar" style={{ height: "55%" }} />
              <div className="mini-bar" style={{ height: "45%" }} />
              <div className="mini-bar" style={{ height: "70%" }} />
              <div className="mini-bar" style={{ height: "60%" }} />
              <div className="mini-bar" style={{ height: "80%" }} />
              <div className="mini-bar" style={{ height: "65%" }} />
              <div className="mini-bar" style={{ height: "90%" }} />
              <div className="mini-bar" style={{ height: "75%" }} />
              <div
                className="mini-bar"
                style={{ height: "100%", opacity: 1 }}
              />
            </div>
            <div className="text-[10px] text-white/20 mt-1">
              Last 10 months growth
            </div>
          </div>
          {/* ─ Active Users ─ */}
          <div
            className="stat-card"
            style={{
              background:
                "linear-gradient(135deg,rgba(74,222,128,0.07) 0%,rgba(255,255,255,0.02) 100%)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-white/35 font-semibold tracking-widest uppercase mb-1">
                  Active Users
                </p>
                <div
                  className="text-4xl font-black stat-num"
                  style={{ color: "#4ade80", animationDelay: "0.2s" }}
                >
                  18,342
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="text-green-400 text-xs font-bold">
                    ▲ 8.7%
                  </span>
                  <span className="text-white/25 text-xs">
                    currently online
                  </span>
                </div>
              </div>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(74,222,128,0.1)",
                  border: "1px solid rgba(74,222,128,0.2)"
                }}
              >
                <svg
                  width={22}
                  height={22}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth={2}
                >
                  <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
                </svg>
              </div>
            </div>
            {/* Activity dots */}
            <div className="flex items-end gap-1 h-8 mt-2">
              <div
                className="mini-bar"
                style={{ height: "60%", background: "#4ade80" }}
              />
              <div
                className="mini-bar"
                style={{ height: "80%", background: "#4ade80" }}
              />
              <div
                className="mini-bar"
                style={{ height: "50%", background: "#4ade80" }}
              />
              <div
                className="mini-bar"
                style={{ height: "95%", background: "#4ade80" }}
              />
              <div
                className="mini-bar"
                style={{ height: "70%", background: "#4ade80" }}
              />
              <div
                className="mini-bar"
                style={{ height: "85%", background: "#4ade80" }}
              />
              <div
                className="mini-bar"
                style={{ height: "60%", background: "#4ade80" }}
              />
              <div
                className="mini-bar"
                style={{ height: "90%", background: "#4ade80" }}
              />
              <div
                className="mini-bar"
                style={{ height: "75%", background: "#4ade80" }}
              />
              <div
                className="mini-bar"
                style={{ height: "100%", background: "#4ade80", opacity: 1 }}
              />
            </div>
            <div className="text-[10px] text-white/20 mt-1">
              Hourly activity today
            </div>
          </div>
          {/* ─ Premium Users ─ */}
          <div
            className="stat-card"
            style={{
              background:
                "linear-gradient(135deg,rgba(250,204,21,0.07) 0%,rgba(255,255,255,0.02) 100%)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-white/35 font-semibold tracking-widest uppercase mb-1">
                  Premium Users
                </p>
                <div
                  className="text-4xl font-black stat-num"
                  style={{ color: "#facc15", animationDelay: "0.3s" }}
                >
                  6,127
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="text-yellow-400 text-xs font-bold">
                    ★ 24.6%
                  </span>
                  <span className="text-white/25 text-xs">of all users</span>
                </div>
              </div>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(250,204,21,0.1)",
                  border: "1px solid rgba(250,204,21,0.2)"
                }}
              >
                <svg
                  width={22}
                  height={22}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#facc15"
                  strokeWidth={2}
                >
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                </svg>
              </div>
            </div>
            {/* Gold bars */}
            <div className="flex items-end gap-1 h-8 mt-2">
              <div
                className="mini-bar"
                style={{ height: "30%", background: "#facc15" }}
              />
              <div
                className="mini-bar"
                style={{ height: "45%", background: "#facc15" }}
              />
              <div
                className="mini-bar"
                style={{ height: "50%", background: "#facc15" }}
              />
              <div
                className="mini-bar"
                style={{ height: "65%", background: "#facc15" }}
              />
              <div
                className="mini-bar"
                style={{ height: "55%", background: "#facc15" }}
              />
              <div
                className="mini-bar"
                style={{ height: "75%", background: "#facc15" }}
              />
              <div
                className="mini-bar"
                style={{ height: "70%", background: "#facc15" }}
              />
              <div
                className="mini-bar"
                style={{ height: "85%", background: "#facc15" }}
              />
              <div
                className="mini-bar"
                style={{ height: "80%", background: "#facc15" }}
              />
              <div
                className="mini-bar"
                style={{ height: "100%", background: "#facc15", opacity: 1 }}
              />
            </div>
            <div className="text-[10px] text-white/20 mt-1">
              Monthly premium conversions
            </div>
          </div>
        </div>
        {/* Secondary quick-stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
          <div className="glass rounded-2xl p-4 border border-white/[0.05] hover:border-[#E56B15]/20 transition-all">
            <div className="text-[10px] text-white/30 font-bold tracking-widest uppercase mb-1.5">
              Today Joined
            </div>
            <div className="text-xl font-black text-white">+247</div>
            <div className="text-[10px] text-green-400 mt-0.5">
              ▲ 18 from yesterday
            </div>
          </div>
          <div className="glass rounded-2xl p-4 border border-white/[0.05] hover:border-[#E56B15]/20 transition-all">
            <div className="text-[10px] text-white/30 font-bold tracking-widest uppercase mb-1.5">
              Pending KYC
            </div>
            <div className="text-xl font-black text-yellow-400">1,284</div>
            <div className="text-[10px] text-white/25 mt-0.5">
              Awaiting review
            </div>
          </div>
          <div className="glass rounded-2xl p-4 border border-white/[0.05] hover:border-[#E56B15]/20 transition-all">
            <div className="text-[10px] text-white/30 font-bold tracking-widest uppercase mb-1.5">
              Avg. Investment
            </div>
            <div className="text-xl font-black text-[#E56B15]">₹3.2L</div>
            <div className="text-[10px] text-white/25 mt-0.5">
              Per user portfolio
            </div>
          </div>
          <div className="glass rounded-2xl p-4 border border-white/[0.05] hover:border-[#E56B15]/20 transition-all">
            <div className="text-[10px] text-white/30 font-bold tracking-widest uppercase mb-1.5">
              Churned
            </div>
            <div className="text-xl font-black text-red-400">422</div>
            <div className="text-[10px] text-red-400/60 mt-0.5">
              ▼ This month
            </div>
          </div>
        </div>
      </section>
      {/* ════════════════════════
   USERS DATA SECTION
    ════════════════════════ */}
      <section id="users-section" aria-label="Users Data">
        {/* Section header */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
          <div>
            <h2 className="text-xl font-black">
              Users <span className="grad-text">Directory</span>
            </h2>
            <p className="text-white/30 text-xs mt-0.5">
              All registered users and their trading profiles
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-white/25 tracking-widest uppercase">
              Total
            </span>
            <span className="glass-orange px-3 py-1 rounded-full text-xs font-bold text-[#E56B15]">
              24,891 users
            </span>
          </div>
        </div>
        {/* Glass card wrapping filter + table */}
        <div
          className="glass rounded-3xl border border-white/[0.05] overflow-hidden"
          style={{ boxShadow: "0 24px 60px rgba(0,0,0,0.4)" }}
        >
          {/* ── FILTER SECTION ── */}
          <div
            className="p-5 sm:p-6 border-b border-white/[0.05]"
            style={{ background: "rgba(255,255,255,0.015)" }}
          >
            <div className="flex flex-wrap gap-3 items-end">
              {/* Search Name */}
              <div className="flex-1 min-w-[160px]">
                <label className="text-[10px] text-white/30 font-bold tracking-widest uppercase block mb-1.5">
                  Search Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    className="field pr-4 pl-9"
                  />
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                    width={13}
                    height={13}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="rgba(229,107,21,0.6)"
                    strokeWidth="2.5"
                  >
                    <circle cx={11} cy={11} r={8} />
                    <line x1={21} y1={21} x2="16.65" y2="16.65" />
                  </svg>
                </div>
              </div>
              {/* Search Date */}
              <div className="flex-1 min-w-[150px]">
                <label className="text-[10px] text-white/30 font-bold tracking-widest uppercase block mb-1.5">
                  Register Date
                </label>
                <input type="date" className="field" />
              </div>
              {/* Status filter */}
              <div className="min-w-[130px]">
                <label className="text-[10px] text-white/30 font-bold tracking-widest uppercase block mb-1.5">
                  Status
                </label>
                <div className="select-wrap">
                  <select className="field">
                    <option value="">All Status</option>
                    <option>Active</option>
                    <option>Premium</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>
              {/* Investment filter */}
              <div className="min-w-[150px]">
                <label className="text-[10px] text-white/30 font-bold tracking-widest uppercase block mb-1.5">
                  Investment
                </label>
                <div className="select-wrap">
                  <select className="field">
                    <option value="">All Ranges</option>
                    <option>Less than ₹50K</option>
                    <option>₹1L – ₹3L</option>
                    <option>₹5L – ₹9L</option>
                    <option>More than ₹10L</option>
                  </select>
                </div>
              </div>
              {/* Search button */}
              <button
                className="shimmer-btn px-6 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-2 hover:scale-[1.03] transition-transform shadow-lg flex-shrink-0"
                style={{ height: 40 }}
              >
                <svg
                  width={13}
                  height={13}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                >
                  <circle cx={11} cy={11} r={8} />
                  <line x1={21} y1={21} x2="16.65" y2="16.65" />
                </svg>
                Search
              </button>
              {/* Reset filter */}
              <button
                className="glass px-4 py-2.5 rounded-xl text-xs font-semibold text-white/40 hover:text-white hover:border-white/20 transition-all flex-shrink-0 border border-white/[0.06]"
                style={{ height: 40 }}
              >
                ↺ Reset
              </button>
            </div>
            {/* Active filter pills */}
            <div className="flex flex-wrap gap-2 mt-4">
              <div className="flex items-center gap-1.5 glass-orange px-3 py-1 rounded-full">
                <span className="text-[10px] text-[#E56B15] font-semibold">
                  Status: Active
                </span>
                <span className="text-[#E56B15]/50 text-xs cursor-pointer hover:text-[#E56B15]">
                  ×
                </span>
              </div>
              <div className="flex items-center gap-1.5 glass-orange px-3 py-1 rounded-full">
                <span className="text-[10px] text-[#E56B15] font-semibold">
                  ₹1L – ₹3L
                </span>
                <span className="text-[#E56B15]/50 text-xs cursor-pointer hover:text-[#E56B15]">
                  ×
                </span>
              </div>
              <span className="text-[10px] text-white/20 self-center ml-1">
                Showing 10 of 24,891 results
              </span>
            </div>
          </div>
          {/* ── USERS TABLE ── */}
          <div className="overflow-x-auto">
            <div className="p-5 sm:p-6 min-w-[900px]">
              <table className="data-table">
                <thead>
                  <tr>
                    <th className="w-8">#</th>
                    <th>User</th>
                    <th>Contact</th>
                    <th>Location</th>
                    <th>Investment</th>
                    <th>Preference</th>
                    <th>Start Date</th>
                    <th>Gender</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Row 1 */}
                  <tr className="row-anim">
                    <td className="text-white/20 text-xs font-mono">01</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar bg-gradient-to-br from-orange-400 to-red-500 text-white">
                          RJ
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">
                            Rahul Joshi
                          </div>
                          <div className="text-[10px] text-white/30">
                            rahul.j@gmail.com
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="text-xs text-white/60">
                        +91 98765 43210
                      </div>
                      <div className="text-[10px] text-green-400/60">
                        WA: Same
                      </div>
                    </td>
                    <td>
                      <span className="text-xs text-white/55">Mumbai, MH</span>
                    </td>
                    <td>
                      <span className="text-xs font-semibold text-[#E56B15]">
                        ₹1L – ₹3L
                      </span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">1–2 Days</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">12 Jan 2025</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/40">Male</span>
                    </td>
                    <td>
                      <span className="badge badge-active">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse2" />
                        Active
                      </span>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          className="glass p-1.5 rounded-lg hover:border-[#E56B15]/30 transition-all border border-white/5"
                          title="View"
                        >
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#E56B15"
                            strokeWidth={2}
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx={12} cy={12} r={3} />
                          </svg>
                        </button>
                        <button
                          className="glass p-1.5 rounded-lg hover:border-blue-400/30 transition-all border border-white/5"
                          title="Edit"
                        >
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth={2}
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        <button
                          className="glass p-1.5 rounded-lg hover:border-red-400/30 transition-all border border-white/5"
                          title="Delete"
                        >
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f87171"
                            strokeWidth={2}
                          >
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6M14 11v6" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Row 2 */}
                  <tr className="row-anim">
                    <td className="text-white/20 text-xs font-mono">02</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar bg-gradient-to-br from-blue-400 to-purple-500 text-white">
                          SM
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">
                            Sarah Mitchell
                          </div>
                          <div className="text-[10px] text-white/30">
                            sarah.m@gmail.com
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="text-xs text-white/60">
                        +1 212 555 0190
                      </div>
                      <div className="text-[10px] text-green-400/60">
                        WA: +1 212 555 0100
                      </div>
                    </td>
                    <td>
                      <span className="text-xs text-white/55">
                        New York, US
                      </span>
                    </td>
                    <td>
                      <span className="text-xs font-semibold text-[#E56B15]">
                        &gt; ₹10L
                      </span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">1–6 Months</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">08 Feb 2025</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/40">Female</span>
                    </td>
                    <td>
                      <span className="badge badge-premium">★ Premium</span>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button className="glass p-1.5 rounded-lg hover:border-[#E56B15]/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#E56B15"
                            strokeWidth={2}
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx={12} cy={12} r={3} />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-blue-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth={2}
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-red-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f87171"
                            strokeWidth={2}
                          >
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6M14 11v6" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Row 3 */}
                  <tr className="row-anim">
                    <td className="text-white/20 text-xs font-mono">03</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar bg-gradient-to-br from-green-400 to-teal-500 text-white">
                          AK
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">
                            Arjun Kumar
                          </div>
                          <div className="text-[10px] text-white/30">
                            arjun.k@gmail.com
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="text-xs text-white/60">
                        +91 91234 56789
                      </div>
                      <div className="text-[10px] text-green-400/60">
                        WA: Same
                      </div>
                    </td>
                    <td>
                      <span className="text-xs text-white/55">Delhi, DL</span>
                    </td>
                    <td>
                      <span className="text-xs font-semibold text-[#E56B15]">
                        ₹5L – ₹9L
                      </span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">Daily</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">20 Jan 2025</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/40">Male</span>
                    </td>
                    <td>
                      <span className="badge badge-premium">★ Premium</span>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button className="glass p-1.5 rounded-lg hover:border-[#E56B15]/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#E56B15"
                            strokeWidth={2}
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx={12} cy={12} r={3} />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-blue-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth={2}
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-red-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f87171"
                            strokeWidth={2}
                          >
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6M14 11v6" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Row 4 */}
                  <tr className="row-anim">
                    <td className="text-white/20 text-xs font-mono">04</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar bg-gradient-to-br from-pink-400 to-red-400 text-white">
                          LP
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">
                            Lisa Park
                          </div>
                          <div className="text-[10px] text-white/30">
                            lisa.p@gmail.com
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="text-xs text-white/60">
                        +82 10 1234 5678
                      </div>
                      <div className="text-[10px] text-white/20">WA: N/A</div>
                    </td>
                    <td>
                      <span className="text-xs text-white/55">Seoul, KR</span>
                    </td>
                    <td>
                      <span className="text-xs font-semibold text-[#E56B15]">
                        ₹1L – ₹3L
                      </span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">1–2 Weeks</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">03 Mar 2025</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/40">Female</span>
                    </td>
                    <td>
                      <span className="badge badge-active">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse2" />
                        Active
                      </span>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button className="glass p-1.5 rounded-lg hover:border-[#E56B15]/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#E56B15"
                            strokeWidth={2}
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx={12} cy={12} r={3} />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-blue-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth={2}
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-red-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f87171"
                            strokeWidth={2}
                          >
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6M14 11v6" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Row 5 */}
                  <tr className="row-anim">
                    <td className="text-white/20 text-xs font-mono">05</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar bg-gradient-to-br from-yellow-400 to-orange-500 text-white">
                          DT
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">
                            Dev Thakur
                          </div>
                          <div className="text-[10px] text-white/30">
                            dev.t@gmail.com
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="text-xs text-white/60">
                        +91 87654 32109
                      </div>
                      <div className="text-[10px] text-green-400/60">
                        WA: Same
                      </div>
                    </td>
                    <td>
                      <span className="text-xs text-white/55">
                        Bangalore, KA
                      </span>
                    </td>
                    <td>
                      <span className="text-xs font-semibold text-white/35">
                        &lt; ₹50K
                      </span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">2–3 Days</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">15 Feb 2025</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/40">Male</span>
                    </td>
                    <td>
                      <span className="badge badge-inactive">Inactive</span>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button className="glass p-1.5 rounded-lg hover:border-[#E56B15]/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#E56B15"
                            strokeWidth={2}
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx={12} cy={12} r={3} />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-blue-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth={2}
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-red-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f87171"
                            strokeWidth={2}
                          >
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6M14 11v6" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Row 6 */}
                  <tr className="row-anim">
                    <td className="text-white/20 text-xs font-mono">06</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar bg-gradient-to-br from-cyan-400 to-blue-500 text-white">
                          MB
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">
                            Marco Bianchi
                          </div>
                          <div className="text-[10px] text-white/30">
                            marco.b@gmail.com
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="text-xs text-white/60">
                        +39 02 1234 5678
                      </div>
                      <div className="text-[10px] text-green-400/60">
                        WA: +39 02 9876
                      </div>
                    </td>
                    <td>
                      <span className="text-xs text-white/55">Milan, IT</span>
                    </td>
                    <td>
                      <span className="text-xs font-semibold text-[#E56B15]">
                        &gt; ₹10L
                      </span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">1–6 Months</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">22 Jan 2025</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/40">Male</span>
                    </td>
                    <td>
                      <span className="badge badge-premium">★ Premium</span>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button className="glass p-1.5 rounded-lg hover:border-[#E56B15]/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#E56B15"
                            strokeWidth={2}
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx={12} cy={12} r={3} />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-blue-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth={2}
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-red-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f87171"
                            strokeWidth={2}
                          >
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6M14 11v6" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Row 7 */}
                  <tr className="row-anim">
                    <td className="text-white/20 text-xs font-mono">07</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar bg-gradient-to-br from-purple-400 to-pink-500 text-white">
                          PV
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">
                            Priya Verma
                          </div>
                          <div className="text-[10px] text-white/30">
                            priya.v@gmail.com
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="text-xs text-white/60">
                        +91 77890 12345
                      </div>
                      <div className="text-[10px] text-green-400/60">
                        WA: Same
                      </div>
                    </td>
                    <td>
                      <span className="text-xs text-white/55">Pune, MH</span>
                    </td>
                    <td>
                      <span className="text-xs font-semibold text-[#E56B15]">
                        ₹1L – ₹3L
                      </span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">Daily</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">05 Mar 2025</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/40">Female</span>
                    </td>
                    <td>
                      <span className="badge badge-active">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse2" />
                        Active
                      </span>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button className="glass p-1.5 rounded-lg hover:border-[#E56B15]/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#E56B15"
                            strokeWidth={2}
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx={12} cy={12} r={3} />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-blue-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth={2}
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-red-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f87171"
                            strokeWidth={2}
                          >
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6M14 11v6" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Row 8 */}
                  <tr className="row-anim">
                    <td className="text-white/20 text-xs font-mono">08</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar bg-gradient-to-br from-red-400 to-orange-400 text-white">
                          JW
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">
                            James Wilson
                          </div>
                          <div className="text-[10px] text-white/30">
                            james.w@gmail.com
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="text-xs text-white/60">
                        +44 20 7946 0958
                      </div>
                      <div className="text-[10px] text-white/20">WA: N/A</div>
                    </td>
                    <td>
                      <span className="text-xs text-white/55">London, UK</span>
                    </td>
                    <td>
                      <span className="text-xs font-semibold text-[#E56B15]">
                        ₹5L – ₹9L
                      </span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">1–2 Days</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">18 Feb 2025</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/40">Male</span>
                    </td>
                    <td>
                      <span className="badge badge-active">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse2" />
                        Active
                      </span>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button className="glass p-1.5 rounded-lg hover:border-[#E56B15]/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#E56B15"
                            strokeWidth={2}
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx={12} cy={12} r={3} />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-blue-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth={2}
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-red-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f87171"
                            strokeWidth={2}
                          >
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6M14 11v6" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Row 9 */}
                  <tr className="row-anim">
                    <td className="text-white/20 text-xs font-mono">09</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar bg-gradient-to-br from-teal-400 to-green-500 text-white">
                          NR
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">
                            Nisha Rao
                          </div>
                          <div className="text-[10px] text-white/30">
                            nisha.r@gmail.com
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="text-xs text-white/60">
                        +91 99001 23456
                      </div>
                      <div className="text-[10px] text-green-400/60">
                        WA: Same
                      </div>
                    </td>
                    <td>
                      <span className="text-xs text-white/55">Chennai, TN</span>
                    </td>
                    <td>
                      <span className="text-xs font-semibold text-[#E56B15]">
                        ₹1L – ₹3L
                      </span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">2–3 Days</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">01 Apr 2025</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/40">Female</span>
                    </td>
                    <td>
                      <span className="badge badge-inactive">Inactive</span>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button className="glass p-1.5 rounded-lg hover:border-[#E56B15]/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#E56B15"
                            strokeWidth={2}
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx={12} cy={12} r={3} />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-blue-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth={2}
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-red-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f87171"
                            strokeWidth={2}
                          >
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6M14 11v6" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Row 10 */}
                  <tr className="row-anim">
                    <td className="text-white/20 text-xs font-mono">10</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar bg-gradient-to-br from-indigo-400 to-blue-500 text-white">
                          TN
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">
                            Takeshi Nakamura
                          </div>
                          <div className="text-[10px] text-white/30">
                            takeshi.n@gmail.com
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="text-xs text-white/60">
                        +81 3 1234 5678
                      </div>
                      <div className="text-[10px] text-green-400/60">
                        WA: +81 3 9876
                      </div>
                    </td>
                    <td>
                      <span className="text-xs text-white/55">Tokyo, JP</span>
                    </td>
                    <td>
                      <span className="text-xs font-semibold text-[#E56B15]">
                        &gt; ₹10L
                      </span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">1–6 Months</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/50">10 Apr 2025</span>
                    </td>
                    <td>
                      <span className="text-xs text-white/40">Other</span>
                    </td>
                    <td>
                      <span className="badge badge-premium">★ Premium</span>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button className="glass p-1.5 rounded-lg hover:border-[#E56B15]/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#E56B15"
                            strokeWidth={2}
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx={12} cy={12} r={3} />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-blue-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth={2}
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        <button className="glass p-1.5 rounded-lg hover:border-red-400/30 transition-all border border-white/5">
                          <svg
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f87171"
                            strokeWidth={2}
                          >
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6M14 11v6" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* ── PAGINATION ── */}
          <div
            className="px-6 py-4 border-t border-white/[0.04] flex flex-wrap items-center justify-between gap-4"
            style={{ background: "rgba(255,255,255,0.01)" }}
          >
            {/* Info */}
            <div className="flex items-center gap-4">
              <span className="text-xs text-white/30">
                Showing{" "}
                <span className="text-white/60 font-semibold">1–10</span> of{" "}
                <span className="text-[#E56B15] font-semibold">24,891</span>{" "}
                users
              </span>
              {/* Per-page */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-white/25">Per page:</span>
                <div className="relative" style={{ minWidth: 60 }}>
                  <select
                    className="field text-[11px] py-1.5 px-3 pr-7 cursor-pointer"
                    style={{ borderRadius: 8, minWidth: 60 }}
                  >
                    <option>10</option>
                    <option>25</option>
                    <option>50</option>
                    <option>100</option>
                  </select>
                  <span
                    style={{
                      position: "absolute",
                      right: 7,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#E56B15",
                      fontSize: "0.7rem",
                      pointerEvents: "none"
                    }}
                  >
                    ▾
                  </span>
                </div>
              </div>
            </div>
            {/* Page buttons */}
            <div className="flex items-center gap-1.5">
              {/* Prev */}
              <a href="#" className="page-btn" title="Previous">
                <svg
                  width={12}
                  height={12}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </a>
              <a href="#" className="page-btn active">
                1
              </a>
              <a href="#" className="page-btn">
                2
              </a>
              <a href="#" className="page-btn">
                3
              </a>
              {/* Ellipsis */}
              <span className="text-white/20 text-xs font-bold px-1">···</span>
              <a href="#" className="page-btn">
                248
              </a>
              <a href="#" className="page-btn">
                249
              </a>
              {/* Next */}
              <a href="#" className="page-btn" title="Next">
                <svg
                  width={12}
                  height={12}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </a>
              {/* Jump to page */}
              <div className="flex items-center gap-1.5 ml-2 hidden sm:flex">
                <span className="text-[10px] text-white/25">Go to:</span>
                <input
                  type="number"
                  min={1}
                  max={2489}
                  placeholder="—"
                  className="field text-center text-xs py-1.5"
                  style={{ borderRadius: 8, width: 52, padding: "6px 8px" }}
                />
                <button className="page-btn hover:bg-[var(--orange-dim)] text-[10px] font-bold px-3 w-auto">
                  Go
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Footer note */}
      <div className="text-center text-[10px] text-white/15 pt-4 pb-2">
        TradeFlex Admin Panel © 2025 &nbsp;·&nbsp; All data is encrypted and
        secure
      </div>
    </div>
  </div>
</>

  )
}

export default Dashboard
