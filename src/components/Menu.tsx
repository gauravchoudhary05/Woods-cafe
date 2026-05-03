"use client";

import { useState } from "react";

/* ─── Types ─── */
interface MenuItem {
    name: string;
    price: string;
    tag?: string;
}

interface MenuCategory {
    id: string;
    label: string;
    icon: string;
    items: MenuItem[];
}

/* ─── Full Real Menu Data for Woods Café ─── */
const menuData: MenuCategory[] = [
    {
        id: "bowls",
        label: "Signature Bowls",
        icon: "🍜",
        items: [
            { name: "Korean Chicken Ramen Bowl", price: "₹280", tag: "Signature" },
            { name: "Spicy Korean Chicken Bowl", price: "₹260", tag: "Hot" },
            { name: "Classic Veg Ramen", price: "₹220" },
            { name: "Teriyaki Chicken Bowl", price: "₹270" },
        ],
    },
    {
        id: "bites",
        label: "Classic Bites",
        icon: "🍔",
        items: [
            { name: "Classic Chicken Burger", price: "₹179", tag: "Best Value" },
            { name: "Crispy Chicken Fries", price: "₹160", tag: "Popular" },
            { name: "Classic Margherita Pizza", price: "₹320" },
            { name: "Chicken Loaded Pizza", price: "₹380", tag: "Must Try" },
            { name: "Chicken Wings (6pcs)", price: "₹220" },
        ],
    },
    {
        id: "snacks",
        label: "Breakfast & Snacks",
        icon: "🥪",
        items: [
            { name: "Egg Paratha", price: "₹90", tag: "Home Style" },
            { name: "Aloo Paratha", price: "₹80" },
            { name: "Grilled Chicken Sandwich", price: "₹180", tag: "Popular" },
            { name: "Cheese Herb Sandwich", price: "₹160" },
            { name: "Paneer Tikka Sandwich", price: "₹170" },
            { name: "French Fries", price: "₹120" },
        ],
    },
    {
        id: "drinks",
        label: "Refreshments",
        icon: "☕",
        items: [
            { name: "Mint Tea", price: "₹60", tag: "Organic" },
            { name: "Choco Mocha", price: "₹160", tag: "Sweet" },
            { name: "Specialty Black Coffee", price: "₹120" },
            { name: "Cold Coffee with Ice Cream", price: "₹180" },
            { name: "Fresh Lime Soda", price: "₹90" },
        ],
    },
];

/* ─── Menu Item Row ─── */
function MenuItemRow({ item }: { item: MenuItem }) {
    return (
        <div className="flex items-baseline justify-between py-4 group">
            <div className="flex items-center gap-2 min-w-0">
                <span className="text-[15px] md:text-base text-brown font-medium truncate">
                    {item.name}
                </span>
                {item.tag && (
                    <span className="shrink-0 px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wider font-bold bg-tag text-brown border border-divider">
                        {item.tag}
                    </span>
                )}
            </div>
            <div className="flex-1 border-b border-dotted border-grey-light mx-3 relative top-[-3px]" />
            <span className="font-[family-name:var(--font-display)] text-[15px] md:text-base font-semibold text-brown shrink-0">
                {item.price}
            </span>
        </div>
    );
}

/* ─── Main Menu Component ─── */
export function Menu() {
    const [activeTab, setActiveTab] = useState("bowls");
    const activeCategory = menuData.find((c) => c.id === activeTab)!;

    return (
        <section id="menu" className="section-padding bg-cream">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10 md:mb-14">
                    <span className="text-bronze tracking-[0.25em] uppercase text-xs font-semibold">
                        Our Menu
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-brown mt-3 leading-tight">
                        Organic Taste,{" "}
                        <span className="italic font-normal text-bronze">Daily.</span>
                    </h2>
                    <p className="text-grey mt-4 text-base max-w-md mx-auto leading-relaxed">
                        Handcrafted meals served with the warmth of the woods.
                    </p>
                </div>

                {/* Tab Navigation — horizontal scroll on mobile */}
                <div className="mb-8 relative">
                    <div className="flex overflow-x-auto gap-2 pb-2 hide-scrollbar px-1">
                        {menuData.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveTab(cat.id)}
                                className={`shrink-0 flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 border ${
                                    activeTab === cat.id
                                        ? "bg-brown text-white border-brown shadow-lg"
                                        : "bg-cream border-divider text-brown hover:border-bronze/40"
                                }`}
                            >
                                <span className="text-base">{cat.icon}</span>
                                <span>{cat.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Menu Items */}
                <div className="bg-cream-card border border-divider rounded-2xl p-5 md:p-8 shadow-sm">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-divider">
                        <span className="text-2xl">{activeCategory.icon}</span>
                        <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-brown">
                            {activeCategory.label}
                        </h3>
                        <span className="ml-auto text-grey text-sm font-medium">
                            {activeCategory.items.length} items
                        </span>
                    </div>

                    <div className="divide-y divide-divider">
                        {activeCategory.items.map((item) => (
                            <MenuItemRow key={item.name} item={item} />
                        ))}
                    </div>
                </div>

                {/* Add-on note */}
                <p className="text-center text-grey text-xs mt-8 font-light italic">
                    Served fresh amidst the pines · All prices are inclusive of taxes
                </p>
            </div>
        </section>
    );
}