import { useEffect, useState } from "react";
import { ArrowUpRight, ChartNoAxesCombined, ChevronRight, Globe, Home, Info, LifeBuoy, Mail, X } from "lucide-react";
const LANGUAGES = ["EN", "বাং"];

export default function ResNavbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("Home");
    const [selectedLang, setSelectedLang] = useState("EN");
    const [scrolled, setScrolled] = useState(false);

    /* --------------------------------BODY SCROLL LOCK & Scroll --------------------------------- */
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
            document.body.style.touchAction = "none";
        } else {
            document.body.style.overflow = "";
            document.body.style.touchAction = "";
        }

        return () => {
            document.body.style.overflow = "";
            document.body.style.touchAction = "";
        };
    }, [isOpen]);

    useEffect(() => {
        const handleScroll = () => {
            const currentScroll = window.pageYOffset;
            const nav = document.getElementById("navbar2");
            setScrolled(window.scrollY > 20)
            if (nav) {
                if (prevScroll > currentScroll) {
                    nav.style.top = "0";
                } else {
                    nav.style.top = "-100px";

                }
            }
            prevScroll = currentScroll;
        };
        window.addEventListener("scroll", handleScroll);
        let prevScroll = window.pageYOffset;
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    /* --------------------------------Nav Links --------------------------------- */
    const closeMenu = () => setIsOpen(false);

    const NAV_LINKS = [
        {
            name: "Home",
            href: "#home",
            icon: Home,
        },
        {
            name: "About Us",
            href: "#about",
            icon: Info,
        },
        {
            name: "Contact Us",
            href: "#contact",
            icon: Mail,
        },
        {
            name: "Support",
            href: "#support",
            icon: LifeBuoy,
        },
    ];


    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50 lg:hidden">
                {/* BACKDROP */}
                <div
                    aria-hidden="true"
                    onClick={closeMenu}
                    className={`fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-md transition-opacity duration-300 ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"
                        }`}
                >
                    <div className="absolute left-0 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-[90px]" />
                </div>

                {/* TOP BAR */}
                <div
                    id="navbar2"
                    className="relative z-50 mx-3 mt-3 rounded-full border border-slate-900/10 bg-white px-3.5 py-2.5 shadow-lg shadow-slate-900/[0.06] transition-all duration-300 sm:mx-5"
                >
                    <div className="flex items-center justify-between gap-3">
                        <a
                            href="#home"
                            onClick={closeMenu}
                            aria-label="Start Uniquely home"
                            className="flex items-center gap-2 shrink-0"
                        >
                            <img src="/logo.png" alt="logo" className="h-5.5" aria-hidden="true" />

                            {/* <img src="/favicon.svg" alt="" className="h-8 w-8 rounded-lg" aria-hidden="true" />
                            <span className="whitespace-nowrap text-base font-black tracking-tight text-slate-900">
                                Start Uniquely
                            </span> */}
                        </a>

                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-0.5 p-1 rounded-full bg-slate-900/[0.04] border border-slate-900/5">
                                {['EN', 'BN'].map((lang) => {
                                    const isActive = selectedLang === lang;

                                    return (
                                        <button
                                            key={lang}
                                            onClick={() => setSelectedLang(lang)}
                                            className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all duration-300 cursor-pointer ${isActive
                                                ? 'bg-primary-gradient text-white shadow-sm'
                                                : 'text-slate-500 hover:text-slate-900'
                                                }`}
                                        >
                                            {lang === 'EN' ? 'EN' : 'বাং'}
                                        </button>
                                    );
                                })}
                            </div>
                            {/* MENU TOGGLE */}
                            <button
                                type="button"
                                onClick={() => setIsOpen((open) => !open)}
                                aria-expanded={isOpen}
                                aria-controls="mobile-menu"
                                aria-label={isOpen ? "Close menu" : "Open menu"}
                                className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 ${isOpen
                                    ? "border-primary/30 bg-primary/10"
                                    : "border-slate-900/10 bg-slate-900/[0.04]"
                                    }`}
                            >
                                <span className="relative block h-4 w-4">
                                    <span
                                        style={{
                                            top: isOpen ? "50%" : "20%",
                                            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                                        }}
                                        className="absolute left-0 h-0.5 w-full rounded-full bg-slate-900 transition-all duration-300"
                                    />
                                    <span
                                        style={{
                                            opacity: isOpen ? 0 : 1,
                                            transform: isOpen ? "scaleX(0)" : "scaleX(1)",
                                        }}
                                        className="absolute right-0 top-1/2 h-0.5 w-3 rounded-full bg-primary transition-all duration-200"
                                    />
                                    <span
                                        style={{
                                            top: isOpen ? "50%" : "80%",
                                            transform: isOpen ? "rotate(-45deg)" : "rotate(0deg)",
                                        }}
                                        className="absolute left-0 h-0.5 w-full rounded-full bg-slate-900 transition-all duration-300"
                                    />
                                </span>
                            </button>
                        </div>
                    </div>
                </div>


                {/* LEFT DRAWER */}
                <aside
                    id="mobile-menu"
                    inert={!isOpen}
                    className={`fixed inset-y-0 left-0 z-50 flex w-[84vw] max-w-[340px] flex-col overflow-hidden border-r border-slate-900/10 bg-white/95 shadow-[20px_0_80px_rgba(0,0,0,0.15)] backdrop-blur-2xl transition-[transform,visibility] duration-300 ease-out ${isOpen
                        ? "visible translate-x-0"
                        : "invisible -translate-x-[105%]"
                        }`}
                >
                    {/* AMBIENT GLOW */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/[0.08] blur-[90px]"
                    />

                    {/* DRAWER HEADER */}
                    <div className="relative flex items-center justify-between border-b border-slate-900/[0.07] px-4 py-4">
                        <a href="/" onClick={closeMenu} className="flex items-center gap-2">
                            <img src="/logo.png" alt="logo" className="h-5.5" aria-hidden="true" />

                            {/* <img src="/favicon.svg" alt="" className="h-8 w-8 rounded-lg" aria-hidden="true" />
                            <span className="text-base font-black tracking-tight text-slate-900">
                                Start Uniquely
                            </span> */}
                        </a>

                        <button
                            type="button"
                            onClick={closeMenu}
                            aria-label="Close menu"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-900/10 bg-slate-900/[0.04] text-slate-500 transition-all hover:border-primary/30 hover:bg-primary/10 hover:text-primary"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>

                    {/* DRAWER CONTENT */}
                    <div className="relative flex-1 overflow-y-auto overscroll-contain px-3.5 py-5">
                        <nav aria-label="Primary" className="space-y-1">
                            {NAV_LINKS.map(({ name, href, icon: Icon }) => {
                                const isActive = activeTab === name;

                                return (
                                    <a
                                        key={name}
                                        href={href}
                                        onClick={() => {
                                            setActiveTab(name);
                                            closeMenu();
                                        }}
                                        className={`group relative flex items-center gap-2.5 overflow-hidden rounded-xl px-2.5 py-2.5 transition-all duration-300 active:scale-[0.98] ${isActive
                                            ? "bg-primary-gradient text-white shadow-sm"
                                            : "text-slate-600 hover:bg-slate-900/[0.04]"
                                            }`}
                                    >
                                        <span
                                            className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${isActive
                                                ? "border-white/20 bg-black/10"
                                                : "border-slate-900/10 bg-slate-900/[0.04] text-primary"
                                                }`}
                                        >
                                            <Icon className="h-4 w-4" />
                                        </span>

                                        <span
                                            className={`relative z-10 flex-1 text-[13px] tracking-wide ${isActive ? "font-bold" : "font-semibold"
                                                }`}
                                        >
                                            {name}
                                        </span>

                                        <ChevronRight
                                            className={`relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 ${isActive ? "text-white/70" : "text-slate-400"
                                                }`}
                                        />
                                    </a>
                                );
                            })}
                        </nav>

                        <div className="my-5 h-px bg-gradient-to-r from-primary/20 via-slate-900/5 to-transparent" />

                        {/* LANGUAGE */}
                        <div>
                            <div className="mb-2.5 flex items-center gap-2 px-1">
                                <Globe className="h-3.5 w-3.5 text-primary" />
                                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                                    Language
                                </span>
                            </div>

                            <div className="flex items-center gap-0.5 p-1 rounded-full bg-slate-900/[0.04] border border-slate-900/5">
                                {['EN', 'BN'].map((lang) => {
                                    const isActive = selectedLang === lang;

                                    return (
                                        <button
                                            key={lang}
                                            onClick={() => setSelectedLang(lang)}
                                            className={`px-3 py-1.5 rounded-full text-[11px] w-full font-bold transition-all duration-300 cursor-pointer ${isActive
                                                ? 'bg-primary-gradient text-white shadow-sm'
                                                : 'text-slate-500 hover:text-slate-900'
                                                }`}
                                        >
                                            {lang === 'EN' ? 'Eng' : 'বাংলা'}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* DRAWER FOOTER - HERO CTAs */}
                    <div className="relative space-y-2 border-t border-slate-900/[0.06] p-3.5">
                        {/* PRIMARY CTA */}
                        <button
                            type="button"
                            onClick={closeMenu}
                            className="group flex h-10 w-full cursor-pointer items-center justify-between rounded-full bg-primary-gradient pl-4 pr-1.5 text-xs font-extrabold text-white transition-all hover:brightness-105"
                        >
                            <span>Request a Demo</span>

                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white transition-transform duration-300 group-hover:rotate-45">
                                <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                            </span>
                        </button>

                        {/* SECONDARY CTA */}
                        <button
                            type="button"
                            onClick={closeMenu}
                            className="group flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-900/10 bg-white/70 text-xs font-bold text-txtBlack backdrop-blur-xl transition-all hover:bg-white hover:border-slate-900/20"
                        >
                            Explore Our Services
                            <ChartNoAxesCombined className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-primary" />
                        </button>
                    </div>
                </aside>
            </header>

        </>

    );
}