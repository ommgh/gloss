"use client";

/*
  Gloss: raised spot-UV varnish for the web.
  https://github.com/ommgh/gloss

  <Gloss>          text set in varnish, in its own CSS `color`
  <GlossSurface>   a box (button, card, tag) varnished in its own `background-color`

  Without WebGL, under forced colours or before the varnish is laid, both show the
  plain element underneath, so nothing is ever missing.
*/

import {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import { type GlossSpec, getEngine, type Ink, type RGB } from "./engine";

type Finish = {
  /** Varnish thickness. 1 is a normal pour; 2 is thick. Default 1. */
  depth?: number;
  /** Colour of the reflected light. Default: a lighter shade of the ink. */
  glow?: string;
  /** Contact shadow strength, 0 to 1. Raise it on dark backgrounds. Default 0.25. */
  shadow?: number;
  /** Clear varnish with no ink under it: invisible until the light finds it. */
  clear?: boolean;
};

const BLEED = 24;

/* ---------- colour ---------- */

let probe: CanvasRenderingContext2D | null = null;

/** Any CSS colour (hex, rgb, oklch, named) as sRGB 0 to 1, and its alpha. */
function rgba(css: string): [number, number, number, number] {
  probe ??= Object.assign(document.createElement("canvas"), {
    width: 1,
    height: 1,
  }).getContext("2d", { willReadFrequently: true });
  if (!probe) return [0, 0, 0, 1];
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = "#000";
  probe.fillStyle = css;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
  return a ? [r / a, g / a, b / a, a / 255] : [0, 0, 0, 0];
}

const mix = (a: RGB, b: RGB, t: number): RGB =>
  [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * t) as unknown as RGB;

/** A varnish made from one colour: darker in shadow, a lighter mirror of the lamp. */
function inkFrom(css: string, f: Finish): Ink {
  if (f.clear)
    return {
      lo: [0, 0, 0],
      hi: [0, 0, 0],
      glow: [1, 1, 1],
      shade: f.shadow ?? 0.3,
      blind: 1,
      deep: 0.1,
    };
  const [r, g, b] = rgba(css);
  const c: RGB = [r, g, b];
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.5;
  const glow = f.glow ? (rgba(f.glow).slice(0, 3) as unknown as RGB) : null;
  return {
    lo: c.map((v) => v * (light ? 0.94 : 0.86)) as unknown as RGB,
    hi: c.map((v) => Math.min(1, v * (light ? 1 : 1.18))) as unknown as RGB,
    glow: glow ?? mix(c, [1, 1, 1], light ? 0.75 : 0.36),
    shade: f.shadow ?? 0.25,
    blind: 0,
    deep: 0,
  };
}

/* ---------- shared hook ---------- */

const bled = (b: number): CSSProperties => ({
  position: "absolute",
  top: -b,
  left: -b,
  width: `calc(100% + ${b * 2}px)`,
  height: `calc(100% + ${b * 2}px)`,
  maxWidth: "none",
  pointerEvents: "none",
});

function useVarnish(
  makeSpec: (host: HTMLElement) => GlossSpec,
  onLit: (host: HTMLElement, lit: boolean) => void,
  /** Changes when the varnish must be laid again. */
  key: string,
) {
  const host = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const make = useRef(makeSpec);
  const lit = useRef(onLit);
  // Latest callbacks, without re-subscribing. Effects run in order, so this is
  // current before the engine first asks for them.
  useEffect(() => {
    make.current = makeSpec;
    lit.current = onLit;
  });

  useEffect(() => {
    const el = host.current;
    const cv = canvas.current;
    const engine = el && cv && getEngine();
    if (!el || !cv || !engine) return;
    // The varnish is positioned against its element; keep any position you gave it.
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    let live = true;
    // The engine lays the varnish when the element nears the viewport, not here.
    engine.add(
      cv,
      () => make.current(el),
      (on) => lit.current(el, on),
    );
    const ro = new ResizeObserver(() => engine.invalidate(cv));
    // Text must be measured in its real face, not a fallback font.
    document.fonts.ready.then(() => {
      if (live) ro.observe(el);
    });
    return () => {
      live = false;
      ro.disconnect();
      engine.remove(cv);
    };
  }, []);

  // New text or finish: lay the varnish again (the first lay waits for fonts).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const cv = canvas.current;
    if (cv) getEngine()?.invalidate(cv);
  }, [key]);

  return { host, canvas };
}

/* ---------- text ---------- */

