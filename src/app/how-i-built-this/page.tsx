import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How I built this site — Bassel Essam",
  description: "The stack behind this page, and why each part is there.",
};

export default function HowIBuiltThis() {
  return (
    <main className="solo">
      <div className="doc">
        <a className="back" href="/">
          ← Back
        </a>
        <h1>How I built this site</h1>
        <p>
          The page you came from is one static page with three small pieces of
          JavaScript: the clock, the work table, and the ⌘K jump list. Everything
          else is HTML and one stylesheet.
        </p>

        <h2>The page</h2>
        <p>
          Next.js with the App Router, deployed on Vercel. The work table, the
          clock and the jump list are the only client components; the rest is
          rendered once on the server and never ships a byte of JavaScript.
        </p>

        <h2>The styles</h2>
        <p>
          One hand-written stylesheet, not a framework. Six colours and three
          typefaces, all defined at the top of the file: cream, ink, oxblood,
          olive, two rules, and the paper lines behind the page. Nothing on the
          page is animated, so nothing waits for a library to load.
        </p>

        <h2>The type</h2>
        <ul>
          <li>Inter Tight — the name, the headings, the reading text.</li>
          <li>Fraunces — the project names in the table, nothing else.</li>
          <li>JetBrains Mono — labels, figures and dates, with tabular numbers so columns line up.</li>
        </ul>

        <h2>The screens</h2>
        <p>
          Every screenshot is a real capture of the running system, taken at
          1440 wide, cropped to the window and converted to WebP. No mockups, no
          device frames, no glow.
        </p>

        <h2>Why it looks like this</h2>
        <p>
          A shop owner opens this on a phone, in daylight, on a slow connection.
          The first screen says who I am and what I build in one line, and the
          work is a list of systems with numbers on them, not a gallery. That is
          the whole idea: a statement of account, not a showreel.
        </p>
      </div>
    </main>
  );
}
