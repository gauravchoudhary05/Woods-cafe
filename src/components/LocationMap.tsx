export function LocationMap() {
    return (
        <section id="location" className="section-padding bg-cream">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10 md:mb-14">
                    <span className="text-bronze tracking-[0.25em] uppercase text-xs font-semibold">
                        Find Us
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-brown mt-3">
                        We&apos;re Right{" "}
                        <span className="italic font-normal text-bronze">Here.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12">
                    {/* Map */}
                    <div className="md:col-span-3 rounded-2xl overflow-hidden border border-divider shadow-sm aspect-[4/3] md:aspect-auto md:min-h-[400px]">
                        <iframe
                            title="Woods Café Shillong Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.1!2d91.884!3d25.568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sWoods+Cafe+Laitumkhrah!5e0!3m2!1sen!2sin!4v1"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: 300, filter: "contrast(1.1) brightness(0.9)" }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>

                    {/* Address Info */}
                    <div className="md:col-span-2 flex flex-col justify-center gap-8">
                        <div>
                            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-brown mb-4">
                                Woods Café Shillong
                            </h3>
                            <address className="not-italic text-grey text-[15px] leading-relaxed">
                                Upper Elysium, Bomfyle Road,<br />
                                Opposite UDP Office, Laitumkhrah,<br />
                                Shillong, Meghalaya 793003
                            </address>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-sm">
                                <svg className="w-5 h-5 text-bronze shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span className="text-grey font-medium">Daily · 11:00 AM – 8:30 PM</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <svg className="w-5 h-5 text-bronze shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" /><circle cx="12" cy="10" r="3" />
                                </svg>
                                <span className="text-grey font-medium">₹1–800 per person</span>
                            </div>
                        </div>

                        {/* Big CTA */}
                        <a
                            href="https://maps.google.com/?q=Woods+Cafe+Upper+Elysium+Shillong"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-3 w-full px-8 py-5 rounded-full bg-[#C8A96E] text-[#1a1209] text-base font-bold hover:bg-[#b8993e] transition-all duration-300 shadow-md mt-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="10" r="3" />
                            </svg>
                            Get Directions
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
