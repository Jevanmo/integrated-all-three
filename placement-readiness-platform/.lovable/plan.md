

# KodNest Premium Build System — Design System Foundation

## Overview
A premium, calm, and intentional design system that serves as the visual and structural foundation for the KodNest product. Every element will feel like it was designed by one mind — no visual drift, no noise.

---

## Phase 1: Design Tokens & Typography

- **Color system**: Off-white background (#F7F6F3), primary text (#111111), deep red accent (#8B0000), muted green (success), muted amber (warning) — strictly 4 colors max
- **Spacing scale**: 8px, 16px, 24px, 40px, 64px — enforced via Tailwind config, no arbitrary values
- **Typography**: Serif font for headings (e.g., Playfair Display or Lora), clean sans-serif for body (e.g., Inter), 16–18px base, line-height 1.6–1.8, max-width 720px on text blocks
- **Border radius & transitions**: Consistent radius across all components, 150–200ms ease-in-out globally

## Phase 2: Core Component Restyling

- **Buttons**: Primary = solid deep red with white text, Secondary = outlined with deep red border. Uniform hover states and radius
- **Inputs**: Clean 1px borders, no shadows, clear focus ring using accent color
- **Cards**: Subtle border only, no drop shadows, balanced padding using the spacing scale
- **Badges**: Status badges (Not Started / In Progress / Shipped) with muted, restrained styling

## Phase 3: Global Layout Structure

A reusable page layout shell that every page will follow:

1. **Top Bar** — Project name (left), progress indicator "Step X / Y" (center), status badge (right)
2. **Context Header** — Large serif headline, single-line subtext, clear and calm
3. **Primary Workspace (70%) + Secondary Panel (30%)** — Side-by-side responsive layout
4. **Proof Footer** — Persistent bottom checklist: □ UI Built □ Logic Working □ Test Passed □ Deployed

## Phase 4: Secondary Panel Components

- Step explanation block (short paragraph)
- Copyable prompt box with copy button
- Action buttons: Copy, Build in Lovable, It Worked, Error, Add Screenshot — all following the button system
- Calm, consistent styling throughout

## Phase 5: States & Feedback

- **Error states**: Explain what went wrong + how to fix, never blame the user, use muted red styling
- **Empty states**: Always provide a clear next action, never feel dead or broken
- **Toast notifications**: Minimal, consistent with the color system

## Phase 6: Demo Page

- A single index page demonstrating the full layout structure with all components in place
- Shows the Top Bar, Context Header, Primary Workspace with sample cards, Secondary Panel with prompt box and buttons, and the Proof Footer checklist
- No product logic — purely the design system rendered as a living reference

