

# KodNest Premium Build System — Design System Implementation Plan

## Overview
A premium, cohesive design system that establishes the visual foundation, layout structure, and component library for a serious B2C SaaS product. No features — just the system itself.

---

## 1. Design Tokens & Theme Foundation
- Set up the color system: `#F7F6F3` background, `#111111` text, `#8B0000` accent, muted green (success), muted amber (warning) — nothing else
- Define the spacing scale: 8px, 16px, 24px, 40px, 64px as Tailwind utilities
- Import serif font (e.g., Playfair Display or Lora) for headings, clean sans-serif (e.g., Inter) for body
- Configure typography: body at 16–18px, line-height 1.6–1.8, max-width 720px for text blocks
- Set global border-radius, transition timing (150–200ms ease-in-out), and focus states

## 2. Core Component Library
Restyle all shared components to match the design philosophy:
- **Buttons**: Primary (solid deep red), Secondary (outlined), consistent hover states and radius
- **Inputs**: Clean borders, no heavy shadows, clear focus ring using accent color
- **Cards**: Subtle border only, no drop shadows, balanced padding from the spacing scale
- **Badges**: Status badges — "Not Started" / "In Progress" / "Shipped" — calm, understated
- **Checkboxes**: Clean, minimal, used in the proof footer pattern

## 3. Global Layout Shell
Build the persistent page structure that every future page will inherit:
- **Top Bar**: Project name (left), progress indicator "Step X / Y" (center), status badge (right)
- **Context Header**: Large serif headline + single-line subtext area
- **Split Workspace**: 70% primary workspace + 30% secondary panel
- **Proof Footer**: Persistent bottom checklist — UI Built, Logic Working, Test Passed, Deployed — each with proof input

## 4. Secondary Panel Template
- Step explanation text area
- Copyable prompt box with copy button
- Action buttons: Copy, Build in Lovable, It Worked, Error, Add Screenshot
- All styled consistently with the system

## 5. State Patterns
- **Error states**: Explain what went wrong + how to fix, never blame the user
- **Empty states**: Provide a clear next action, never feel dead
- Both patterns built as reusable components

## 6. Design System Showcase Page
A single page that demonstrates every token, component, and layout pattern in one view — serving as a living reference for the system's visual language.

