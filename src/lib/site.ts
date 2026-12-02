/** Where the site (and the shadcn registry) is served. Set NEXT_PUBLIC_SITE_URL to change. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://gloss.ommishra.in"
).replace(/\/$/, "");

export const REPO = "https://github.com/ommgh/gloss";

export const INSTALL = `npx shadcn@latest add ${SITE_URL}/r/gloss.json`;
