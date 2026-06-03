# BRASA — Style Reference
> Cork coaster in a blackout studio — warm material object floating in engineered darkness, every detail lit from within.

**Theme:** dark

BRASA operates as a dark studio production — near-black canvas (#100904), a single warm cream (#ffedd7) text and border color, and a buried burnt-orange accent (#dc5000) that appears only as a hairline flourish. Typography is handled entirely by Fraunces, a variable optical-size serif with warmth and editorial presence that runs from 10px utility labels up to 51px dramatic headlines. The hero is a photographic product showcase on a warm wood worktop, while subsequent sections strip everything back to pure dark with product imagery floating in void. Components are sparse and architectural: pill-radius and sharp-edge ghost buttons outlined in cream, dashed borders as spatial dividers, and no decorative gradients or drop shadows anywhere. The entire site reads as a single long cinematic scroll — dark, tactile, and theatrically minimal.

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Studio Black | #100904 | --color-studio-black | Page canvas and primary surface. Near-black with a faint warm brown undertone |
| Warm Cream | #ffedd7 | --color-warm-cream | All text, all nav labels, all borders, all button outlines |
| Cork Shadow | #40372e | --color-cork-shadow | Dashed divider borders and secondary structural lines |
| Dark Cork | #382416 | --color-dark-cork | Filled button background |
| Burnt Sienna | #dc5000 | --color-burnt-sienna | Accent for link underlines, icon strokes — hairline signal only, never a fill |
| Grey Brown | #6c5f51 | --color-grey-brown | Mid-tone warm gray for muted text |

## Tokens — Typography

### Fraunces — The only typeface on the site, from 10px labels to 51px headlines. Weight 400 for body, 500 for display headlines. Variable optical-size axis. Line-height 0.90 at 51px. --font-fraunces
- Substitute: Plus Jakarta Sans, Figtree, DM Sans
- Weights: 400, 500
- Sizes: 10, 12, 14, 15, 18, 24, 29, 41, 51px
- Line height: 0.90-1.33
- Letter spacing: Normal throughout

### Arial — System fallback at 8px only, for motion/animation artifacts. --font-arial
- Size: 8px only
- Role: Motion artifact only, not a design choice

### Type Scale

| Role | Size | Line Height | Token |
|------|------|-------------|-------|
| caption | 10px | 1.2 | --text-caption |
| body | 14px | 1.33 | --text-body |
| subheading | 18px | 1.2 | --text-subheading |
| heading-sm | 24px | 1.1 | --text-heading-sm |
| heading | 29px | 1.09 | --text-heading |
| heading-lg | 41px | 1 | --text-heading-lg |
| display | 51px | 0.9 | --text-display |

## Tokens — Spacing & Shapes

Density: comfortable

### Spacing Scale

| Name | Value | Token |
|------|-------|-------|
| 6 | 6px | --spacing-6 |
| 8 | 8px | --spacing-8 |
| 9 | 9px | --spacing-9 |
| 10 | 10px | --spacing-10 |
| 12 | 12px | --spacing-12 |
| 14 | 14px | --spacing-14 |
| 18 | 18px | --spacing-18 |
| 24 | 24px | --spacing-24 |
| 31 | 31px | --spacing-31 |
| 41 | 41px | --spacing-41 |
| 45 | 45px | --spacing-45 |
| 68 | 68px | --spacing-68 |
| 204 | 204px | --spacing-204 |

### Border Radius

| Element | Value |
|---------|-------|
| cards | 12px |
| inputs | 0px |
| buttons-flat | 0px |
| buttons-pill | 36px |
| buttons-rounded | 22.5px |

## Components

### Dark Cork Filled Button
Background #382416, text #ffedd7, border transparent, border-radius 36px. Padding 14.4px top/bottom, 24px left/right. Font: Fraunces 14px weight 400.

### Ghost Pill Button
Background transparent, text #ffedd7, border 1px solid #ffedd7, border-radius 22.5px. Padding 7.5px top/bottom, 16px left/right. Font: Fraunces 12-14px. Hover: border-color transitions to #dc5000 via ease 0.3s.

### Flat Ghost Text Button
Background transparent, text #ffedd7, border-bottom 1px solid #ffedd7, border-radius 0px. No padding. Font: Fraunces 14px.

### Ghost Input Field
Background transparent, text #ffedd7, border-bottom 1px solid #ffedd7, border-radius 0px. Padding 1px top/bottom, 2px left, 36px right. Font: Fraunces 15px. Placeholder at 40% opacity.

### Dashed Divider Rule
1px dashed border in #40372e. Full-width, no padding. Purely spatial.

### Navigation Bar
Transparent over hero photography, #100904 in dark sections. Left: BRASA wordmark Fraunces 15px weight 500, #ffedd7. Right: nav items (MENÚ, PROCESO, NOSOTROS, CONTACTO) in 12px weight 400, #ffedd7, spaced 24px. Bottom border 1px solid #40372e. Letter-by-letter animation on load.

### Scroll Prompt
Text SCROLL TO CONTINUE in Fraunces 10px weight 400, #ffedd7, centered. Downward chevron icon. No background. Opacity transitions on scroll.

## Do's and Don'ts

### Do
- Use #100904 as universal background
- Keep all UI text in #ffedd7
- Apply 36px radius to filled buttons, 22.5px to outlined pills
- Use Fraunces for all type
- Reserve #dc5000 for hairline accents only
- Use dashed #40372e for dividers, solid #ffedd7 for interactive elements

### Don't
- No #ffffff — #ffedd7 is the lightest surface
- No shadows or blur filters
- No more than one typeface
- No #dc5000 as a fill color
- No positive letter-tracking on headlines
- No intermediate gray backgrounds between #100904 and #382416
- No center-aligned body copy

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 1 | Canvas | #100904 | Full-page background |
| 2 | Raised Cork | #382416 | Filled button surface |
| 3 | Cream Edge | #ffedd7 | Borders, inputs, nav lines |

## Imagery

Coffee as the physical object — photographed in warm wood environments, rendered against pure dark backgrounds. Hero: overhead photographs of espresso, pour-over, whole beans on warm wood surfaces. Subsequent sections: coffee floating against #100904 darkness. No lifestyle photography, no people. Icon style: minimal line, #ffedd7, ~1px stroke. Full-bleed images, 60-80% section height, no card frames.

## Layout

Full-bleed, edge to edge. Hero: full-viewport photo with headline bottom-left (51px Fraunces) and body copy center-right. Nav: minimal top bar with BRASA wordmark left, four items right (MENÚ, PROCESO, NOSOTROS, CONTACTO). After hero: full-viewport-height dark panels with product imagery center and headlines bottom-left / body center-right. No card grids, no pricing tables — cinematic single-object sections stacked vertically. Scroll prompt anchors bottom center.

## Agent Prompt Guide

Quick Color Reference
- text: #ffedd7
- background: #100904
- border: #ffedd7 (interactive); #40372e (dividers, dashed)
- accent: #dc5000 (hairline only)
- primary action: #dc5000 (outlined border)

Example Components

1. Dark Hero Panel: Full-viewport #100904. Display headline bottom-left: Fraunces 51px weight 500, #ffedd7, line-height 0.90. Body copy center-right: 18px weight 400, #ffedd7, line-height 1.20.

2. Ghost Outlined Pill Button: transparent bg, #ffedd7 border 1px solid, radius 22.5px, padding 7.5px 16px, Fraunces 12px. Hover: border-color → #dc5000, ease 0.3s.

3. Navigation Bar: transparent bg. Left: BRASA Fraunces 15px weight 500, #ffedd7. Right: MENÚ, PROCESO, NOSOTROS, CONTACTO in 12px 400, #ffedd7, spaced 24px. Bottom border 1px solid #40372e. Letter animation on load.

4. Ghost Input: transparent bg, bottom border 1px solid #ffedd7, radius 0, padding 1px top/bottom 2px left 36px right. Fraunces 15px, #ffedd7. Placeholder at 40% opacity.

## Motion Philosophy

All transitions use ease timing. Key patterns: (1) Character-by-character text reveal with stagger in nav labels. (2) Opacity transitions at 0.3s ease for section entrances and scroll prompt. (3) Transform animations at 0.2-0.25s ease. Transitions: 0.18s (micro) to 0.3s (section). Never spring or bounce — ease only.

## Similar Brands

- ORYZO AI — same full-bleed product on near-black, sparse cream typography
- Lusion.co — full-bleed WebGL product showcase on near-black canvas
- Teenage Engineering — single physical product hero, warm dark backgrounds
- Nothing (nothing.tech) — cream typeface on dark canvas, object photography dominant
- Makr.io — warm dark palette, extreme display typography, mater
