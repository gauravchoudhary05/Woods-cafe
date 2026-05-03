"use client";

import { useState, useEffect } from "react";

export function StickyHeader() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                scrolled
                    ? "bg-cream/95 backdrop-blur-xl border-b border-divider py-3 shadow-md"
                    : "bg-transparent py-6"
            }`}
        >
            <div className="max-w-6xl mx-auto px-5 flex items-center justify-between">
                {/* Logo */}
                <a href="#hero" className="flex items-center gap-2">
                    <span
                        className={`font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold transition-colors duration-300 text-brown`}
                    >
                        Woods Café
                    </span>
                </a>

                {/* Nav links — desktop only */}
                <nav
                    className={`hidden md:flex items-center gap-8 text-sm font-bold transition-colors duration-300 text-brown/70`}
                >
                    <a href="#menu" className="hover:text-bronze transition-colors">Menu</a>
                    <a href="#gallery" className="hover:text-bronze transition-colors">Gallery</a>
                    <a href="#reviews" className="hover:text-bronze transition-colors">Reviews</a>
                    <a href="#location" className="hover:text-bronze transition-colors">Location</a>
                </nav>

                {/* CTA Buttons */}
                <div className="flex items-center gap-3">
                    <a
                        href="#menu"
                        className={`hidden sm:inline-flex px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                            scrolled
                                ? "bg-brown text-white hover:bg-brown-light"
                                : "bg-brown/10 text-brown border border-brown/20 hover:bg-brown/20"
                        }`}
                    >
                        Menu
                    </a>
                    <a
                        href="tel:09910773360"
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold bg-[#C8A96E] text-[#1a1209] hover:bg-[#b8993e] transition-all duration-300 shadow-md"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="hidden lg:inline">099107 73360</span>
                    </a>
                </div>
            </div>
        </header>
    );
}
