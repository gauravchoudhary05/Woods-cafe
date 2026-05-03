# Design System: Woods Café Shillong v1

## 1. Visual Theme & Atmosphere
**Organic, Minimalistic, and Calming.** The aesthetic is inspired by the serene pine forests of Shillong. It features deep forest greens, earthy pine browns, and misty grays. The vibe is "raw yet calming," providing a soothing escape from the city. Subtle wood grain textures, soft light leaks (like sun through trees), and minimalistic layouts define the experience.

**Dark mode** (or the primary theme) uses deep forest green (#1B261E) and dark pine (#2D4031) with earthy brown accents (#8C6D4F) for a grounding, natural feel.

## 2. Color Palette & Roles

| Token         | Hex         | Role                                          |
|---------------|-------------|-----------------------------------------------|
| `forest`      | `#1B261E`   | Primary background (Deep Forest)              |
| `pine`        | `#2D4031`   | Secondary background (Pine Green)             |
| `earth`       | `#8C6D4F`   | Primary accent, wood elements (Cedar Brown)   |
| `mist`        | `#F2F2F2`   | Primary text, light surfaces (Off-White)      |
| `moss`        | `#738C61`   | Secondary accent, badges (Leaf Green)         |
| `sand`        | `#E5DED1`   | Borders, muted text (Muted Sand)              |
| `slate`       | `#3E4A42`   | Tertiary background, cards                    |
| `bark`        | `#5D4037`   | Dark accents, dividers                        |

## 3. Typography Rules
- **Display / Headings**: `Cormorant Garamond` — elegant, organic serif that feels classic and grounded.
- **Body / UI**: `Inter` — modern, clean sans-serif for high readability.
- **Overlines**: Inter, weight 600, tracking `0.25em`, uppercase, 12px, earth or moss.
- **Prices**: Cormorant Garamond, semibold, mist color with ₹ prefix.

## 4. Component Stylings
- **Buttons/CTAs**: Rounded-lg (organic feel), earth or moss background, mist text.
- **Cards**: Minimalist borders (`border-sand/20`), deep forest background, subtle shadow.
- **Menu Tabs**: Flat design, horizontal scrollable. Active = earth bg + mist text. Inactive = pine bg + sand text.
- **Menu Item Cards**: Clean layouts with plenty of whitespace, focusing on high-quality ingredients.
- **Micro-interactions**: Very subtle fade-ins and slow transitions to maintain the "calming" atmosphere.

## 5. Layout Principles
- **Expansive whitespace**: sections `py-16 md:py-28 md:px-10`.
- **Max width container**: `max-w-5xl mx-auto px-6`.
- **Content focus**: Asymmetric layouts that feel natural rather than rigid.

## 6. Animations
- **Soft Fade**: Gentle entry for sections.
- **Slow Parallax**: For background pine tree imagery.
- **Minimalist Hover**: Subtle brightness or scale changes.

## 7. Menu Structure (4 Main Categories)
1. **Signature Bowls** — Korean Chicken Ramen Bowl, Spicy Korean Chicken Bowl.
2. **Classic Bites** — Classic Chicken Burger (big fat burger with fries), Crispy Chicken Fries, Loaded Pizzas.
3. **Breakfast & Snacks** — Egg Paratha, Aloo Paratha, Grilled Sandwich, Cheese Herb Sandwich.
4. **Refreshments** — Mint Tea, Choco Mocha, Specialty Coffee.

## 8. Cafe Details
- **Name**: WOODS CAFÉ SHILLONG
- **Rating**: 3.3 (40 Reviews) — Highlighting the "Culinary Craft" and "Hospitality".
- **Price Range**: ₹1–800
- **Location**: Woods Cafe Upper Elysium, Bomfyle Road, opposite UDP Office, Laitumkhrah, Shillong, Meghalaya 793003
- **Hours**: 11:00 AM - 8:30 PM (Closes 8:30 PM)
- **USP**: Soothing vibe with woods view, set amidst tall pine trees, organic/raw/minimalistic setup, friendly hospitality.
- **Services**: Dine-in, Drive-through, Delivery.

## 9. Design System Notes for Stitch Generation
Emphasize the "Woods View" and "Pine Tree" setting. Use a palette of Forest Green (#1B261E), Cedar Brown (#8C6D4F), and Misty White (#F2F2F2). The design should feel breathable, organic, and premium. Use Cormorant Garamond for a sophisticated yet natural look.

