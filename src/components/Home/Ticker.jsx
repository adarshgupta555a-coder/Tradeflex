import React from 'react'

const Ticker = () => {
    return (
        <div className="fixed top-16 left-0 right-0 z-40 bg-[#0d0d0d]/90 border-b border-[#E56B15]/10 py-1.5 overflow-hidden">
            <div className="ticker-wrap">
                <div className="ticker-inner text-xs text-white/50 font-medium marquee-track">
                    <marquee behavior="" direction="" loop="infinite">
                    <span className="mx-6 text-green-400">
                        BTC/USD <span className="text-white/80">$67,430</span> ▲ 2.4%
                    </span>
                    <span className="mx-6 text-red-400">
                        ETH/USD <span className="text-white/80">$3,280</span> ▼ 0.8%
                    </span>
                    <span className="mx-6 text-green-400">
                        AAPL <span className="text-white/80">$189.30</span> ▲ 1.2%
                    </span>
                    <span className="mx-6 text-green-400">
                        TSLA <span className="text-white/80">$243.50</span> ▲ 3.1%
                    </span>
                    <span className="mx-6 text-red-400">
                        NVDA <span className="text-white/80">$875.20</span> ▼ 0.5%
                    </span>
                    <span className="mx-6 text-green-400">
                        SOL/USD <span className="text-white/80">$182.40</span> ▲ 5.6%
                    </span>
                    <span className="mx-6 text-green-400">
                        AMZN <span className="text-white/80">$191.70</span> ▲ 0.9%
                    </span>
                    <span className="mx-6 text-red-400">
                        META <span className="text-white/80">$512.80</span> ▼ 1.3%
                    </span>
                    <span className="mx-6 text-green-400">
                        BNB/USD <span className="text-white/80">$412.50</span> ▲ 1.7%
                    </span>
                    <span className="mx-6 text-green-400">
                        MSFT <span className="text-white/80">$378.90</span> ▲ 0.6%
                    </span>
                    {/* Duplicate for seamless loop */}
                    <span className="mx-6 text-green-400">
                        BTC/USD <span className="text-white/80">$67,430</span> ▲ 2.4%
                    </span>
                    <span className="mx-6 text-red-400">
                        ETH/USD <span className="text-white/80">$3,280</span> ▼ 0.8%
                    </span>
                    <span className="mx-6 text-green-400">
                        AAPL <span className="text-white/80">$189.30</span> ▲ 1.2%
                    </span>
                    <span className="mx-6 text-green-400">
                        TSLA <span className="text-white/80">$243.50</span> ▲ 3.1%
                    </span>
                    <span className="mx-6 text-red-400">
                        NVDA <span className="text-white/80">$875.20</span> ▼ 0.5%
                    </span>
                    <span className="mx-6 text-green-400">
                        SOL/USD <span className="text-white/80">$182.40</span> ▲ 5.6%
                    </span>
                    <span className="mx-6 text-green-400">
                        AMZN <span className="text-white/80">$191.70</span> ▲ 0.9%
                    </span>
                    <span className="mx-6 text-red-400">
                        META <span className="text-white/80">$512.80</span> ▼ 1.3%
                    </span>
                    <span className="mx-6 text-green-400">
                        BNB/USD <span className="text-white/80">$412.50</span> ▲ 1.7%
                    </span>
                    <span className="mx-6 text-green-400">
                        MSFT <span className="text-white/80">$378.90</span> ▲ 0.6%
                    </span>
                    </marquee>
                </div>
            </div>
        </div>
    )
}

export default Ticker