/** Redraws the element's own laid-out text, glyph by glyph, where the browser put it. */
const paintText =
  (host: HTMLElement): GlossSpec["paint"] =>
  (ctx) => {
    const label = host.querySelector<HTMLElement>("[data-gloss-text]");
    if (!label) return;
    const base = label.getBoundingClientRect();
    const ox = label.offsetLeft + BLEED - base.left;
    const oy = label.offsetTop + BLEED - base.top;
    const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    ctx.textBaseline = "alphabetic";
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement;
      if (!parent) continue;
      const cs = getComputedStyle(parent);
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const ascent = ctx.measureText("x").fontBoundingBoxAscent;
      const text = node.textContent ?? "";
      let at = 0;
      for (const ch of text) {
        range.setStart(node, at);
        at += ch.length;
        range.setEnd(node, at);
        if (!ch.trim()) continue;
        const r = range.getClientRects()[0];
        if (r) ctx.fillText(ch, r.left + ox, r.top + oy + ascent);
      }
    }
  };

const textOf = (n: ReactNode): string =>
  typeof n === "string" || typeof n === "number"
    ? String(n)
    : Array.isArray(n)
      ? n.map(textOf).join("")
      : "";

type GlossProps = Finish & {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

/**
  Text in raised varnish, inked in the element's CSS `color`. Best at display sizes:
  like real spot UV, it needs a heavy stroke to hold a reflection.
*/
export function Gloss({
  as: Tag = "span",
  children,
  className,
  style,
  depth = 1,
  glow,
  shadow,
  clear,
}: GlossProps) {
  const { host, canvas } = useVarnish(
    (el) => {
      const cs = getComputedStyle(el);
      return {
        ink: inkFrom(cs.color, { glow, shadow, clear }),
        thickness: depth,
        gauge: Number.parseFloat(cs.fontSize) * 0.13,
        maxDpr: 2,
        paint: paintText(el),
      };
    },
    (el, on) => {
      const label = el.querySelector<HTMLElement>("[data-gloss-text]");
      if (!label) return;
      // The real text stays, transparent, for selection, find and screen readers.
      label.style.color = on ? "transparent" : "";
      label.style.setProperty("-webkit-text-fill-color", on ? "transparent" : "");
    },
    JSON.stringify([textOf(children), depth, glow, shadow, clear]),
  );
  return (
    <Tag
      ref={host}
      className={className}
      style={{
        display: Tag === "span" ? "inline-block" : undefined,
        ...style,
      }}
    >
      <span
        data-gloss-text
        style={{
          display: "block",
          // Varnish is laid glyph by glyph, so the text beneath must not merge any.
          fontVariantLigatures: "none",
          // Room for descenders inside the box.
          paddingBottom: "0.16em",
          marginBottom: "-0.16em",
          // Clear varnish has no ink: until lit, it is the board itself.
          ...(clear ? { opacity: 0.08 } : null),
        }}
      >
        {children}
      </span>
      <canvas ref={canvas} aria-hidden style={bled(BLEED)} />
    </Tag>
  );
}

/* ---------- surfaces ---------- */

export type Paint = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
) => void;

type SurfaceProps = Finish & {
  as?: ElementType;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Varnish colour. Default: the element's own CSS `background-color`. */
  color?: string;
  /**
    Your own shape, drawn in canvas 2D at the element's size: fill anything you want
    varnished. Default: the element's rounded rectangle.
  */
  paint?: Paint;
} & Record<string, unknown>;

/**
  A box in raised varnish: a button, a tag, a card. Style it as usual; the varnish takes
  its background colour and corner radius. Children sit on top.
*/
export function GlossSurface({
  as: Tag = "div",
  children,
  className,
  style,
  color,
  paint,
  depth = 1,
  glow,
  shadow,
  clear,
  ...rest
}: SurfaceProps) {
  const { host, canvas } = useVarnish(
    (el) => {
      // Read the real background, not the transparent one set while lit.
      const was = el.style.backgroundColor;
      el.style.backgroundColor = "";
      const cs = getComputedStyle(el);
      const bg = color ?? cs.backgroundColor;
      const radius = Number.parseFloat(cs.borderTopLeftRadius) || 0;
      el.style.backgroundColor = was;
      return {
        ink: inkFrom(bg, { glow, shadow, clear }),
        thickness: depth,
        gauge: 16,
        maxDpr: 2,
        paint: (ctx, w, h) => {
          ctx.translate(BLEED, BLEED);
          const iw = w - BLEED * 2;
          const ih = h - BLEED * 2;
          if (paint) return paint(ctx, iw, ih);
          ctx.beginPath();
          ctx.roundRect(0, 0, iw, ih, Math.min(radius, ih / 2, iw / 2));
          ctx.fill();
        },
      };
    },
    (el, on) => {
      // The varnish replaces the flat paint; it comes back if the varnish goes.
      if (!clear && !paint) el.style.backgroundColor = on ? "transparent" : "";
    },
    JSON.stringify([color, depth, glow, shadow, clear, paint?.toString()]),
  );
  return (
    <Tag
      ref={host}
      className={className}
      style={{ isolation: "isolate", ...style }}
      {...rest}
    >
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          zIndex: -1,
          pointerEvents: "none",
        }}
      >
        <canvas ref={canvas} style={bled(BLEED)} />
      </span>
      {children}
    </Tag>
  );
}
