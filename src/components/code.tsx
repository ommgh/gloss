"use client";

import { useState } from "react";

export function CopyButton({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        });
      }}
      className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors hover:bg-black/5 ${className}`}
    >
      {done ? "Copied" : "Copy"}
    </button>
  );
}

/** A code sample with a copy button. */
export function Code({
  code,
  label,
  dark = false,
}: {
  code: string;
  label?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border ${
        dark
          ? "border-white/10 bg-ink text-bone"
          : "border-line bg-paper text-ink"
      }`}
    >
      <div
        className={`flex items-center justify-between border-b px-4 py-2 text-xs ${
          dark ? "border-white/10 text-bone/60" : "border-line text-muted"
        }`}
      >
        <span>{label ?? ""}</span>
        <CopyButton
          text={code}
          className={dark ? "text-bone hover:bg-white/10" : "text-ink"}
        />
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/** One-line command in a pill. */
export function Command({ text }: { text: string }) {
  return (
    <div className="flex max-w-full items-center gap-2 rounded-full border border-line bg-paper py-1.5 pr-1.5 pl-4">
      <code className="flex-1 truncate text-left font-mono text-[13px]">
        <span className="text-muted">$ </span>
        {text}
      </code>
      <CopyButton text={text} className="rounded-full bg-pine !text-bone hover:!bg-pine/90" />
    </div>
  );
}
