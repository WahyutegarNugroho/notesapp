# ElevenLabs Design System

> A voice-AI brand whose marketing surfaces read like a quietly editorial print magazine.

## Colors

### Brand & Accent
| Token | Value | Usage |
|---|---|---|
| `primary` | `#292524` | Primary action — warm near-black pill |
| `primary-active` | `#0c0a09` | Press state |
| `ink` | `#0c0a09` | Display, primary text |

### Surface
| Token | Value | Usage |
|---|---|---|
| `canvas` | `#f5f5f5` | Page floor |
| `canvas-soft` | `#fafafa` | Subtle alternating bands |
| `canvas-deep` | `#0c0a09` | Dark-mode hero |
| `surface-card` | `#ffffff` | Pure white cards |
| `surface-strong` | `#f0efed` | Badges, voice-icon plates |
| `surface-dark` | `#0c0a09` | Dark hero/CTA band |
| `surface-dark-elevated` | `#1c1917` | Cards on dark canvas |

### Hairlines
| Token | Value | Usage |
|---|---|---|
| `hairline` | `#e7e5e4` | Default 1px divider |
| `hairline-soft` | `#f0efed` | Lighter divider |
| `hairline-strong` | `#d6d3d1` | Stronger panel outline |

### Text
| Token | Value | Usage |
|---|---|---|
| `body` | `#4e4e4e` | Default running text |
| `body-strong` | `#292524` | Emphasis |
| `muted` | `#777169` | Sub-titles |
| `muted-soft` | `#a8a29e` | Disabled text |
| `on-primary` | `#ffffff` | White text on ink pill |
| `on-dark` | `#ffffff` | White text on dark hero |
| `on-dark-soft` | `#a8a29e` | Muted on dark |

### Atmospheric Gradient Stops (signature)
| Token | Value | Hue |
|---|---|---|
| `gradient-mint` | `#a7e5d3` | Mint green |
| `gradient-peach` | `#f4c5a8` | Peach |
| `gradient-lavender` | `#c8b8e0` | Lavender |
| `gradient-sky` | `#a8c8e8` | Sky-blue |
| `gradient-rose` | `#e8b8c4` | Rose |

> Appear ONLY as soft radial-gradient atmospheric orbs. Never as button fills or text colors.

### Semantic
| Token | Value |
|---|---|
| `semantic-success` | `#16a34a` |
| `semantic-error` | `#dc2626` |

---

## Typography

| Token | Size | Weight | Line Height | Letter Spacing | Font Family | Use |
|---|---|---|---|---|---|---|
| `display-mega` | 64px | 300 | 1.05 | -1.92px | Waldenburg, 'Times New Roman', serif | Homepage hero h1 |
| `display-xl` | 48px | 300 | 1.08 | -0.96px | Waldenburg, serif | Subsidiary heroes |
| `display-lg` | 36px | 300 | 1.17 | -0.36px | Waldenburg, serif | Section heads |
| `display-md` | 32px | 300 | 1.13 | -0.32px | Waldenburg, serif | Sub-section heads |
| `display-sm` | 24px | 300 | 1.2 | 0 | Waldenburg, serif | Card group titles |
| `title-md` | 20px | 500 | 1.35 | 0 | Inter, sans-serif | Component titles |
| `title-sm` | 18px | 500 | 1.44 | 0.18px | Inter, sans-serif | List labels |
| `body-md` | 16px | 400 | 1.5 | 0.16px | Inter, sans-serif | Default body |
| `body-strong` | 16px | 500 | 1.5 | 0.16px | Inter, sans-serif | Emphasized body |
| `body-sm` | 15px | 400 | 1.47 | 0.15px | Inter, sans-serif | Footer body |
| `caption` | 14px | 400 | 1.5 | 0 | Inter, sans-serif | Photo captions |
| `caption-uppercase` | 12px | 600 | 1.4 | 0.96px | Inter, sans-serif | Section labels, badges |
| `button` | 15px | 500 | 1.0 | 0 | Inter, sans-serif | CTA pill |
| `nav-link` | 15px | 500 | 1.4 | 0 | Inter, sans-serif | Top-nav menu |

### Principles
- Display weight **stays at 300** (Waldenburg Light — editorial signature)
- Body Inter at +0.15–0.18px tracking (editorial feel)
- Negative letter-spacing on display (-0.32px to -1.92px)
- Never bold display copy

### Font Substitutes
- Waldenburg → EB Garamond (300) or GT Sectra
- Inter → direct (no substitute needed)

---

## Spacing

| Token | Value |
|---|---|
| `xxs` | 4px |
| `xs` | 8px |
| `sm` | 12px |
| `base` | 16px |
| `md` | 20px |
| `lg` | 24px |
| `xl` | 32px |
| `xxl` | 48px |
| `section` | 96px |

