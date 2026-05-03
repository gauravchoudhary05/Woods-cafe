"use client";

import Image from "next/image";

export function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-forest"
        >
            {/* Background Image */}
            <Image
                src="/woods-hero.jpg"
                alt="Woods Café Shillong - A serene escape amidst pine trees"
                fill
                className="object-cover scale-105"
                priority
                quality={95}
            />

            {/* Light cream overlay for dark text visibility */}
            <div className="absolute inset-0 bg-cream/30 backdrop-brightness-110" />

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
                {/* Overline */}
                <p className="animate-fade-up text-bronze tracking-[0.3em] uppercase text-xs md:text-sm font-bold mb-6 flex items-center justify-center gap-3">
                    <span className="w-8 h-px bg-bronze/30" />
                    Organic · Minimalist · Shillong
                    <span className="w-8 h-px bg-bronze/30" />
                </p>

                {/* Main Title */}
                <h1 className="animate-fade-up animate-fade-up-delay-1 font-[family-name:var(--font-display)] text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-brown leading-[0.9] tracking-tight">
                    WOODS
                    <br />
                    <span className="italic font-normal text-bronze">CAFÉ</span>
                </h1>

                {/* Tagline */}
                <p className="animate-fade-up animate-fade-up-delay-2 mt-6 md:mt-8 text-brown/80 text-base md:text-lg lg:text-xl font-medium max-w-lg mx-auto leading-relaxed">
                    A calm escape amidst the tall pine trees of Shillong. Experience raw, organic vibes and artisanal culinary craft.
                </p>

                {/* CTA Buttons */}
                <div className="animate-fade-up animate-fade-up-delay-3 mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href="#menu"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-12 py-4 rounded-full bg-[#C8A96E] text-[#1a1209] text-base font-bold hover:bg-[#b8993e] transition-all duration-300 shadow-lg"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" /></svg>
                        View Menu
                    </a>
                    <a
                        href="https://maps.google.com/?q=Woods+Cafe+Upper+Elysium+Shillong"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-12 py-4 rounded-full border border-white/80 text-white text-base font-bold hover:bg-white/10 hover:border-white transition-all duration-300"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="10" r="3" /></svg>
                        Get Directions
                    </a>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-fade-up animate-fade-up-delay-4">
                <div className="flex flex-col items-center gap-2 text-white/40">
                    <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
                    <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path d="M19 14l-7 7m0 0l-7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
