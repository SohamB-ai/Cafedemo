---
name: Artisanal Brew & Hearth
colors:
  surface: '#fcf9f4'
  surface-dim: '#dcdad5'
  surface-bright: '#fcf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ee'
  surface-container: '#f0ede9'
  surface-container-high: '#ebe8e3'
  surface-container-highest: '#e5e2dd'
  on-surface: '#1c1c19'
  on-surface-variant: '#51443f'
  inverse-surface: '#31302d'
  inverse-on-surface: '#f3f0eb'
  outline: '#84746e'
  outline-variant: '#d6c2bc'
  surface-tint: '#815341'
  primary: '#371608'
  on-primary: '#ffffff'
  primary-container: '#512b1b'
  on-primary-container: '#c8917b'
  inverse-primary: '#f5b9a2'
  secondary: '#705a45'
  on-secondary: '#ffffff'
  secondary-container: '#fcddc1'
  on-secondary-container: '#77604a'
  tertiary: '#3c1400'
  on-tertiary: '#ffffff'
  tertiary-container: '#5e2300'
  on-tertiary-container: '#f37d3e'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbce'
  primary-fixed-dim: '#f5b9a2'
  on-primary-fixed: '#321205'
  on-primary-fixed-variant: '#663c2b'
  secondary-fixed: '#fcddc1'
  secondary-fixed-dim: '#dec1a7'
  on-secondary-fixed: '#281807'
  on-secondary-fixed-variant: '#57432f'
  tertiary-fixed: '#ffdbcc'
  tertiary-fixed-dim: '#ffb693'
  on-tertiary-fixed: '#351000'
  on-tertiary-fixed-variant: '#7a3000'
  background: '#fcf9f4'
  on-background: '#1c1c19'
  surface-variant: '#e5e2dd'
  espresso-deep: '#11100F'
  cream-latte: '#E8D8B6'
  toasted-tan: '#C8BA9F'
  paper-white: '#FFFFFF'
typography:
  display-lg:
    fontFamily: EB Garamond
    fontSize: 64px
    fontWeight: '500'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: EB Garamond
    fontSize: 48px
    fontWeight: '500'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: EB Garamond
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  headline-md:
    fontFamily: EB Garamond
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  section-gap: 120px
---

## Brand & Style

This design system is built to evoke the sensory experience of a premium, independent cafe: the warmth of a fresh roast, the tactile quality of ceramic mugs, and the comfort of a quiet morning. The brand personality is **artisanal, welcoming, and refined**, moving away from cold corporate structures toward a more "lived-in" sophisticated warmth.

The visual style is a blend of **Minimalism** and **Tactile Modernism**. It prioritizes generous whitespace to create a sense of calm, while using a palette of organic tones to ground the experience. The interface relies on subtle depth, high-quality photography, and elegant typography to signal craft and attention to detail.

## Colors

The color strategy is deeply rooted in the "coffee lifecycle"—from the pale cream of frothed milk to the deep, nearly black espresso roast.

- **Primary (Deep Espresso):** Used for primary text, navigation, and core branding elements to provide a sturdy, grounded feel.
- **Secondary (Oat):** A muted, toasted tan used for secondary surfaces, soft dividers, and background blocks.
- **Tertiary (Roasted Amber):** A vibrant, warm accent used sparingly for calls to action, highlights, and promotional tags.
- **Neutral (Warm Parchment):** The primary background color, chosen to be softer on the eyes than pure white, enhancing the "cozy" narrative.

## Typography

The typography pairings contrast the old-world charm of literature with the clarity of modern hospitality.

- **Headlines:** We use **EB Garamond**, an elegant serif that brings an editorial, artisanal quality to the interface. It should be set with slightly tighter letter-spacing for large display titles to maintain a premium feel.
- **Body & Interface:** **Plus Jakarta Sans** provides a friendly, highly readable counterpart. Its soft curves mirror the inviting nature of the brand while ensuring functional clarity for menus and forms.
- **Hierarchy:** Maintain high contrast between serif headers and sans-serif subheaders. Large display text should often be centered for a "menu-style" boutique aesthetic.

## Layout & Spacing

This design system utilizes a **fixed-center grid** for desktop to maintain an intimate, curated feel, preventing content from feeling overly "stretched" on wide monitors.

- **Grid Model:** 12-column grid with a 1280px max-width. For mobile, transition to a single-column layout with 16px side margins.
- **Rhythm:** Use an 8px base unit. Sections should be separated by generous "breathing room" (120px+) to evoke a slow, intentional browsing experience.
- **Asymmetry:** Occasionally break the grid with overlapping images or offset text blocks to mimic the organic feel of a physical cafe space.

## Elevation & Depth

To maintain a "modern but cozy" feel, depth is achieved through **tonal layering** and **soft ambient shadows** rather than harsh outlines.

- **Surface Tiers:** Use the `cream-latte` or `toasted-tan` colors as secondary layers on top of the `warm-parchment` background to define content zones.
- **Shadows:** Shadows should be extremely soft and "long," using a hint of the primary espresso color in the shadow tint rather than pure grey. This creates a warm, naturalistic lift that mimics soft indoor lighting.
- **Glassmorphism:** Use subtle background blurs on navigation bars (frosted glass effect) when scrolling over imagery to maintain legibility without losing the warmth of the photos.

## Shapes

The shape language is defined by **soft, organic geometry**. Sharp corners are avoided to keep the interface feeling approachable and "hand-finished."

- **Rounded Corners:** A base radius of 8px (Rounded) is applied to all standard components like input fields and buttons.
- **Card Elements:** Large containers and cards should use `rounded-xl` (24px) to create a gentle, pillowed appearance.
- **Image Treatment:** Photography should either be fully rounded on one corner or use the `rounded-xl` standard to maintain consistency with the UI containers.

## Components

### Buttons
- **Primary:** Solid `primary-color` (Espresso) with `paper-white` text. High-padding, `rounded-lg`.
- **Secondary:** Outlined with 1.5px `primary-color` or solid `secondary-color` with `primary-color` text for a softer look.
- **CTA:** Use `tertiary-color` (Roasted Amber) for critical actions like "Order Online" to draw the eye.

### Input Fields
Soft parchment backgrounds with a 1px `toasted-tan` border. On focus, the border transitions to `primary-color`. Labels should always be `label-sm` (sans-serif, uppercase).

### Cards
Cards use a subtle 1px border of `cream-latte` or a soft ambient shadow. Backgrounds are usually `paper-white` or the lightest neutral tint to stand out against the page background.

### Chips & Tags
Small, pill-shaped tags used for menu categories (e.g., "Vegan," "Seasonal"). Use `secondary-color` backgrounds with a low opacity to keep them subordinate to the main content.

### Specialty Components
- **Menu Lists:** Elegant serif item names on the left, price on the right, connected by a subtle dotted leader line to evoke traditional printed cafe menus.
- **Announcement Bar:** A top-level bar in `tertiary-color` for seasonal specials or holiday hours.