"use client";

import { Gloss, GlossSurface } from "@registry/gloss/gloss";
import { useState } from "react";
import { Code } from "./code";

const SCHEMES = [
  {
    name: "Bone",
    board: "#f1ede5",
    ink: "#213f30",
    button: "#ccff60",
    buttonText: "#0d1712",
    shadow: undefined,
  },
  {
    name: "Pine",
    board: "#213f30",
    ink: "#f1ede5",
    button: "#ccff60",
    buttonText: "#0d1712",
    shadow: 0.5,
  },
  {
    name: "Night",
    board: "#111214",
    ink: "#d6d7dc",
    button: "#d6d7dc",
    buttonText: "#111214",
    shadow: 0.6,
  },
  {
    name: "Rose",
    board: "#f6e3e1",
    ink: "#9b1c3b",
    button: "#9b1c3b",
    buttonText: "#ffffff",
    shadow: undefined,
  },
] as const;

const FINISHES = ["Ink", "Clear"] as const;

function snippet(
  s: (typeof SCHEMES)[number],
  text: string,
  depth: number,
  clear: boolean,
) {
  const props = [
    depth !== 1 && `depth={${depth}}`,
    clear && "clear",
    s.shadow && `shadow={${s.shadow}}`,
  ]
    .filter(Boolean)
    .join(" ");
  return `import { Gloss, GlossSurface } from "@/components/gloss/gloss"

<Gloss as="h1" className="text-8xl" style={{ color: "${clear ? s.board : s.ink}" }}${props ? ` ${props}` : ""}>
  ${text}
</Gloss>

<GlossSurface
  as="button"
  className="rounded-full px-6 py-3"
  style={{ background: "${s.button}", color: "${s.buttonText}" }}${s.shadow ? `\n  shadow={${s.shadow}}` : ""}
>
  Get started
</GlossSurface>`;
}

export function Playground() {
  const [scheme, setScheme] = useState<(typeof SCHEMES)[number]>(SCHEMES[0]);
  const [text, setText] = useState("Gloss");
  const [depth, setDepth] = useState(1);
  const [finish, setFinish] = useState<(typeof FINISHES)[number]>("Ink");
  const clear = finish === "Clear";

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
      <div
        className="flex min-h-[340px] flex-col items-center justify-center gap-10 rounded-3xl border border-black/5 px-6 py-14 transition-colors duration-500 sm:min-h-[420px]"
        style={{ background: scheme.board }}
      >
        <Gloss
          as="div"
          className="display max-w-full text-center text-7xl break-words sm:text-[8.5rem]"
          style={{ color: clear ? scheme.board : scheme.ink }}
          depth={depth}
          clear={clear}
          shadow={scheme.shadow}
        >
          {text || " "}
        </Gloss>
        <GlossSurface
          as="span"
          className="rounded-full px-6 py-3 text-sm font-medium"
          style={{ background: scheme.button, color: scheme.buttonText }}
          color={scheme.button}
          depth={depth}
          shadow={scheme.shadow}
        >
          Get started
        </GlossSurface>
      </div>

      <div className="flex flex-col gap-6 rounded-3xl border border-line bg-paper p-6">
        <Field label="Colour">
          <div className="flex gap-2">
            {SCHEMES.map((s) => (
              <button
                key={s.name}
                type="button"
                title={s.name}
                aria-label={s.name}
                aria-pressed={s.name === scheme.name}
                onClick={() => setScheme(s)}
                className="size-9 rounded-full border border-black/10 outline-offset-2 aria-pressed:outline-2 aria-pressed:outline-pine"
                style={{
                  background: `linear-gradient(135deg, ${s.board} 50%, ${s.ink} 50%)`,
                }}
              />
            ))}
          </div>
        </Field>
        <Field label="Text">
          <input
            value={text}
            maxLength={14}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-lg border border-line bg-bone px-3 py-2 text-sm outline-none focus:border-pine"
          />
        </Field>
        <Field label={`Depth  ${depth.toFixed(1)}`}>
          <input
            type="range"
            min={0.5}
            max={2}
            step={0.1}
            value={depth}
            onChange={(e) => setDepth(Number(e.target.value))}
            className="w-full"
          />
        </Field>
        <Field label="Finish">
          <div className="grid grid-cols-2 rounded-lg bg-bone p-1 text-sm">
            {FINISHES.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={f === finish}
                onClick={() => setFinish(f)}
                className="rounded-md py-1.5 text-muted aria-pressed:bg-paper aria-pressed:text-ink aria-pressed:shadow-sm"
              >
                {f}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">
            {clear
              ? "Clear varnish has no ink. You only see it where the light lands."
              : "Varnish in the text's own colour."}
          </p>
        </Field>
      </div>

      <div className="lg:col-span-2">
        <Code code={snippet(scheme, text || "Gloss", depth, clear)} label="Code" />
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 text-xs font-medium whitespace-pre text-muted">{label}</div>
      {children}
    </div>
  );
}
