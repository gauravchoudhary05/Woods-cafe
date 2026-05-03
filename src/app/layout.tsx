import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    variable: "--font-display",
    display: "swap",
    weight: ["300", "400", "500", "600", "700"],
    style: ["normal", "italic"],
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-body",
    display: "swap",
    weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: "Woods Café Shillong — Serene Dining Amidst Pine Trees",
    description:
        "Experience the calming vibe of Woods Café in Laitumkhrah, Shillong. Organic setup, minimalist decor, and delicious Korean Ramen, Burgers, and Parathas. Open daily until 8:30 PM.",
    keywords: [
        "Woods Café Shillong",
        "Laitumkhrah cafe",
        "Korean Ramen Shillong",
        "best cafe in Laitumkhrah",
        "organic cafe Shillong",
        "pine trees cafe Shillong",
        "Woods Cafe Upper Elysium",
        "calming dining experience Shillong",
    ],
    openGraph: {
        title: "Woods Café Shillong — Serene Dining Amidst Pine Trees",
        description:
            "A calm escape amidst the pine trees. Enjoy specialty coffee and organic vibes in the heart of Shillong.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
            <body>{children}</body>
        </html>
    );
}
