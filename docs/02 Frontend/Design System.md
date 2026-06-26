# 🎨 Design System

## Overview

PageVibe's design system defines the visual language used across the app. Built on Tailwind CSS and shadcn/ui.

---

## Colors

### Brand Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--primary` | `#7C3AED` | Primary actions, buttons, links |
| `--primary-hover` | `#6D28D9` | Hover states |
| `--secondary` | `#F59E0B` | Accents, badges, highlights |
| `--background` | `#0F0F14` | Page background (dark mode) |
| `--surface` | `#1A1A24` | Card backgrounds |
| `--surface-hover` | `#24243A` | Card hover states |
| `--text-primary` | `#F4F4F5` | Primary text |
| `--text-secondary` | `#A1A1AA` | Secondary text |
| `--border` | `#27272A` | Borders and dividers |
| `--success` | `#10B981` | Success states |
| `--error` | `#EF4444` | Error states |
| `--warning` | `#F59E0B` | Warning states |

### Vibe Colors

Mood-specific colors for vibe tags and profiles:

| Mood | Color | Usage |
|------|-------|-------|
| Dark | `#1E1B4B` | Dark academia, gothic |
| Cozy | `#FDF4E3` | Comfort reads, slice-of-life |
| Epic | `#7C2D12` | Fantasy, adventure |
| Romantic | `#BE185D` | Romance, love stories |
| Thrilling | `#DC2626` | Thriller, horror |
| Ethereal | `#C4B5FD` | Magical realism, surreal |

---

## Typography

| Level | Font | Size | Weight |
|-------|------|------|--------|
| H1 | Inter | 3rem / 48px | 800 |
| H2 | Inter | 2rem / 32px | 700 |
| H3 | Inter | 1.5rem / 24px | 600 |
| Body | Inter | 1rem / 16px | 400 |
| Small | Inter | 0.875rem / 14px | 400 |
| Caption | Inter | 0.75rem / 12px | 400 |
| Code | JetBrains Mono | 0.875rem / 14px | 400 |

---

## Spacing Scale

Based on 4px grid: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 6px | Buttons, inputs |
| `--radius-md` | 8px | Cards |
| `--radius-lg` | 12px | Modals, large cards |
| `--radius-xl` | 16px | Feature cards |
| `--radius-full` | 9999px | Avatars, pills |

---

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.3)` | Subtle elevation |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.4)` | Cards |
| `--shadow-lg` | `0 8px 24px rgba(0,0,0,0.5)` | Modals, dropdowns |
| `--shadow-glow` | `0 0 20px rgba(124,58,237,0.3)` | Primary glow effect |

---

## Animation

| Token | Value | Usage |
|-------|-------|-------|
| `--duration-fast` | 150ms | Hover states |
| `--duration-normal` | 250ms | Transitions |
| `--duration-slow` | 400ms | Page transitions |
| `--ease-default` | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard easing |
| `--ease-bounce` | `cubic-bezier(0.68, -0.55, 0.265, 1.55)` | Playful interactions |

---

## Dark Mode

PageVibe defaults to **dark mode**. Light mode is a post-MVP feature.

- Background: Deep navy/charcoal
- Text: High contrast white/gray
- Surfaces: Slightly lighter than background
- Borders: Subtle, low-contrast

---

## Related Docs

- [[Components]] — UI component library
- [[Home Page]] · [[Search Page]] · [[Book Page]] · [[Profile Page]] — Page designs

---

*Last updated: 2026-06-26*
