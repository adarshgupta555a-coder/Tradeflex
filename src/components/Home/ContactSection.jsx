import React from 'react'

const ContactSection = () => {
    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="orb w-96 h-96 bg-[#E56B15] opacity-5 top-0 right-1/4" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 glass-orange px-4 py-1.5 rounded-full mb-5">
                        <span className="text-xs text-[#E56B15] font-medium tracking-widest uppercase">
                            Get In Touch
                        </span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-black">
                        Contact <span className="grad-text">Us</span>
                    </h2>
                    <p className="mt-4 text-white/50 text-base max-w-lg mx-auto">
                        Ready to start your trading journey? Our team is here to help you get
                        started.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Google Map */}
                    <div
                        className="glass rounded-3xl overflow-hidden border border-white/5"
                        style={{ minHeight: 400 }}
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823055!2d72.74109995709657!3d19.08205885886637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1701234567890"
                            width="100%"
                            height="100%"
                            style={{
                                minHeight: 400,
                                border: 0,
                                filter: "invert(0.85) hue-rotate(180deg) saturate(0.7)"
                            }}
                            loading="lazy"
                        />
                    </div>
                    {/* Contact Form */}
                    <div className="glass rounded-3xl p-8 border border-white/5">
                        <h3 className="text-xl font-bold mb-6">Send a Message</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-white/50 font-medium mb-1.5 block">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="form-input w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 border border-white/10 transition-all"
                                />
                            </div>
                            <div>
                                <label className="text-xs text-white/50 font-medium mb-1.5 block">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    className="form-input w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 border border-white/10 transition-all"
                                />
                            </div>
                            <div>
                                <label className="text-xs text-white/50 font-medium mb-1.5 block">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    placeholder="+1 (555) 000-0000"
                                    className="form-input w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 border border-white/10 transition-all"
                                />
                            </div>
                            <div>
                                <label className="text-xs text-white/50 font-medium mb-1.5 block">
                                    Message
                                </label>
                                <textarea
                                    rows={4}
                                    placeholder="Tell us how we can help you..."
                                    className="form-input w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 border border-white/10 transition-all resize-none"
                                    defaultValue={""}
                                />
                            </div>
                            <button className="w-full shimmer-btn py-3.5 rounded-xl font-bold text-white text-sm shadow-xl hover:scale-[1.02] transition-transform mt-2">
                                Send Message →
                            </button>
                        </div>
                        {/* Contact Info */}
                        <div className="mt-6 pt-6 border-t border-white/5 flex flex-wrap gap-4">
                            <div className="flex items-center gap-2 text-xs text-white/45">
                                <svg
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#E56B15"
                                    strokeWidth={2}
                                >
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 1.2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.54a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 15.7v1.22z" />
                                </svg>
                                +1 800 TradeFlex
                            </div>
                            <div className="flex items-center gap-2 text-xs text-white/45">
                                <svg
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#E56B15"
                                    strokeWidth={2}
                                >
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                                <a
                                    href="/cdn-cgi/l/email-protection"
                                    className="__cf_email__"
                                    data-cfemail="a8dbddd8d8c7dadce8dcdac9cccdcec4cdd086c1c7"
                                >
                                    [email&nbsp;protected]
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactSection
