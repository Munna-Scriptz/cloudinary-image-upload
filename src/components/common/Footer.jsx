import React from "react";
import { BsTwitter, BsYoutube } from "react-icons/bs";
import { FaStar, FaTelegramPlane } from "react-icons/fa";
import { LuApple } from "react-icons/lu";
import { FiSmartphone } from "react-icons/fi";
export default function Footer() {
    const quickLinks = [
        { label: "Features", path: "/" },
        { label: "How It Works", path: "/" },
        { label: "Why Us", path: "/" },
        { label: "AI Insight", path: "/" },
        { label: "Trading Academy & Blog", path: "/" },
        { label: "Support Center", path: "/" },
    ];

    const legalLinks = [
        { label: "Terms of Service", path: "/" },
        { label: "Privacy Policy", path: "/" },
        { label: "Risk Disclosure", path: "/" },
        { label: "Anti-Money Laundering", path: "/" },
        { label: "P2P Report Policy", path: "/" },
        { label: "Cookies Policy", path: "/" },
        { label: "Non-Regulator Policy", path: "/" },
        { label: "Affiliate Terms", path: "/" },
    ];

    return (
        <footer className="relative overflow-hidden bg-white text-slate-900">
            {/* ========================================================= DECORATIVE GRID ========================================================= */}
            <div className=" pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(15,23,42,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,.5)_1px,transparent_1px)] [background-size:70px_70px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)] " />
            {/* Decorative light dots */}
            <div className="pointer-events-none absolute left-[8%] top-[22%] h-1.5 w-1.5 rounded-full bg-primary-light/50 shadow-[0_0_18px_5px_rgba(103,232,249,0.18)]" />
            <div className="pointer-events-none absolute right-[13%] top-[18%] h-1 w-1 rounded-full bg-slate-900/40 shadow-[0_0_14px_4px_rgba(15,23,42,0.1)]" />
            <div className="pointer-events-none absolute bottom-[28%] left-[48%] h-1 w-1 rounded-full bg-primary/50 shadow-[0_0_15px_4px_rgba(147,197,253,0.15)]" />
            {/* Decorative rings */}
            <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full border border-slate-900/[0.025] " />
            <div className="pointer-events-none absolute -right-12 top-36 h-48 w-48 rounded-full border border-slate-900/[0.025] " />
            <div className="pointer-events-none absolute -left-32 bottom-24 h-64 w-64 rounded-full border border-slate-900/[0.02] " />

            <div className="container relative z-10">
                {/* ===================================================== HUGE FOOTER LOGO ===================================================== */}
                <div className="relative w-full overflow-hidden">
                    {/* Glow behind Brand */}
                    <div
                        className="
                        relative w-full
                        py-16 text-center
                        text-[clamp(5rem,15vw,15rem)]
                        font-black uppercase
                        leading-[0.8]
                        tracking-[-0.06em]
                        bg-gradient-to-b
                        from-slate-900
                        from-[25%]
                        via-slate-900/20
                        via-[60%]
                        to-transparent
                        bg-clip-text
                        text-transparent
                        drop-shadow-[0_0_40px_rgba(15,23,42,0.035)]
                    "
                    >
                        Uniquely
                    </div>
                </div>
                {/* ===================================================== MAIN FOOTER GRID ==================================================== */}
                <div className=" pointer-events-none absolute bottom-[-220px] left-1/2 z-0 h-[450px] w-[900px] -translate-x-1/2 rounded-full bg-primary/4 blur-[130px] " />
                <div className="relative grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:py-16">
                    {/* Subtle center light */}
                    <div className="pointer-events-none absolute left-1/2 top-0 h-[2px] w-[60%] -translate-x-1/2 bg-gradient-to-r from-transparent via-slate-900/[0.06] to-transparent" />
                    {/* ================================================= BRAND ================================================= */}
                    <div className="flex min-w-0 flex-col items-start">
                        {/* Logo */}
                        <div
                            className="mb-5"
                        >
                            <span className="text-xl font-bold tracking-tight text-slate-900">
                                BRAND NAME
                            </span>
                        </div>
                        {/* Description */}
                        <p
                            className="mb-6 max-w-[280px] text-xs leading-relaxed text-slate-500 sm:text-sm"
                        >
                            Trade Binary, Forex, and P2P on a single, powerful platform.
                        </p>
                        {/* Socials */}
                        <div
                            className="mb-6 flex gap-2.5"
                        >
                            {[
                                { icon: BsTwitter, label: "Twitter" },
                                { icon: FaTelegramPlane, label: "Telegram" },
                                { icon: BsYoutube, label: "YouTube" },
                            ].map((social, i) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={i}
                                        href="/"
                                        aria-label={social.label}
                                        className="
                                        group relative
                                        flex h-9 w-9
                                        items-center justify-center
                                        overflow-hidden
                                        rounded-lg
                                        border border-slate-900/[0.08]
                                        bg-slate-900/[0.025]
                                        text-slate-500
                                        transition-all duration-300
                                        hover:-translate-y-0.5
                                        hover:border-primary-light/20
                                        hover:bg-primary-light/[0.06]
                                        hover:text-slate-900
                                        hover:shadow-[0_0_25px_rgba(103,232,249,0.10)]
                                    "
                                    >
                                        {/* Hover light */}
                                        <span
                                            className="
                                            absolute inset-0
                                            -translate-x-full
                                            bg-gradient-to-r
                                            from-transparent
                                            via-slate-900/[0.05]
                                            to-transparent
                                            transition-transform
                                            duration-500
                                            group-hover:translate-x-full
                                        "
                                        />
                                        <Icon
                                            size={16}
                                            className="
                                            relative z-10
                                            transition-transform
                                            duration-200
                                            group-hover:scale-110
                                        "
                                        />
                                    </a>
                                );
                            })}
                        </div>
                        {/* ================================================= TRUSTPILOT ================================================= */}
                        <div
                            className="
                            group relative w-full max-w-[340px]
                            overflow-hidden rounded-2xl
                            border border-slate-900/[0.07]
                            bg-slate-900/[0.025]
                            p-4
                            shadow-[0_15px_60px_rgba(0,0,0,0.08)]
                            backdrop-blur-sm
                            transition-all duration-300
                            hover:border-[#00B679]/20
                            hover:shadow-[0_15px_70px_rgba(0,182,121,0.07)]
                        "
                        >
                            {/* Trustpilot glow */}
                            <div
                                className="
                                pointer-events-none absolute
                                -right-10 -top-10
                                h-24 w-24
                                rounded-full
                                bg-[#00B679]/[0.08]
                                blur-2xl
                            "
                            />
                            <div className="relative z-10">
                                <div className="mb-1 flex items-center justify-between">
                                    <h3 className="text-base font-extrabold text-slate-900">
                                        Excellent
                                    </h3>
                                    <div className="flex gap-1 text-[#00B679] drop-shadow-[0_0_8px_rgba(0,182,121,0.25)]">
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar className="text-[#00B679]/70" />
                                    </div>
                                </div>
                                <p className="mb-2 text-xs text-slate-500">
                                    Based on{" "}
                                    <strong className="font-semibold text-slate-900">
                                        1,234 reviews
                                    </strong>{" "}
                                    on
                                </p>
                                <div className="flex items-center gap-1.5 text-base font-bold text-slate-900">
                                    <FaStar className="text-[#00B679] drop-shadow-[0_0_7px_rgba(0,182,121,0.35)]" />
                                    <span>Trustpilot</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* ================================================= QUICK LINKS ================================================= */}
                    <div
                    >
                        <FooterColumn title="Quick Links" links={quickLinks} />
                    </div>
                    {/* ================================================= LEGAL ================================================= */}
                    <div
                    >
                        <FooterColumn title="Legal" links={legalLinks} />
                    </div>
                    {/* ================================================= APP DOWNLOAD ================================================= */}
                    <div
                    >
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-900 opacity-90">
                            App Download
                        </h3>
                        <div className="space-y-3">
                            {/* App Store */}
                            <a
                                href="/"
                                className="
                                group relative flex h-12
                                w-full max-w-[240px]
                                items-center gap-3.5
                                overflow-hidden rounded-xl
                                border border-slate-900/[0.08]
                                bg-slate-900/[0.025]
                                px-4
                                transition-all duration-300
                                hover:-translate-y-0.5
                                hover:border-slate-900/20
                                hover:bg-slate-900/[0.05]
                                hover:shadow-[0_10px_35px_rgba(15,23,42,0.04)]
                            "
                            >
                                <span
                                    className="
                                    absolute inset-0
                                    -translate-x-full
                                    bg-gradient-to-r
                                    from-transparent
                                    via-slate-900/[0.04]
                                    to-transparent
                                    transition-transform duration-500
                                    group-hover:translate-x-full
                                "
                                />
                                <LuApple
                                    size={22}
                                    className="
                                    relative z-10 text-slate-900
                                    transition-transform duration-200
                                    group-hover:scale-110
                                "
                                />
                                <div className="relative z-10">
                                    <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                        Download on the
                                    </p>
                                    <p className="text-xs font-semibold text-slate-900">App Store</p>
                                </div>
                            </a>
                            {/* Google Play */}
                            <a
                                href="/"
                                className="
                                group relative flex h-12
                                w-full max-w-[240px]
                                items-center gap-3.5
                                overflow-hidden rounded-xl
                                border border-slate-900/[0.08]
                                bg-slate-900/[0.025]
                                px-4
                                transition-all duration-300
                                hover:-translate-y-0.5
                                hover:border-slate-900/20
                                hover:bg-slate-900/[0.05]
                                hover:shadow-[0_10px_35px_rgba(15,23,42,0.04)]
                            "
                            >
                                <span
                                    className="
                                    absolute inset-0
                                    -translate-x-full
                                    bg-gradient-to-r
                                    from-transparent
                                    via-slate-900/[0.04]
                                    to-transparent
                                    transition-transform duration-500
                                    group-hover:translate-x-full
                                "
                                />
                                <FiSmartphone
                                    size={20}
                                    className="
                                    relative z-10 text-slate-900
                                    transition-transform duration-200
                                    group-hover:scale-110
                                "
                                />
                                <div className="relative z-10">
                                    <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                        GET IT ON
                                    </p>
                                    <p className="text-xs font-semibold text-slate-900">
                                        Google Play
                                    </p>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            {/* ========================================================= COPYRIGHT ========================================================= */}
            <div className="relative">
                {/* Soft light separator — NOT a border */}
                <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[90%] -translate-x-1/2 bg-gradient-to-r from-transparent via-slate-900/[0.07] to-transparent" />
                <div
                    className="
                    mx-auto flex max-w-7xl
                    items-center justify-center
                    px-6 py-5
                    text-xs text-slate-500
                    sm:px-8
                "
                >
                    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
                        <span>© 2026 BRAND NAME.</span>
                        <span className="text-slate-400">|</span>
                        <span>All rights reserved.</span>
                    </div>
                </div>
            </div>
        </footer>

    );
}

