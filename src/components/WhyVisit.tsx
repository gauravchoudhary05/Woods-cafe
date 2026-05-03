export function WhyVisit() {
    const reasons = [
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: "Woods View",
            description: "Set amidst tall pine trees, offering a serene and calming escape from the city hustle.",
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: "Organic Vibe",
            description: "A minimalistic, raw, and organic setup that feels grounded and naturally calming.",
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: "Culinary Craft",
            description: "Famous for our signature Korean Ramen Bowls and handcrafted Classic Burgers.",
        },
        {
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M12 3v1m0 16v1m9-9h-1M4 11H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: "Peaceful Escape",
            description: "The ultimate haven for slow afternoons, deep work, or meaningful quiet conversations.",
        },
    ];

    return (
        <section className="section-padding bg-cream-dark">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10 md:mb-14">
                    <span className="text-bronze tracking-[0.25em] uppercase text-xs font-semibold">
                        The Experience
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-brown mt-3">
                        A Breath of{" "}
                        <span className="italic font-normal text-bronze">Fresh Air.</span>
                    </h2>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {reasons.map((r) => (
                        <div
                            key={r.title}
                            className="bg-white rounded-2xl border border-divider p-6 md:p-7 hover:shadow-lg hover:border-bronze/30 transition-all duration-400 group"
                        >
                            <div className="text-bronze group-hover:text-bronze-dark transition-colors duration-300 mb-4">
                                {r.icon}
                            </div>
                            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-brown mb-2">
                                {r.title}
                            </h3>
                            <p className="text-grey text-sm leading-relaxed">
                                {r.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