---

## Rounded Corners

| Token | Value | Use |
|---|---|---|
| `none` | 0px | Reserved |
| `xs` | 4px | Inline tags |
| `sm` | 6px | Compact rows |
| `md` | 8px | Form inputs |
| `lg` | 12px | Compact cards |
| `xl` | 16px | Feature cards, pricing tiers |
| `xxl` | 24px | Gradient orb cards |
| `pill` | 9999px | All CTAs, badges |
| `full` | 9999px | Voice icon circles, avatars |

---

## Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat (canvas) | `canvas` | Body bands, footer |
| Card | `surface-card` | Content cards |
| Hairline border | 1px `hairline` | Card outlines |
| Soft drop | `0 4px 16px rgba(0,0,0,0.04)` | Hovered cards |
| Gradient orb | Radial gradient of `gradient-*` | Atmospheric depth |

---

## Components

### Top Navigation
`top-nav` — Bg `canvas`, text `ink`, height 64px. Wordmark left, menu center, Sign In + "Try free" right.

### Buttons
| Component | Bg | Text | Border | Shape |
|---|---|---|---|---|
| `button-primary` | `primary` | `on-primary` | — | pill |
| `button-primary-active` | `primary-active` | `on-primary` | — | pill |
| `button-outline` | transparent | `ink` | 1px `hairline-strong` | pill |
| `button-tertiary-text` | transparent | `ink` | — | inline |

### Cards
| Component | Bg | Rounded | Padding |
|---|---|---|---|
| `gradient-orb-card` | `canvas-soft` | `xxl` (24px) | 32px |
| `feature-card` | `surface-card` | `xl` (16px) | 24px |
| `product-card-stack` | `surface-card` | `xl` (16px) | 0 |
| `testimonial-card` | `surface-card` | `xl` (16px) | 32px |
| `audio-waveform-card` | `surface-card` | `xl` (16px) | 24px |
| `pricing-tier-card` | `surface-card` | `xl` (16px) | 32px |
| `pricing-tier-featured` | `surface-dark` | `xl` (16px) | 32px |

### Voice Library
- `voice-row` — Transparent bg, 1px hairline divider. Icon + name + preview
- `voice-icon-circular` — Bg `surface-strong`, rounded `full`, 32px

### Forms & Tags
- `text-input` — Bg `surface-card`, text `ink`, rounded `md` (8px), pad 12×16px, height 44px, 1px `hairline-strong` border
- `badge-pill` — Bg `surface-strong`, text `ink`, type `caption-uppercase`, rounded `pill`, pad 4×10px

### Bands
- `hero-band` — Bg `canvas`, display-mega headline, two CTAs, atmospheric gradient orb
- `cta-band` — Bg `canvas`, display-lg headline, single ink pill CTA, 96px padding
- `footer` — Bg `canvas`, text `body`, 5-column, pad 64×48px

---

## Layout

- Max content width: ~1200px
- Editorial body: 12-column grid
- Feature cards: 2-up (desktop hero), 3-up (benefits)
- Footer: 5-column
- Section rhythm: 96px between bands
- Card gaps: 16–24px

---

## Responsive

| Breakpoint | Width | Key Changes |
|---|---|---|
| Mobile | < 640px | h1 64→32px; 1-up cards; hamburger nav; orbs shrink |
| Tablet | 640–1024px | h1 48px; 2-up cards |
| Desktop | 1024–1280px | Full h1 64px; 3-up cards |
| Wide | > 1280px | Content caps at 1200px |

### Collapsing
- Top nav → hamburger below 768px
- Feature grid: 3-up → 2-up → 1-up
- Gradient orbs reduce diameter but never disappear

---

## Do's and Don'ts

### Do
- Reserve `primary` for primary CTAs
- Use Waldenburg Light weight 300 for every display headline
- Use Inter at +0.15–0.18px tracking for body
- Use gradient orbs (mint/peach/lavender/sky/rose) as decoration only
- Use pill shape for every CTA and badge

### Don't
- Don't introduce saturated brand action color — ink pill is the only CTA color
- Don't bold display copy — 300 is the editorial voice
- Don't use gradient orbs as button fills, text colors, or component backgrounds
- Don't use `rounded.none` on CTAs
- Don't drop body Inter to weight 300
- Don't extract CTA color from third-party widgets

---

## Known Gaps

- Waldenburg is licensed → EB Garamond (300) / GT Sectra as substitutes
- Animation timings (orb drift, waveform pulse, hero entrance) out of scope
- In-product surfaces (voice library editor, agent playground) partially captured
- Form validation states beyond focus not visible on captured surfaces
