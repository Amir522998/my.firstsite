---
name: نام برند
colors:
  surface: '#faf9fd'
  surface-dim: '#dbd9dd'
  surface-bright: '#faf9fd'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f7'
  surface-container: '#efedf1'
  surface-container-high: '#e9e7ec'
  surface-container-highest: '#e3e2e6'
  on-surface: '#1b1b1f'
  on-surface-variant: '#5b4039'
  inverse-surface: '#2f3034'
  inverse-on-surface: '#f2f0f4'
  outline: '#8f7067'
  outline-variant: '#e4beb4'
  surface-tint: '#b02e00'
  primary: '#ac2d00'
  on-primary: '#ffffff'
  primary-container: '#d63c05'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb5a0'
  secondary: '#5d5e65'
  on-secondary: '#ffffff'
  secondary-container: '#dfdfe7'
  on-secondary-container: '#616269'
  tertiary: '#595c65'
  on-tertiary: '#ffffff'
  tertiary-container: '#72747e'
  on-tertiary-container: '#fefcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd1'
  primary-fixed-dim: '#ffb5a0'
  on-primary-fixed: '#3b0900'
  on-primary-fixed-variant: '#872100'
  secondary-fixed: '#e2e2ea'
  secondary-fixed-dim: '#c5c6ce'
  on-secondary-fixed: '#191b21'
  on-secondary-fixed-variant: '#45464d'
  tertiary-fixed: '#e0e2ed'
  tertiary-fixed-dim: '#c4c6d0'
  on-tertiary-fixed: '#181b23'
  on-tertiary-fixed-variant: '#44474f'
  background: '#faf9fd'
  on-background: '#1b1b1f'
  surface-variant: '#e3e2e6'
typography:
  display-lg:
    fontFamily: Vazirmatn
    fontSize: 52px
    fontWeight: '900'
    lineHeight: '1.4'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Vazirmatn
    fontSize: 34px
    fontWeight: '900'
    lineHeight: '1.5'
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Vazirmatn
    fontSize: 38px
    fontWeight: '800'
    lineHeight: '1.5'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Vazirmatn
    fontSize: 26px
    fontWeight: '800'
    lineHeight: '1.6'
    letterSpacing: 0em
  headline-md:
    fontFamily: Vazirmatn
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.6'
  headline-sm:
    fontFamily: Vazirmatn
    fontSize: 22px
    fontWeight: '700'
    lineHeight: '1.7'
  title-lg:
    fontFamily: Vazirmatn
    fontSize: 19px
    fontWeight: '700'
    lineHeight: '1.75'
  title-md:
    fontFamily: Vazirmatn
    fontSize: 16px
    fontWeight: '600'
    lineHeight: '1.8'
  body-lg:
    fontFamily: Vazirmatn
    fontSize: 17px
    fontWeight: '400'
    lineHeight: '1.8'
  body-md:
    fontFamily: Vazirmatn
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.85'
  body-sm:
    fontFamily: Vazirmatn
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.8'
  label-lg:
    fontFamily: Vazirmatn
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.5'
  label-md:
    fontFamily: Vazirmatn
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Vazirmatn
    fontSize: 11px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 1.5rem
  gutter-desktop: 2rem
  margin-desktop: 3.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The brand identity represents an elite, precision-engineered Iranian bodyweight fitness equipment brand dedicated to calisthenics athletes, dedicated home gymnasts, and premium strength training facilities. The personality is unyielding, focused, architectural, and deeply athletic—balancing heavyweight steel durability with contemporary industrial refinement.

The interface evokes empowerment, tactile precision, and professional trust. Rather than typical consumer e-commerce flashiness, it feels like an architectural catalog for performance equipment. The design movement marries **Athletic Minimalism** with **Industrial Precision**: deep graphite and charcoal elements create grounded structural weight, clean crisp neutral surfaces provide clarity, and fiery Persian orange sparks kinetic energy and action. 

All interfaces enforce full native Right-to-Left (`dir="rtl"`) flow with Persian numerals (`۰۱۲۳۴۵۶۷۸۹`), balanced phrasing, and localized typographic conventions tailored to the domestic market.

## Colors

The color palette captures the raw tension of powder-coated cold steel against intense physical output. 

- **Primary Accent (`#F4511E`)**: A vivid, molten athletic orange that signals kinetic power, primary interactions, conversion funnels, and status highlights. For hover and active states, shift toward an intensified `#E64A19`.
- **Secondary Charcoal (`#1C1E24`)**: Deep industrial matte black-gray used for dominant architectural headers, structural cards, contrast panels, and authoritative framing.
- **Tertiary Steel (`#2A2D35`)**: Mid-tier charcoal employed for borders, chip backgrounds, disabled surfaces, and segmented controls.
- **Base Canvas & Off-White (`#F8F9FA` & `#FFFFFF`)**: Fresh, spacious backdrop surfaces providing room for high-definition equipment photography, material finish zooms, and technical specification tables.
- **Muted Slate (`#6B7280`)**: Secondary typographic hierarchy, meta information, dimensions, and structural guidelines.

Use high tonal contrast for direct inquiry CTAs (`استعلام قیمت`) and high-impact hardware showcases.

## Typography

