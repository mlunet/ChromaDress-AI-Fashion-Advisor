---
name: ChromaDress
description: Your garment first, Wada's colors beside it.
---

<!-- SEED: established with the user before implementation; re-run /impeccable document once there's code to capture the actual tokens and components. -->

# Design System: ChromaDress

## Overview

**Creative North Star: "The magazine page"**

The photo of the garment is the picture on the page and Wada's combination sits under it, like the color key of a fashion spread. The interface around them is quiet: ecru and deep emerald, with one accent. The other colors on screen come from the user's photos and from Wada.

It is used in a bedroom, under daylight or artificial light, usually on a phone, while getting dressed. It must answer "what goes with this?" at a glance and explain the answer in plain words.

Motion is small and tells the user what changed: the matched garment arrives beside the chosen one, its color widens in the palette, the selection ring fades in, the two sections slide side by side while the bottom bar stays still. Use CSS transitions and keyframes, 200 to 350 ms, ease-out, with no animation library. With reduced motion turned on, changes are instant.

**Key Characteristics:**
- Garment first, then palette, then matches
- Rounded shapes everywhere
- Quiet emerald and sand interface, light and dark following the system setting
- Designed for real photos, backgrounds included

## Colors

Emerald and sand: a quiet interface that leaves room for garment photos and Wada colors.

### Interface

| Role | Token | Light | Dark |
|---|---|---|---|
| Background | `background` | `#f3efe1` | `#0b1d1b` |
| Surface (cards, secondary buttons) | `surface` | `#e6e0ca` | `#16302c` |
| Text | `foreground` | `#112f2c` | `#f0e9d3` |
| Secondary text | `muted` | `#4d5f55` | `#a3b6a9` |
| Primary fill | `accent` | `#004f46` | `#e9c27b` |
| Text on primary fill | `on-accent` | `#f6f1de` | `#0b1d1b` |
| Delete confirmation | `danger` | `#b3261e` | `#ff8a80` |

### Content colors

Content colors come from `src/lib/color/colors.json` (Wada) and `extra-colors.json` (clothing names Wada lacks), and are never redefined as interface tokens. Text on a Wada color is pure black or pure white, whichever contrasts more; this always reaches at least 4.5:1.

### Named Rules

**The One Accent Rule.** Accent is only for the filled button, the step bar and the active tab icon. Everything else uses background, surface, foreground and muted. Exception: the button that confirms a deletion uses danger.

**The Reference Swatch Rule.** A Wada color is shown beside a photo, never behind it or over it. The photo's real color will differ, and the two must not be forced to match.

**The Named Color Rule.** A color always appears with its name.

## Typography

**Family:** Libre Franklin, falling back to `system-ui, sans-serif`. One family for everything.

### Hierarchy

- **Page title** (800, 17px): the garment, as color plus type, for example "Dark Tyrian Blue trousers".
- **Section title** (800, 19px): "Goes well with".
- **Card name** (800, 14px): color name of a match.
- **Button** (800 current or primary, 500 otherwise, 15px).
- **Body** (400, 13 to 14px): explanations, in secondary text.
- **Label** (400 to 500, 12px): category and names on palette blocks. Nothing is smaller.

Sizes are fixed and written in rem. Form fields use at least 16px so phones do not zoom on focus.

## Layout

One column on phones, 16px side padding, 12px between blocks, 8px inside grids.

The garment screen, top to bottom:
1. Round back button and title.
2. Hero photo, about 340px tall on a 390px wide phone. When a match is selected, the two photos sit side by side.
3. Palette bar, 64px, one block per color of the combination (2 to 4). The blocks of the shown garments are wider. With nothing selected it shows the combination of the first match, or, with no matches, the first combination of the garment's color.
4. One line explaining the combination.
5. "Goes well with" (Wada) and "Also works" (color rules), each in two columns ordered by category: thumbnail, category and color name, plus the rule name under "Also works". An empty section is not shown.
6. "Colors to try": compact rows in two columns (color dot, name, rule name). Tapping one opens a sheet with the garment photo beside the plain color, the palette bar, the reason, and what to add to the wardrobe. No filled button.
6. Tab bar with "Wardrobe" and "New garment", each an icon above a 12px label, under a hairline. The current section has a surface-colored pill behind its icon.

Tapping a match selects it and scrolls back to the photos; tapping it again clears the selection. Tapping the matched photo in the hero opens that garment's own screen.

On desktop (provisional, not yet mocked): photo on the left, palette and matches on the right, centered, at most about 1000px wide.

Labels must have room to grow for the planned Italian version.

## Elevation & Depth

Flat. No shadows. Depth comes from the surface color against the background.

## Shapes

- Hero photo: 24px radius
- Cards and palette bar: 20px radius
- Thumbnails: 14px radius
- Buttons: fully rounded; the back button is a 44px circle
- Selection: 2px ring in the text color

A palette block close to the background color (white in light theme, black in dark) keeps a thin outline so its edge stays visible.

## App icon

A fan of four swatches in Wada combination 320 (Sulpher Yellow, Light Glaucous Blue, Oil Green, Coral Red) on the dark background `#0b1d1b`. It is the same in both themes, and so is the splash screen. The drawing stays inside the maskable safe zone (a circle 80% of the width). Source: `docs/icon.svg`; the PNGs in `public/icons` and `src/app/favicon.ico` are rendered from it, the favicon with rounded corners and a larger fan.

## Do's and Don'ts

### Do:
- **Do** crop photos to fill their frame (`object-fit: cover`) and leave their colors untouched.
- **Do** say whether a match is in a Wada combination or only close to one: "Close to Wada combination 279".
- **Do** keep touch targets at least 44px and show a visible focus ring.
- **Do** use skeleton shapes while loading, and empty states that say what to do next.
- **Do** report errors and destructive actions in words, with a confirmation before deleting.
- **Do** close a sheet or menu when the user taps outside it, and let a sheet be dragged down to close it.
- **Do** show where the user is in a multi-step flow with a segmented bar and "1 of 2", so the button stays short ("Next").
- **Do** keep one filled button per screen, for the action that confirms. Navigation is never a filled button.

### Don't:
- **Don't** color the interface around a photo with the garment's color.
- **Don't** truncate or clip a color name; let it wrap.
- **Don't** use square corners, shadows or gradients.
- **Don't** animate for decoration or delay a screen to show an animation.