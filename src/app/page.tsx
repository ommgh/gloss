import { Gloss } from "@registry/gloss/gloss";
import { Code, Command } from "@/components/code";
import { Examples } from "@/components/examples";
import { Playground } from "@/components/playground";
import { INSTALL, REPO, SITE_URL } from "@/lib/site";

const USAGE = `import { Gloss, GlossSurface } from "@/components/gloss/gloss"

export function Hero() {
  return (
    <>
      <Gloss as="h1" className="text-7xl text-emerald-900">
        Shiny text
      </Gloss>

      <GlossSurface as="button" className="rounded-full bg-lime-300 px-6 py-3">
        Get started
      </GlossSurface>
    </>
  )
}`;

const PROPS: Array<[string, string, string]> = [
  ["depth", "1", "How thick the varnish is. Try 0.5 to 2."],
  ["shadow", "0.25", "Shadow under the varnish. Raise it on dark backgrounds."],
  ["glow", "auto", "Colour of the reflection. Defaults to a lighter shade of the ink."],
  ["clear", "false", "Clear varnish, no ink. Only visible where the light lands."],
  ["as", "span / div", "Which element to render, like h1 or button."],
  ["color", "background", "GlossSurface only. Varnish colour, if not the background."],
  ["paint", "rounded box", "GlossSurface only. Draw your own shape in canvas 2D."],
];

const PROMPT = `Add the Gloss effect to my React app. It makes text and buttons look like raised, shiny spot UV varnish that catches the light as you move.

Install:
${INSTALL}

Usage:
import { Gloss, GlossSurface } from "@/components/gloss/gloss"

<Gloss as="h1" className="text-7xl text-emerald-900">Headline</Gloss>
<GlossSurface as="button" className="rounded-full bg-lime-300 px-6 py-3">Get started</GlossSurface>

- Gloss takes its colour from the text colour (CSS color).
- GlossSurface takes its colour and corner radius from its background-color and border-radius.
- Props: depth (0.5-2), shadow (0-1, raise on dark backgrounds), glow (CSS colour), clear (boolean), as (element).
- Use it on large text only (headings, prices, big numbers) and one or two main buttons.
Docs: ${SITE_URL}`;

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-5 sm:px-8">
      <header className="flex items-center justify-between py-6 text-sm">
        <span className="font-medium tracking-tight">gloss</span>
        <a href={REPO} className="text-muted hover:text-ink">
          GitHub
        </a>
      </header>

      {/* Hero */}
      <section className="flex flex-col items-center pt-14 pb-20 text-center sm:pt-20">
        <Gloss
          as="h1"
          className="display text-[clamp(6rem,24vw,13rem)] text-pine"
          depth={1.1}
        >
          Gloss
        </Gloss>
        <p className="mt-6 max-w-[44ch] text-lg text-balance text-muted">
          Shiny, raised text and buttons for React, like spot UV on premium packaging.
          They catch the light as you move.
        </p>
        <div className="mt-8 w-full max-w-2xl">
          <Command text={INSTALL} />
        </div>
        <p className="mt-4 text-xs text-muted">
          Move your cursor. On a phone, scroll or tilt it.
        </p>
      </section>

      {/* Playground */}
      <Section title="Try it" id="playground">
        <Playground />
      </Section>

      {/* Examples */}
      <Section title="Ideas">
        <Examples />
      </Section>

      {/* Install */}
      <Section title="Install" id="install">
        <div className="grid gap-4 sm:grid-cols-2">
          <Step n="1" title="Add it with shadcn">
            <Code code={INSTALL} label="Terminal" />
          </Step>
          <Step n="" title="Or copy it yourself">
            <p className="text-sm text-muted">
              Copy the three files in{" "}
              <a
                href={`${REPO}/tree/master/registry/gloss`}
                className="text-ink underline underline-offset-4"
              >
                registry/gloss
              </a>{" "}
              into{" "}
              <code className="font-mono text-[13px] text-ink">
                components/gloss
              </code>
              . That&apos;s the whole thing. React 18 or newer, no other
              dependencies.
            </p>
          </Step>
        </div>
        <div className="mt-4">
          <Step n="2" title="Use it">
            <Code code={USAGE} label="hero.tsx" />
          </Step>
        </div>
      </Section>

      {/* Props */}
      <Section title="Props">
        <div className="overflow-hidden rounded-2xl border border-line bg-paper">
          <table className="w-full text-left text-sm">
            <tbody>
              {PROPS.map(([name, def, what]) => (
                <tr key={name} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-mono text-[13px] whitespace-nowrap">
                    {name}
                  </td>
                  <td className="px-4 py-3 font-mono text-[13px] whitespace-nowrap text-muted max-sm:hidden">
                    {def}
                  </td>
                  <td className="px-4 py-3 text-muted">{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-6 grid list-disc gap-x-10 gap-y-2 pl-5 text-sm text-muted sm:grid-cols-2">
          <li>Light follows the cursor, the scroll, or the phone&apos;s tilt.</li>
          <li>One WebGL context for the whole page, however many you use.</li>
          <li>Shows plain text if WebGL is missing. Nothing breaks.</li>
          <li>Holds still for people who turn on reduced motion.</li>
        </ul>
      </Section>

      {/* Prompt */}
      <Section title="Using an AI editor?">
        <p className="mb-4 text-sm text-muted">
          Paste this into Cursor, Claude or v0.
        </p>
        <Code code={PROMPT} label="Prompt" dark />
      </Section>

      <footer className="flex flex-wrap justify-between gap-2 border-t border-line py-8 text-sm text-muted">
        <span>
          Made by{" "}
          <a href="https://ommishra.in" className="text-ink hover:underline">
            Om Mishra
          </a>
          . MIT licensed.
        </span>
        <span>
          Born in{" "}
          <a href="https://onboarder.store" className="text-ink hover:underline">
            Onboarder
          </a>
        </span>
      </footer>
    </main>
  );
}

function Section({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-8 pb-24">
      <h2 className="mb-6 text-2xl font-medium tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Step({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-medium">
        {n && <span className="mr-2 text-muted">{n}.</span>}
        {title}
      </h3>
      {children}
    </div>
  );
}
