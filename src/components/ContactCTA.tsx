export function ContactCTA() {
    return (
        <section className="relative overflow-hidden bg-cream border-t border-divider text-brown">
            {/* Decorative grain */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23a)'/%3E%3C/svg%3E")`
            }} />

            <div className="relative section-padding">
                <div className="max-w-2xl mx-auto text-center">
                    {/* Icon */}
                    <div className="w-20 h-20 rounded-2xl bg-bronze/10 border border-bronze/20 flex items-center justify-center mx-auto mb-8 shadow-sm">
                        <span className="text-4xl">🌲</span>
                    </div>

                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold leading-tight">
                        Experience the{" "}
                        <span className="italic font-normal text-bronze">Woods.</span>
                    </h2>
                    <p className="mt-5 text-grey text-base md:text-lg max-w-md mx-auto leading-relaxed font-medium">
                        Open daily from 11:00 AM to 8:30 PM. Tucked amidst the pines, waiting to serve you artisanal bakes and calming vibes.
                    </p>

                    {/* Buttons */}
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">
                        <a
                            href="https://maps.google.com/?q=Woods+Cafe+Upper+Elysium+Shillong"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-12 py-4 rounded-full bg-[#C8A96E] text-[#1a1209] text-base font-bold hover:bg-[#b8993e] transition-all duration-300 shadow-md"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="10" r="3" />
                            </svg>
                            Directions
                        </a>
                        <a
                            href="https://wa.me/919910773360?text=Hi!%20I%27d%20like%20to%20visit%20Woods%20Caf%C3%A9."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-12 py-4 rounded-full border border-brown/30 text-brown text-base font-bold hover:bg-brown/5 transition-all duration-300"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            WhatsApp Us
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