The typography is built entirely on **Vazirmatn**, tailored for Persian legibility, vertical metric balance, and crisp rendering on high-density screens. Persian body text requires comfortable vertical breathing space; therefore, the system standardizes an expansive `1.8` line-height on all extended reading and specification passages.

Headlines leverage heavy weights (`700`, `800`, `900`) to project muscular confidence, solid stability, and the raw industrial presence of heavy-gauge steel. Technical specs, load limits (e.g., `تحمل وزن تا ۳۵۰ کیلوگرم`), tube wall thicknesses, and dimensions strictly adopt localized Persian digits via font-feature settings (`ss01` or standard localized glyph sets) to maintain cultural immersion and aesthetic consistency.

## Layout & Spacing

The layout is built around a structured 12-column responsive fluid grid designed to display large-format equipment blueprints, load diagrams, and gallery views.

- **Mobile (< 768px)**: 4 columns, `margin: 1.5rem`, `gutter: 1rem`. Product cards and consultation forms reflow into single-column vertical stacks.
- **Tablet (768px - 1024px)**: 8 columns, `margin: 2rem`, `gutter: 1.5rem`. Technical breakdown specs sit in two-column comparative layouts.
- **Desktop (> 1024px)**: 12 columns with a max content envelope of `1280px`, `margin: 3.5rem`, and `gutter: 2rem`. Product viewports integrate side-by-side sticky inquiry forms alongside high-resolution interactive detail captures.

Spacing tokens follow a strict 4px/8px modular base. Elements maintain deliberate air, rejecting cluttered discount-store aesthetics in favor of boutique athletic prestige.

## Elevation & Depth

Visual hierarchy uses architectural layered surfaces, crisp low-opacity outlines, and ambient dark-tinted diffused shadows:

- **Level 0 (Flat / Canvas)**: Pure background (`#F8F9FA` or `#FFFFFF`).
- **Level 1 (Card & Module)**: `#FFFFFF` surface bounded by a subtle `1px solid rgba(18, 19, 22, 0.08)` border, paired with an ambient shadow: `0px 4px 20px -4px rgba(28, 30, 36, 0.06)`.
- **Level 2 (Active Equipment Card / Hover / Dropdown)**: Elevated `0px 12px 32px -6px rgba(28, 30, 36, 0.12)` with a reinforced border highlight `rgba(244, 81, 30, 0.25)`.
- **Level 3 (Modal / Consultation Drawer)**: `0px 24px 48px -12px rgba(18, 19, 22, 0.22)`, bounded by a dark charcoal header accent.

Dark-mode panels (e.g., technical data sheets, athlete spotlight sections) invert these rules, using `#1C1E24` surfaces elevated with ambient interior highlights `inset 0px 1px 0px rgba(255, 255, 255, 0.08)`.

## Shapes

The design system adopts a balanced **Rounded (`roundedness: 2`)** profile. Standard cards, consultation boxes, and technical tables employ `16px` (`1rem`) border radii, evoking the smooth, bent-tubing geometry of calisthenics rigs and dip stations. 

Smaller functional elements (buttons, inputs, status badges) adhere to smooth `8px` (`0.5rem`) contours, preserving an ergonomic, grip-friendly feel while maintaining strict structural stability.

## Components

### Buttons & Inquiries (CTA)
- **Primary Inquiry CTA (`استعلام قیمت` / `درخواست سفارش`)**: Filled energetic orange (`#F4511E`) with high-contrast white text, `font-weight: 700`, `14px` vertical padding, `28px` horizontal padding, and a smooth `8px` corner radius. Interactive state switches to `#E64A19` accompanied by subtle scale compression (`transform: scale(0.98)`).
- **Secondary Ghost Action (`مشاوره تخصصی` / `مشخصات فنی`)**: Transparent background with a `2px solid #1C1E24` border, `#1C1E24` typography, transitioning on hover to solid charcoal `#1C1E24` with off-white text.

### Cards & Equipment Displays
- **Product Display Cards**: Fixed `16px` border-radius with crisp white backgrounds, encased in `1px solid rgba(18, 19, 22, 0.08)`. Featuring padded top galleries for laser-cut equipment photography, a bottom metadata zone displaying dynamic tags (e.g., `جنس فولاد: ST37`, `قطر لوله: ۴۸ میلی‌متر`), and full-width direct action buttons.

### Inquiry & Consultation Forms
- Rather than an e-commerce shopping cart, product pages feature customized consultation modules:
  - **Inputs**: Light gray field backgrounds (`#F8F9FA`), `1px solid rgba(18, 19, 22, 0.15)`, focused ring in `#F4511E` with `0 0 0 3px rgba(244, 81, 30, 0.15)`. Text sits in Persian alignment (`dir="rtl"`) with labels positioned top-right.
  - **Selectors / Customization Chits**: Chips for dimensions (e.g., `ارتفاع سازه`, `طول بارفیکس`) and grip finishes (e.g., `رنگ کوره پودری مات`, `آج‌دار ضدلغزش`). Selected state triggers active `#1C1E24` fill with white text.

### Technical Badges & Chips
- Rounded `6px` status markers with small padding (`4px 10px`), showcasing engineering guarantees (`گارانتی تعویض ۲ ساله`, `تحمل وزن سنگین`). Charcoal variants feature subtle orange indicators.