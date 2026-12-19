import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Navbar() {
    const [activeTab, setActiveTab] = useState('Home');
    const [selectedLang, setSelectedLang] = useState('EN');
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };

        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About Us', href: '#about' },
        { name: 'Contact Us', href: '#contact' },
        { name: 'Support', href: '#support' }
    ];

    return (
        <header
            id="navbar"
            className={`fixed top-0 left-0 right-0 z-50 hidden lg:block
                transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                ${isScrolled
                    ? 'pt-3 px-6'
                    : 'pt-0 px-0'
                }`}
        >
            <div className="container">
                <div
                    className={`flex items-center justify-between gap-4
                        transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                        ${isScrolled
                            ? 'px-4 py-2.5 rounded-full bg-glass/90 border border-[#E8E1D7] shadow-lg shadow-[#292722]/5 backdrop-blur-xl'
                            : 'px-6 py-5 rounded-none bg-transparent border border-transparent shadow-none backdrop-blur-none'
                        }`}
                >

                    {/* BRAND LOGO */}
                    <a
                        href="#home"
                        className="flex items-center gap-2.5 shrink-0 pl-2"
                        aria-label="Start Uniquely home"
                    >
                        <img
                            src="/logo.png"
                            alt="Start Uniquely"
                            className="h-8"
                        />
                    </a>

                    {/* NAVIGATION MENU */}
                    <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-transparent">
                        {navLinks.map((link) => {
                            const isActive = activeTab === link.name;

                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setActiveTab(link.name)}
                                    className={`relative px-4 py-2 rounded-full text-xs tracking-wide transition-all duration-300 ${isActive
                                        ? 'text-white font-black bg-primary-gradient border border-primary/30 shadow-sm'
                                        : 'text-txtBlack/70 font-semibold hover:text-txtBlack hover:bg-primary/5'
                                        }`}
                                >
                                    {link.name}
                                </a>
                            );
                        })}
                    </nav>

                    {/* LANGUAGE & CTA */}
                    <div className="flex items-center gap-2.5 shrink-0">

                        {/* LANGUAGE TOGGLE */}
                        <div className="flex items-center gap-0.5 p-1 rounded-full bg-primary/5 border border-primary/10">
                            {['EN', 'BN'].map((lang) => {
                                const isActive = selectedLang === lang;

                                return (
                                    <button
                                        key={lang}
                                        onClick={() => setSelectedLang(lang)}
                                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all duration-300 cursor-pointer ${isActive
                                            ? 'bg-primary-gradient text-white shadow-sm'
                                            : 'text-subTxt hover:text-txtBlack'
                                            }`}
                                    >
                                        {lang === 'EN' ? 'Eng' : 'বাংলা'}
                                    </button>
                                );
                            })}
                        </div>

                        {/* REQUEST A DEMO */}
                        <button className="flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-primary-gradient text-white text-xs font-extrabold hover:brightness-105 transition-all cursor-pointer group">
                            <span>Request a Demo</span>

                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#292722] text-white transition-transform duration-300 group-hover:rotate-45">
                                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                            </span>
                        </button>

                    </div>
                </div>
            </div>
        </header>
    );
}
