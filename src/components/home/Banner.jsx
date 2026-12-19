import { ArrowUpRight, ChartNoAxesCombined } from "lucide-react";
import heroBg from "/hero-bg.jpg";

const Banner = () => {
    return (
        <section>
            <div className="relative flex min-h-[560px] items-center overflow-hidden sm:min-h-[600px] lg:min-h-[660px]">

                {/* HERO BACKGROUND */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={heroBg}
                        alt="Hero background"
                        className="h-full w-full object"
                    />
                </div>

                {/* BOTTOM BACKGROUND TRANSITION */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 bg-gradient-to-b from-transparent via-glass/10 to-glass sm:h-64" />

                {/* HERO CONTENT */}
                <div className="relative z-10 container pb-16 pt-32 sm:pt-38">
                    <div className="max-w-3xl">

                        {/* BADGE */}
                        <div className="mb-3 inline-flex max-w-full items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/85 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-slate-600 shadow-sm sm:gap-2 sm:px-3.5 sm:text-xs">
                            <span className="relative flex h-1.5 w-1.5 shrink-0">
                                <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-40" />
                                <span className="relative h-1.5 w-1.5 rounded-full bg-primary" />
                            </span>

                            <span className="truncate">
                                Data-Driven SEO &amp; Organic Growth Agency
                            </span>

                            <ArrowUpRight className="h-3 w-3 shrink-0 text-primary sm:h-3.5 sm:w-3.5" />
                        </div>

                        {/* HEADING */}
                        <h1 className="text-[clamp(2.15rem,8vw,3rem)] font-black leading-[1.08] tracking-[-0.045em] text-txtBlack sm:text-5xl md:text-6xl lg:text-[64px]">
                            Rank Higher.
                            <br />
                            <span className="bg-text-gradient bg-clip-text text-transparent">
                                Grow Organic Traffic.
                            </span>
                            <br />
                            Convert More Leads.
                        </h1>

                        {/* DESCRIPTION */}
                        <p className="mt-4 max-w-xl text-[13px] font-medium leading-[1.75] text-subTxt sm:mt-5 sm:text-base md:text-lg">
                            Scale your search visibility with technical SEO,
                            high-intent content strategy, and white-hat link
                            building. Turn Google rankings into consistent,
                            compounding revenue.
                        </p>

                        {/* CTA BUTTONS */}
                        <div className="pointer-events-auto mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">

                            <button
                                type="button"
                                className="group flex h-10 cursor-pointer items-center gap-2 rounded-full bg-primary-gradient pl-3.5 pr-1 text-[11px] font-extrabold text-white transition-all hover:brightness-105 sm:h-12 sm:gap-3 sm:pl-4 sm:pr-1.5 sm:text-sm"
                            >
                                <span>Get a Free SEO Audit</span>

                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white transition-transform duration-300 group-hover:rotate-45 sm:h-9 sm:w-9">
                                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                                </span>
                            </button>

                            <button
                                type="button"
                                className="group inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-900/10 bg-white/85 px-3.5 text-[11px] font-bold text-txtBlack backdrop-blur-xl transition-all duration-300 hover:border-slate-900/20 hover:bg-white sm:h-12 sm:gap-2.5 sm:px-5 sm:text-sm"
                            >
                                Explore SEO Services
                                <ChartNoAxesCombined className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-primary sm:h-4 sm:w-4" />
                            </button>
                        </div>

                        {/* TRUST INDICATORS */}
                        <div className="mt-6 flex max-w-2xl flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-medium text-slate-500 sm:mt-7 sm:gap-x-5 sm:text-xs">
                            <span className="flex items-center gap-1.5 whitespace-nowrap">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                Technical &amp; on-page SEO audits
                            </span>

                            <span className="flex items-center gap-1.5 whitespace-nowrap">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                White-hat authority backlinks
                            </span>

                            <span className="flex items-center gap-1.5 whitespace-nowrap">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                Transparent ROI &amp; rank tracking
                            </span>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;