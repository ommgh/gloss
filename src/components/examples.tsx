"use client";

import { Gloss, GlossSurface, type Paint } from "@registry/gloss/gloss";

/** A field of dots, the kind of pattern printers lay in clear varnish. */
const dots: Paint = (ctx, w, h) => {
  const pitch = 26;
  const cols = Math.floor(w / pitch);
  const rows = Math.floor(h / pitch);
  const x0 = (w - (cols - 1) * pitch) / 2;
  const y0 = (h - (rows - 1) * pitch) / 2;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      ctx.beginPath();
      ctx.arc(x0 + i * pitch, y0 + j * pitch, 7, 0, Math.PI * 2);
      ctx.fill();
    }
};

function Card({
  label,
  className,
  children,
}: {
  label: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="flex flex-col gap-3">
      <div
        className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl ${className}`}
      >
        {children}
      </div>
      <figcaption className="text-sm text-muted">{label}</figcaption>
    </figure>
  );
}

export function Examples() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      <Card label="Prices and numbers" className="bg-pine">
        <Gloss
          className="display text-[5.5rem] text-bone"
          shadow={0.5}
          depth={1.2}
        >
          $49
        </Gloss>
      </Card>

      <Card label="Clear varnish pattern" className="bg-pine">
        <GlossSurface
          className="absolute inset-0"
          clear
          paint={dots}
          shadow={0.35}
        />
        <span className="relative rounded-full bg-pine px-4 py-2 text-sm text-bone/80">
          Move the light across
        </span>
      </Card>

      <Card label="Buttons" className="bg-[#111214]">
        <div className="flex flex-col items-center gap-4">
          <GlossSurface
            as="span"
            className="rounded-full bg-lime px-7 py-3.5 font-medium text-ink"
            shadow={0.6}
          >
            Buy now
          </GlossSurface>
          <GlossSurface
            as="span"
            className="rounded-xl bg-[#d6d7dc] px-5 py-2.5 text-sm font-medium text-[#111214]"
            shadow={0.6}
          >
            Add to cart
          </GlossSurface>
        </div>
      </Card>
    </div>
  );
}
