# The Dog Formula

DNA-based personalized dog food website built with Next.js (App Router) and Tailwind CSS.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with Navbar + Footer
│   ├── page.tsx         # Home page (all sections)
│   ├── globals.css      # Tailwind + custom utilities
│   ├── about/page.tsx   # About page
│   ├── pricing/page.tsx # (removed - pricing is on home)
│   └── contact/page.tsx # Contact page
└── components/
    ├── Navbar.tsx       # Sticky nav with logo, smooth scroll
    ├── Footer.tsx       # Full footer with links
    ├── Hero.tsx         # Hero section with CTA
    ├── Problem.tsx      # Problem/solution comparison
    ├── HowItWorks.tsx   # 4-step process
    ├── Science.tsx      # 6 genetic marker cards
    ├── Comparison.tsx   # Competitor comparison table
    ├── Testimonials.tsx # Customer testimonials
    ├── Pricing.tsx      # DNA kit + subscription pricing
    ├── FAQ.tsx          # Accordion FAQ by category
    └── FinalCTA.tsx     # Final CTA with email capture
public/
├── logo.svg             # Full logo (text + dachshund)
├── dachshund.svg        # Dachshund silhouette only
└── favicon.svg          # Favicon (dachshund on mint)
```

## Brand Colors

| Color | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| Mint | `#7FFFD4` | `mint` | Primary accent, CTAs, highlights |
| Charcoal | `#3D3D3D` | `charcoal` | Primary text, headings, logo |
| Deep Teal | `#0D9488` | `teal` | Secondary accent, hover states |
| Cream | `#FAF8F5` | `cream` | Page backgrounds |
| Coral | `#E07A5F` | `coral` | Warnings, risk indicators |

## Typography

- **Font**: DM Sans (loaded via next/font/google)
- **Headings**: Bold (700), tracking-tight
- **Body**: Regular (400), leading-relaxed
- **Size scale**: text-sm → text-lg for body, text-3xl → text-6xl for headings

## Design Rules

### Buttons
```jsx
// Primary - mint background
<button className="btn-primary">Get Started</button>

// Secondary - charcoal outline
<button className="btn-secondary">Learn More</button>
```

### Spacing
- Container: `container-width` (max-w-7xl mx-auto)
- Section padding: `section-padding` (px-5 md:px-8 lg:px-12)
- Vertical rhythm: `py-20 md:py-28` for sections

### Cards
- Background: white
- Border: `border border-charcoal-100`
- Rounded: `rounded-2xl`
- Shadow: `shadow-sm` (hover: `shadow-md`)

### Interactive Elements
- Always include `transition-colors` or `transition-all`
- Hover states should be subtle but noticeable
- Focus states: `focus:ring-2 focus:ring-mint`

## Code Rules

- Use App Router conventions (page.tsx, layout.tsx)
- Mark components with `"use client"` only when using hooks/interactivity
- Keep components focused - one section per file
- Use Tailwind utility classes, minimize custom CSS
- Responsive: mobile-first, breakpoints at `md:` (768px) and `lg:` (1024px)
- Semantic HTML with proper heading hierarchy
- Accessible: labels, aria attributes, keyboard navigation

## Tone of Voice

- Confident, not arrogant
- Scientific, not jargony
- Warm, not cutesy (no "fur babies")
- Direct, not salesy

## Placeholder Items

Search for `[PLACEHOLDER]` to find items that need real data:
- Customer photos in testimonials
- Dog lifestyle image in hero
- Social media URLs in footer
- Contact email
- Company location

## Image Recommendations

For placeholder images, use Unsplash:
- Hero: "happy dog home lifestyle"
- Testimonials: "dog portrait [breed]"

## Commands

```bash
npm install    # Install dependencies
npm run dev    # Start development server (localhost:3000)
npm run build  # Build for production
npm run lint   # Run ESLint
```

## Deployment

Ready for Vercel/Netlify:
1. Connect repository
2. Build command: `npm run build`
3. Output directory: `.next`
4. Environment variables: none required

## Updating Content

### Change pricing
Edit `src/components/Pricing.tsx` - prices are hardcoded in the component.

### Add/edit FAQ questions
Edit `src/components/FAQ.tsx` - questions are organized by category in the `faqCategories` array.

### Update testimonials
Edit `src/components/Testimonials.tsx` - modify the `testimonials` array.

### Change genetic markers
Edit `src/components/Science.tsx` - modify the `markers` array.
