import Rail from "@/components/ledger/Rail";
import Work from "@/components/ledger/Work";
import Palette from "@/components/ledger/Palette";
import Clock from "@/components/ledger/Clock";
import { alsoShipped, stats } from "@/data/work";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/data/site";

export default function Home() {
  return (
    <div className="shell">
      <Rail />

      <main className="content">
        <section id="work">
          <div className="masthead">
            <h1>Bassel Essam</h1>
            <p className="lede">
              <b>PHP / Laravel developer in Egypt.</b> I build and ship SaaS, POS
              and store systems real businesses run on.
            </p>
          </div>

          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="v">{s.value}</div>
                <div className="mono k">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="section-head">
            <h2>Work</h2>
            <span className="mono hint">Open any row for its screen and the detail</span>
          </div>

          <Work />

          <div className="also">
            {alsoShipped.map((p) => (
              <a
                className="also-row"
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
              >
                <b>{p.name}</b>
                <span>{p.meta}</span>
                <span className="r">Repo ↗</span>
              </a>
            ))}
          </div>
        </section>

        <section className="block" id="about">
          <h2>About</h2>
          <div className="about">
            <p>
              I build the systems small businesses in Egypt run their day on: a
              gym desk, a clothing store, a phone shop&rsquo;s installment book, a
              car showroom. I write them, put them live, and stay on them after
              they open.
            </p>
            <p>
              I work in PHP and Laravel, and in TypeScript when a screen needs it.
            </p>
          </div>
          <div className="facts">
            <div className="fact">
              <div className="mono k">Based in</div>
              <div className="v">Egypt</div>
            </div>
            <div className="fact">
              <div className="mono k">Works in</div>
              <div className="v">PHP · Laravel · TypeScript</div>
            </div>
            <div className="fact">
              <div className="mono k">How</div>
              <div className="v">One person, start to finish</div>
            </div>
          </div>
        </section>

        <section className="block" id="contact">
          <h2>Contact</h2>
          <div className="contact-grid">
            <div>
              <a className="mail" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <p className="lede" style={{ marginTop: 16 }}>
                Tell me what the shop does. One sentence is enough to start.
              </p>
            </div>
            <div className="links">
              <a className="link" href={`tel:${PHONE_TEL}`}>
                <span>Phone</span>
                <b>{PHONE_DISPLAY}</b>
              </a>
              <a
                className="link"
                href="https://linkedin.com/in/bassel-essam-5a66b6252"
                target="_blank"
                rel="noreferrer"
              >
                <span>LinkedIn</span>
                <b>/bassel-essam</b>
              </a>
              <a
                className="link"
                href="https://github.com/basselessamm"
                target="_blank"
                rel="noreferrer"
              >
                <span>GitHub</span>
                <b>/basselessamm</b>
              </a>
              <a className="link" href="/cv.pdf">
                <span>CV</span>
                <b>PDF</b>
              </a>
            </div>
          </div>
        </section>

        <footer className="foot">
          <div className="cell">
            <div className="mono k">Local time</div>
            <div className="v">
              <Clock compact /> (Cairo)
            </div>
          </div>
          <div className="cell">
            <div className="mono k">Last updated</div>
            <div className="v">Dec 2026</div>
          </div>
          <div className="cell">
            <div className="mono k">Email</div>
            <div className="v">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>
          <div className="cell">
            <div className="mono k">Phone</div>
            <div className="v">
              <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            </div>
          </div>
          <div className="cell">
            <div className="mono k">CV</div>
            <div className="v">
              <a href="/cv.pdf">PDF</a>
            </div>
          </div>
        </footer>
      </main>

      <Palette />
    </div>
  );
}
