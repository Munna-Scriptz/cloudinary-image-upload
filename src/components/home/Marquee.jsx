const Marquee = () => {
    return (

        <section id="Marquee" className="relative overflow-hidden py-8 sm:py-10 md:py-12">

            {/* Ambient glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.035] blur-[80px]" />

            {/* Top accent */}
            <div className="relative mb-3 flex items-center justify-center gap-2 px-4 sm:mb-4 sm:gap-3">
                <span className="h-px w-5 bg-black/20 sm:w-8" />
                <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500 sm:text-[10px]">
                    Technology Meets Digital Growth
                </span>
                <span className="h-px w-5 bg-black/20 sm:w-8" />
            </div>

            {/* Main marquee */}
            <div className="relative flex rotate-[-1deg] overflow-hidden border-y border-black/[0.08] bg-black/[0.025] py-2.5 shadow-[0_0_30px_rgba(0,0,0,0.025)] sm:py-3">

                {/* Left fade */}
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20" />

                {/* Right fade */}
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20" />

                {/* Track */}
                <div className="marquee-track animate-marquee flex min-w-max">
                    {[...Array(2)].map((_, index) => (
                        <div
                            key={index}
                            className="flex min-w-max items-center"
                            aria-hidden={index === 1}
                        >
                            <p className="whitespace-nowrap font-space text-lg font-bold uppercase leading-none tracking-[-0.035em] text-slate-800 sm:text-2xl md:text-3xl">

                                Binary Trading
                                <span className="mx-3 text-primary sm:mx-5">✦</span>

                                Forex Markets
                                <span className="mx-3 text-primary sm:mx-5">✦</span>

                                Agentic GEO 
                                <span className="mx-3 text-black/25 sm:mx-5">—</span>

                                <span className="bg-primary-gradient bg-clip-text text-transparent">
                                    Start Uniquely
                                </span>
                                <span className="mx-3 text-primary sm:mx-5">✦</span>

                                Digital Marketing
                                <span className="mx-3 text-primary sm:mx-5">✦</span>

                                Website Development
                                <span className="mx-3 text-black/25 sm:mx-5">—</span>

                                <span className="bg-primary-gradient bg-clip-text text-transparent">
                                    Grow Beyond Limits
                                </span>

                                <span className="mx-3 text-primary sm:mx-5">✦</span>
                                GEO Optimization
                                <span className="mx-3 text-primary sm:mx-5">✦</span>

                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

    );
};

export default Marquee;