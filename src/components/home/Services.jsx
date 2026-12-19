import { Search, Share2, ShoppingBag, Palette, ArrowUpRight, Check, TrendingUp } from "lucide-react";

import heroBg2 from "/heroBg2.jpg";

export default function Services() {
    const services = [
        {
            number: "01",
            icon: Search,
            title: "Search Engine Optimization",
            shortTitle: "SEO, AEO & GEO",
            description:
                "Build long-term search visibility, attract qualified visitors, and make your brand discoverable across search engines and AI-powered platforms.",
            features: [
                "Keyword & competitor research",
                "Technical & on-page SEO",
                "AEO & AI search optimization",
                "Generative Engine Optimization",
                "Local SEO & Google rankings",
                "Quality link building",
            ],
            accent: "text-emerald-700",
            bg: "bg-emerald-50",
            border: "border-emerald-200/80",
            iconBg: "bg-emerald-100",
            span: "lg:col-span-5",
        },
        {
            number: "02",
            icon: Share2,
            title: "Social Media Marketing",
            shortTitle: "SMM",
            description:
                "Turn your social presence into a powerful brand asset with strategic content, meaningful engagement, and campaigns designed to grow your audience.",
            features: [
                "Social media strategy",
                "Content planning & creation",
                "Facebook & Instagram marketing",
                "Community management",
                "Paid social campaigns",
                "Performance & engagement reports",
            ],
            accent: "text-sky-700",
            bg: "bg-sky-50",
            border: "border-sky-200/80",
            iconBg: "bg-sky-100",
            span: "lg:col-span-7",
        },
        {
            number: "03",
            icon: ShoppingBag,
            title: "Google Ads & Shopify",
            shortTitle: "ADS & E-COMMERCE",
            description:
                "Reach customers with targeted advertising and create better shopping experiences through optimized e-commerce campaigns and Shopify solutions.",
            features: [
                "Google Search & Display Ads",
                "Shopping & Performance Max",
                "Shopify store optimization",
                "Remarketing campaigns",
                "Conversion tracking & analytics",
                "Campaign & bid optimization",
            ],
            accent: "text-amber-700",
            bg: "bg-amber-50",
            border: "border-amber-200/80",
            iconBg: "bg-amber-100",
            span: "lg:col-span-7",
        },
        {
            number: "04",
            icon: Palette,
            title: "Graphic Design",
            shortTitle: "CREATIVE DESIGN",
            description:
                "Create a consistent and memorable visual identity with professional graphics, polished product images, and creative assets that communicate your brand.",
            features: [
                "Clipping path & image masking",
                "Professional photo retouching",
                "Background removal",
                "Liquify & image manipulation",
                "Brand & social media creatives",
                "Layout, guides & alignment",
            ],
            accent: "text-purple-700",
            bg: "bg-purple-50",
            border: "border-purple-200/80",
            iconBg: "bg-purple-100",
            span: "lg:col-span-5",
        },
    ];

    return (
        <section id="services" className="py-10 text-slate-900 sm:py-14 lg:py-16">
            <div className="container">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                    {/* Header tile */}
                    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                What we do
                            </p>

                            <h2 className="mt-2 text-3xl font-black leading-[1.1] tracking-[-0.04em] sm:text-4xl lg:text-[42px]">
                                Solutions built for{" "}
                                <span className="text-primary">your next level.</span>
                            </h2>

                            <p className="mt-3 max-w-xl text-[13px] leading-6 text-slate-500">
                                From search visibility to social engagement and creative
                                experiences, we bring the right digital strategies together
                                to help your business grow.
                            </p>
                        </div>

                        {/* The only redirect button */}
                        <a
                            href="https://upwordranking.com/services/"
                            className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:gap-3 hover:opacity-90"
                        >
                            Explore Services
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                    </div>

                    {/* Image tile */}
                    <div className="relative min-h-[180px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-5">
                        <img
                            src={heroBg2}
                            alt="Digital services visual"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 to-transparent" />

                        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-slate-800 shadow">
                            <TrendingUp className="h-3.5 w-3.5 text-primary" />
                            Digital Growth
                        </div>
                    </div>

                    {/* Service tiles */}
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <article
                                key={service.number}
                                className={`flex flex-col rounded-2xl border ${service.border} ${service.bg} p-5 sm:p-6 ${service.span}`}
                            >
                                {/* Icon + (title / short title) + number */}
                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex min-w-0 items-center gap-3">
                                        <div
                                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${service.iconBg} ${service.accent}`}
                                        >
                                            <Icon size={20} strokeWidth={1.9} />
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="text-base font-extrabold leading-tight tracking-tight text-txtBlack sm:text-lg">
                                                {service.title}
                                            </h3>
                                            <p
                                                className={`mt-0.5 text-[10px] font-bold uppercase tracking-[0.08em] ${service.accent}`}
                                            >
                                                {service.shortTitle}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Bordered counter */}
                                    <span
                                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${service.border} bg-white font-mono text-sm font-bold ${service.accent}`}
                                    >
                                        {service.number}
                                    </span>
                                </div>

                                <p className="mt-4 text-[13px] leading-6 text-slate-600">
                                    {service.description}
                                </p>

                                {/* Features with ticks */}
                                <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 border-t border-black/5 pt-4 sm:grid-cols-2">
                                    {service.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-2 text-[12.5px] font-medium leading-5 text-slate-700"
                                        >
                                            <Check
                                                className={`mt-0.5 h-4 w-4 shrink-0 ${service.accent}`}
                                                strokeWidth={2.5}
                                            />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}