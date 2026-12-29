# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The owner and a few people they know, with accounts created by the owner. They should not be expected to know anything about color theory or Sanzo Wada.

The primary job: while getting dressed, pick a garment and find out what in their own wardrobe goes with it.

Other moments of use, in no confirmed order:
- adding several garments in a row while sorting the wardrobe
- checking a garment in a shop before buying it (not supported yet)
- browsing colors and palettes with time to spare

## Product Purpose

ChromaDress reads the main color of a garment from a photo, finds the closest color in Sanzo Wada's dictionary, shows the palettes that contain it, and suggests which saved garments go with it.

Success: the user, getting dressed, reaches a combination they are willing to wear, quickly and without needing to understand how it was computed.

## Positioning

Suggestions come from the user's own garments, matched through the color combinations of Sanzo Wada's dictionary.

## Operating Context

- Mainly used on a phone, sometimes on a desktop.
- A garment is photographed with the camera or chosen from the gallery.
- The user confirms or corrects the detected color, picks a category and saves.
- From a saved garment the user sees matches grouped by category.
- From a saved garment the user can also edit its name, color and category.

## Capabilities and Constraints

Available today:
- Photo analysis in the browser, with background removal
- Detected color mapped to the closest named color (Wada plus 40 clothing colors), which the user can change before or after saving
- Private wardrobe: save, browse, edit, delete
- Optional name for each garment
- Palettes for the selected color
- Matches between saved garments
- A second level of matches ("Also works"): neutrals, same family, neighboring colors, soft contrast
- "Colors to try": up to four colors that would work with a garment and are not in the wardrobe yet, to look for
- Sign-in only; there is no public sign-up

Terminology:
- Categories: top, bottom, dress, outerwear, shoes
- Dictionary: 159 colors and 348 combinations; color names are in English
- 40 added clothing colors fill the gaps; they have no Wada combination and are paired only by color rules
- A match is in a Wada palette, close to one, or paired by a color rule

Current limits:
- One color per garment
- Neutrals are poorly served (White has a single combination)
- Matches appear only for saved garments

Possible future work, not committed: seasonal color analysis, category recognition, several colors per garment, outfits, "does it go with me?", neutrals, filters, weather, history.

Language: the interface is in English. Italian is planned for later, so layouts and copy must allow for it. Color names stay in English.

## Brand Commitments

The name ChromaDress is the only fixed element. Everything else about the identity is open.

## Evidence on Hand

- Wada color and combination data: `src/lib/color/colors.json`
- Previous version: git tag `v1`
- No testimonials, user research or usage metrics. Do not invent any.

## Product Principles

1. **Getting dressed comes first.** When needs conflict, favor the shortest path from a garment to its matches.
2. **No color knowledge required.** Use plain words. Wada is a source to discover, not a prerequisite.
3. **The user has the last word on color.** Detection is a proposal that can be corrected.
4. **Suggest only what can be explained.** Every match says why: a Wada combination, exact or close, or a named color rule. Wada comes first.

## Accessibility & Inclusion

- Never convey a color by swatch alone: always give its name.
- Standard: WCAG 2.2 AA.