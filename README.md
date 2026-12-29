# ChromaDress

[![CI](https://github.com/mlunet/ChromaDress-AI-Fashion-Advisor/actions/workflows/ci.yaml/badge.svg)](https://github.com/mlunet/ChromaDress-AI-Fashion-Advisor/actions/workflows/ci.yaml)

Photograph a garment, find its color in Sanzo Wada's dictionary, and see which clothes in your own wardrobe go with it.

**Live app:** https://chroma-dress-ai-fashion-advisor.vercel.app (personal project, accounts are by invitation)

<p>
  <img src="docs/screenshots/wardrobe.png" alt="Wardrobe: a grid of saved garments with category filters" width="200">
  <img src="docs/screenshots/analysis.png" alt="Analysis result: detected color and its palettes" width="200">
  <img src="docs/screenshots/item.png" alt="Garment screen: a top next to a matching garment, with their Wada combination" width="200">
  <img src="docs/screenshots/matches.png" alt="Suggestions: Wada matches, rule-based matches and colors to try" width="200">
</p>

## Features

- Take a photo or pick one from the gallery: the main color of the garment is detected automatically, and you can correct it.
- Browse the Wada color combinations that contain that color.
- Keep a private wardrobe: name, filter, edit and delete garments, one or many at a time.
- Get matches for each garment, with the reason behind every one.
- See "Colors to try": colors that would work with a garment and are not in your wardrobe yet.

## How it works

### From photo to color

Everything here runs in the browser, so no photo is sent to an external AI service.

1. The background is removed with the [U²-Net](https://github.com/xuebinqin/U-2-Net) small model (`u2netp`), running on [ONNX Runtime Web](https://onnxruntime.ai/docs/tutorials/web/) in a Web Worker.
2. The remaining pixels are converted to CIELAB and grouped with k-means (k = 3). The **largest** cluster wins, not the most saturated one.
3. The closest named color is chosen by CIEDE2000 distance, among Wada's 159 colors and 40 extra clothing colors that fill its gaps.

When you save the garment, a resized copy of the photo (JPEG, 1024 px at most) is stored in a private bucket.

### From color to matches

Only categories that can be worn together are compared. There are two levels:

1. **Wada:** the two colors share one of the 348 combinations, or are very close to a color that does (CIEDE2000 distance of 5 or less).
2. **Also works:** for the pairs Wada does not cover, simple color rules: neutrals, same family, neighboring colors, soft contrast.

The color logic lives in pure functions in [`src/lib/color`](src/lib/color), covered by tests.

## Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js (App Router), React, TypeScript |
| Styling | Tailwind CSS |
| Color | culori, ml-kmeans |
| Background removal | u2netp with onnxruntime-web |
| Database and auth | Neon Postgres, Neon Auth, Drizzle ORM |
| Image storage | Cloudflare R2 |
| Quality | Biome, Vitest, GitHub Actions |
| Hosting | Vercel |

```
src/
  app/        routes, private image endpoint, auth endpoint
  features/   analysis, auth, navigation, wardrobe
  lib/        color, segmentation, db, storage, auth, image
```

Writes go through server actions. Every data access checks the signed-in user and filters by owner, and images are served only to the user who uploaded them.

## Running locally

You need Node.js 24, pnpm 11, a [Neon](https://neon.com) project with Neon Auth enabled, and a [Cloudflare R2](https://developers.cloudflare.com/r2/) bucket with an API token.

```bash
git clone https://github.com/mlunet/ChromaDress-AI-Fashion-Advisor.git
cd ChromaDress-AI-Fashion-Advisor
pnpm install
cp .env.example .env.local
```

Fill in `.env.local`:

| Variable | Value |
| --- | --- |
| `NEON_AUTH_BASE_URL` | Auth URL of your Neon branch |
| `NEON_AUTH_COOKIE_SECRET` | A random string of at least 32 characters |
| `DATABASE_URL` | Pooled connection string |
| `DATABASE_URL_UNPOOLED` | Direct connection string, used by migrations |
| `R2_ACCOUNT_ID` | Cloudflare account ID |
| `R2_ACCESS_KEY_ID` | R2 API token access key |
| `R2_SECRET_ACCESS_KEY` | R2 API token secret |
| `R2_BUCKET` | Bucket name |

Then create the tables and start the app:

```bash
pnpm db:migrate
pnpm dev
```

### Creating your user

The app has no sign-up page, and the Neon Console cannot set a password, so create the user by calling the auth API (bash, or Git Bash on Windows):

```bash
AUTH_URL='paste-your-NEON_AUTH_BASE_URL'
read -rs PASSWORD   # type the password and press Enter: it is not shown

curl -i "$AUTH_URL/sign-up/email" \
  -H 'Content-Type: application/json' \
  -H 'Origin: http://localhost:3000' \
  -d "{\"name\":\"Your name\",\"email\":\"you@example.com\",\"password\":\"$PASSWORD\"}"
```

Then **disable sign-up** in the Neon Auth settings of that branch. The app exposes the auth endpoints, so while sign-up is enabled anyone can create an account.

Now open http://localhost:3000 and sign in.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Development server |
| `pnpm test` | Unit tests |
| `pnpm fix` | Lint and format, applying fixes |
| `pnpm check` | Lint, type check and tests |
| `pnpm verify` | `check` plus a production build |
| `pnpm db:generate` | New migration from the schema |

## CI and deployment

Each pull request runs lint, type check, tests, a check that migrations match the schema, and a build. `main` is protected: merging requires a green run.

Vercel deploys `main`. Every preview gets its own database branch, and migrations run during the Vercel build.

## Limitations

- One color per garment, so patterns and stripes are reduced to their main color.
- Some colors have very few Wada matches (White appears in a single combination).
- The interface is in English only, and designed for phones first.

## Previous version

This is a rewrite. The first version (Angular, Spring Boot and Python services) is kept at the [`v1`](https://github.com/mlunet/ChromaDress-AI-Fashion-Advisor/tree/v1) tag.

## Credits

- Colors and combinations: Sanzo Wada, *A Dictionary of Colour Combinations* (Seigensha).
- Dataset: [mattdesl/dictionary-of-colour-combinations](https://github.com/mattdesl/dictionary-of-colour-combinations) (MIT), based on the data first compiled by Dain M. Blodorn Kim for [sanzo-wada](https://github.com/dblodorn/sanzo-wada).
- Background removal model: [U²-Net](https://github.com/xuebinqin/U-2-Net) by Xuebin Qin et al. (Apache-2.0).
- Garment photos in the screenshots: [Pexels](https://www.pexels.com) and [Unsplash](https://unsplash.com).

## License

[MIT](LICENSE)
