import React from 'react'

const AboutSection = () => {
    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="orb w-96 h-96 bg-[#E56B15] opacity-5 -bottom-20 -right-20" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Company Info */}
                    <div>
                        <div className="inline-flex items-center gap-2 glass-orange px-4 py-1.5 rounded-full mb-6">
                            <span className="text-xs text-[#E56B15] font-medium tracking-widest uppercase">
                                About TradeFlex
                            </span>
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-black leading-tight mb-6">
                            Built by Traders,
                            <br />
                            <span className="grad-text">For Traders</span>
                        </h2>
                        <p className="text-white/55 text-base leading-relaxed mb-6">
                            TradeFlex was founded in 2019 by a team of fintech engineers and
                            former Wall Street traders who believed that powerful trading tools
                            shouldn't be exclusive to institutional investors. We built a
                            platform that democratizes access to world-class trading
                            infrastructure.
                        </p>
                        <p className="text-white/55 text-base leading-relaxed mb-8">
                            Our vision is simple: empowering every individual to achieve
                            financial freedom through smart, data-driven trading. We combine
                            cutting-edge technology with human-centered design to deliver an
                            experience that's intuitive, powerful, and trustworthy.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="glass rounded-2xl p-4 border border-white/5">
                                <div className="text-2xl font-black grad-text">2019</div>
                                <div className="text-xs text-white/40 mt-1">Founded</div>
                            </div>
                            <div className="glass rounded-2xl p-4 border border-white/5">
                                <div className="text-2xl font-black grad-text">42+</div>
                                <div className="text-xs text-white/40 mt-1">Countries Served</div>
                            </div>
                        </div>
                    </div>
                    {/* Right: Partner images / Team */}
                    <div className="grid grid-cols-1 gap-5">
                        {/* Team Member 1 */}
                        <div className="glass rounded-2xl p-5 border border-white/5 flex items-center gap-5 hover:border-[#E56B15]/30 transition-all">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E56B15] to-orange-700 flex items-center justify-center text-2xl font-black text-white flex-shrink-0">
                                AJ
                            </div>
                            <div>
                                <h3 className="font-bold text-base">Aditya Joshi</h3>
                                <div className="text-[#E56B15] text-sm font-medium mb-1.5">
                                    CEO &amp; Co-Founder
                                </div>
                                <p className="text-white/45 text-xs leading-relaxed">
                                    Former Goldman Sachs quant trader with 15 years in institutional
                                    finance and fintech innovation.
                                </p>
                            </div>
                        </div>
                        {/* Team Member 2 */}
                        <div className="glass rounded-2xl p-5 border border-white/5 flex items-center gap-5 hover:border-[#E56B15]/30 transition-all">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-700 flex items-center justify-center text-2xl font-black text-white flex-shrink-0">
                                RP
                            </div>
                            <div>
                                <h3 className="font-bold text-base">Riya Patel</h3>
                                <div className="text-[#E56B15] text-sm font-medium mb-1.5">
                                    CTO &amp; Co-Founder
                                </div>
                                <p className="text-white/45 text-xs leading-relaxed">
                                    MIT graduate in Computer Science. Built AI-driven trading
                                    systems for top hedge funds across Asia and Europe.
                                </p>
                            </div>
                        </div>
                        {/* Team Member 3 */}
                        <div className="glass rounded-2xl p-5 border border-white/5 flex items-center gap-5 hover:border-[#E56B15]/30 transition-all">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-teal-700 flex items-center justify-center text-2xl font-black text-white flex-shrink-0">
                                MK
                            </div>
                            <div>
                                <h3 className="font-bold text-base">Michael Kramer</h3>
                                <div className="text-[#E56B15] text-sm font-medium mb-1.5">
                                    Head of Product
                                </div>
                                <p className="text-white/45 text-xs leading-relaxed">
                                    Ex-Bloomberg UX lead. Passionate about creating trading
                                    interfaces that feel effortless for both novice and expert
                                    traders.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutSection
