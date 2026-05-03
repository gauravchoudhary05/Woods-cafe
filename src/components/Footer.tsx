export function Footer() {
    return (
        <footer className="bg-cream-dark border-t border-divider text-brown/60">
            <div className="max-w-6xl mx-auto px-5 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
                    {/* Brand */}
                    <div>
                        <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-brown mb-4">
                            Woods Café
                        </h3>
                        <p className="text-sm leading-relaxed max-w-xs font-medium">
                            Organic · Minimalistic · Calming. Tucked amidst the tall pine trees of Shillong, Woods Café offers a serene escape and artisanal culinary craft.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-brown text-sm font-bold uppercase tracking-wider mb-5">Navigation</h4>
                        <nav className="flex flex-col gap-3">
                            <a href="#menu" className="text-sm hover:text-bronze transition-colors font-medium">Culinary Menu</a>
                            <a href="#reviews" className="text-sm hover:text-bronze transition-colors font-medium">Guest Experiences</a>
                            <a href="#location" className="text-sm hover:text-bronze transition-colors font-medium">Locate Us</a>
                        </nav>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-brown text-sm font-bold uppercase tracking-wider mb-5">Connect</h4>
                        <div className="flex flex-col gap-3 text-sm">
                            <p className="font-medium italic">Upper Elysium, Bomfyle Road,<br />Opposite UDP Office, Laitumkhrah,<br />Shillong 793003</p>
                            <a href="https://instagram.com" target="_blank" className="hover:text-bronze transition-colors font-medium">@woodscafeshillong</a>
                            <p className="font-bold text-bronze">Daily · 11:00 AM – 8:30 PM</p>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-12 pt-8 border-t border-divider flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-grey">
                    <p>© {new Date().getFullYear()} Woods Café Shillong. All rights reserved.</p>
                    <p className="flex items-center gap-4 font-medium">
                        <span>Dine-in</span>
                        <span className="w-1 h-1 rounded-full bg-divider" />
                        <span>Drive-through</span>
                        <span className="w-1 h-1 rounded-full bg-divider" />
                        <span>Delivery</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
