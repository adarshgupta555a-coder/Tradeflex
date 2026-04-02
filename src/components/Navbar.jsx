import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2 group">
                        <div className="w-9 h-9 rounded-xl shimmer-btn flex items-center justify-center shadow-lg">
                            <svg width={20} height={20} viewBox="0 0 24 24" fill="none">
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
                        <span className="text-xl font-bold grad-text tracking-tight">
                            TradeFlex
                        </span>
                    </a>
                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link
                            to="/"
                            className="nav-link text-sm text-white/70 hover:text-white transition-colors"
                        >
                            Home
                        </Link>
                        <a
                            href="#services"
                            className="nav-link text-sm text-white/70 hover:text-white transition-colors"
                        >
                            Services
                        </a>
                        <a
                            href="#about"
                            className="nav-link text-sm text-white/70 hover:text-white transition-colors"
                        >
                            About
                        </a>
                        <a
                            href="#contact"
                            className="nav-link text-sm text-white/70 hover:text-white transition-colors"
                        >
                            Contact
                        </a>
                    </div>
                    {/* CTAs */}
                    <div className="hidden md:flex items-center gap-3">
                        {/* WhatsApp */}
                        <a
                            href="https://wa.me/918401351355/?text=hello tradeflex"
                            target="_blank"
                            className="flex items-center gap-1.5 px-3 py-2 glass rounded-xl text-xs text-green-400 border border-green-500/20 hover:border-green-400/40 transition-all hover:bg-green-500/10"
                        >
                            <svg width={14} height={14} viewBox="0 0 24 24" fill="#4ade80">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.122 1.526 5.854L0 24l6.334-1.662A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.003-1.368l-.36-.214-3.725.977.993-3.63-.235-.373A9.818 9.818 0 1112 21.818z" />
                            </svg>
                            WhatsApp
                        </a>
                        <Link
                            to="/register"
                            className="shimmer-btn px-5 py-2 rounded-xl text-sm font-semibold text-white shadow-lg hover:scale-105 transition-transform"
                        >
                            Register
                        </Link>
                    </div>
                    {/* Mobile Hamburger */}
                    <label htmlFor="menu-toggle" className="md:hidden cursor-pointer p-2">
                        <svg
                            width={22}
                            height={22}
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
                </div>
            </div>
            {/* Mobile Menu */}
            <input type="checkbox" id="menu-toggle" className="hidden" />
            <div
                id="mobile-menu"
                className="hidden md:hidden flex-col glass border-t border-white/5 px-4 py-4 gap-4"
            >
                <a
                    href="#hero"
                    className="text-sm text-white/80 hover:text-[#E56B15] transition-colors"
                >
                    Home
                </a>
                <a
                    href="#services"
                    className="text-sm text-white/80 hover:text-[#E56B15] transition-colors"
                >
                    Services
                </a>
                <a
                    href="#about"
                    className="text-sm text-white/80 hover:text-[#E56B15] transition-colors"
                >
                    About
                </a>
                <a
                    href="#contact"
                    className="text-sm text-white/80 hover:text-[#E56B15] transition-colors"
                >
                    Contact
                </a>
                <div className="flex gap-3 pt-2">
                    <a
                        href="https://wa.me/1234567890"
                        className="flex-1 text-center py-2 glass rounded-xl text-xs text-green-400 border border-green-500/20"
                    >
                        WhatsApp
                    </a>
                    <a
                        href="#register"
                        className="flex-1 text-center py-2 shimmer-btn rounded-xl text-xs font-semibold text-white"
                    >
                        Register
                    </a>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