/* ========================================================= FOOTER COLUMN ========================================================= */

function FooterColumn({ title, links }) {
    return (
        <div>
            {" "}
            {/* Highlighted heading */}{" "}
            <div className="relative mb-5 inline-block">
                {" "}
                <h3 className=" relative z-10 text-sm font-bold uppercase tracking-[0.14em] text-white ">
                    {" "}
                    {title}{" "}
                </h3>{" "}
                {/* Heading glow */}{" "}
                <span className=" pointer-events-none absolute -inset-x-3 -inset-y-2 rounded-full bg-primary-light/[0.06] blur-xl " />{" "}
                {/* Small accent line */}{" "}
                <span className=" absolute -bottom-2 left-0 h-[2px] w-7 rounded-full bg-gradient-to-r from-primary-light to-transparent shadow-[0_0_10px_rgba(103,232,249,0.45)] " />{" "}
            </div>{" "}
            <ul className="space-y-3">
                {" "}
                {links.map((link, i) => (
                    <li
                        key={i}
                    >
                        {" "}
                        <a
                            href={link.path}
                            className=" group flex items-center text-xs text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-white sm:text-sm "
                        >
                            {" "}
                            {/* Arrow */}{" "}
                            <span className=" mr-2 flex h-4 w-4 shrink-0 items-center justify-center text-[11px] text-slate-600 transition-all duration-300 group-hover:text-primary-light group-hover:translate-x-0.5 ">
                                {" "}
                                →{" "}
                            </span>{" "}
                            {/* Link text */}{" "}
                            <span className=" transition-all duration-300 group-hover:text-white ">
                                {" "}
                                {link.label}{" "}
                            </span>{" "}
                            {/* Tiny hover glow */}{" "}
                            <span className=" ml-1.5 h-1 w-1 rounded-full bg-primary-light opacity-0 blur-[2px] transition-opacity duration-300 group-hover:opacity-70 " />{" "}
                        </a>{" "}
                    </li>
                ))}{" "}
            </ul>{" "}
        </div>
    );
}
