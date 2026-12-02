# Gloss

Shiny, raised text and buttons for React, like spot UV varnish on premium packaging. They catch the light as you move.

**[Try it live →](https://gloss-ui.vercel.app)**

## Install

```bash
npx shadcn@latest add https://gloss-ui.vercel.app/r/gloss.json
```

Or copy the three files in [`registry/gloss`](registry/gloss) into `components/gloss`. React 18 or newer, no other dependencies.

## Use

```tsx
import { Gloss, GlossSurface } from "@/components/gloss/gloss"

<Gloss as="h1" className="text-7xl text-emerald-900">
  Shiny text
</Gloss>

<GlossSurface as="button" className="rounded-full bg-lime-300 px-6 py-3">
  Get started
</GlossSurface>
```

`Gloss` takes its colour from the text colour. `GlossSurface` takes its colour and corners from the element's background and border radius. Style them like anything else.

| Prop | Default | What it does |
| --- | --- | --- |
| `depth` | `1` | How thick the varnish is. Try 0.5 to 2. |
| `shadow` | `0.25` | Shadow under the varnish. Raise it on dark backgrounds. |
| `glow` | auto | Colour of the reflection. |
| `clear` | `false` | Clear varnish, no ink. Only visible where the light lands. |
| `as` | `span` / `div` | Which element to render. |
| `color` | background | `GlossSurface` only. Varnish colour, if not the background. |
| `paint` | rounded box | `GlossSurface` only. Draw your own shape in canvas 2D. |

Use it on big text (headings, prices) and one or two main buttons. Like real varnish, it needs a heavy stroke to catch the light.

## Good to know

- The light follows the cursor, the scroll, or the phone's tilt.
- One WebGL context runs every gloss on the page.
- Without WebGL it shows the plain element. Nothing breaks.
- It holds still under reduced motion.

## Develop

```bash
bun install
bun dev
```

The site lives in `src/`, the component in `registry/gloss/`. `bun run build` rebuilds the shadcn registry in `public/r/` before building the site. Set `NEXT_PUBLIC_SITE_URL` if you deploy somewhere other than gloss-ui.vercel.app.

Made by [Om Mishra](https://ommishra.in). Born in [Onboarder](https://onboarder.store). MIT licensed.
