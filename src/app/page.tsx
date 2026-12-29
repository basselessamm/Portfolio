export default function Home() {
  return (
    <>


<div className="wrap">
  <header className="runhead">
    <b>Bassel Essam</b>
    <div className="mid"><span>Statement of work — Egypt</span></div>
    <span>2026</span>
  </header>

  <section className="hero">
    <div className="hero-grid">
      <div className="hero-copy">
        <p className="kicker">Web systems for shops · Egypt</p>
        <h1>Every pound <i>accounted</i> for.</h1>
        <div className="hero-sub">
          <p>I build the tills, ledgers and stock books that small businesses open every morning. Four of them are running right now: a gym desk, a clothing store, a phone shop's installment book, a car showroom.</p>
          <div className="stamp">Four systems<br />In use daily<br />Egypt</div>
        </div>
      </div>
      <div className="hero-phone">
        <div className="phone"><img src="/shots/ledger/gym-desk-390.webp" alt="Big GYM dashboard on a phone" /></div>
        <p className="phone-cap">The desk on a phone<br />Big GYM</p>
      </div>
    </div>
  </section>

  <section className="index">
    <table>
      <thead>
        <tr><th>No.</th><th>Work</th><th>What it does</th><th className="r">On the books</th><th className="r">Status</th></tr>
      </thead>
      <tbody>
        <tr>
          <td className="no">01</td>
          <td className="name">Big GYM</td>
          <td className="desc">A gym desk: memberships, renewals, the till, and the shift handover at closing.</td>
          <td className="num">12,530 EGP</td>
          <td className="live">Live</td>
        </tr>
        <tr>
          <td className="no">02</td>
          <td className="name">Clothing store</td>
          <td className="desc">An online store where the owner adds her own products and takes cash on delivery.</td>
          <td className="num">3,000 EGP</td>
          <td className="live">Live</td>
        </tr>
        <tr>
          <td className="no">03</td>
          <td className="name">The installment book</td>
          <td className="desc">A phone shop's notebook, rebuilt: stock by IMEI, contracts, a statement per customer.</td>
          <td className="num">65 devices</td>
          <td className="live">Live</td>
        </tr>
        <tr>
          <td className="no">04</td>
          <td className="name">The showroom</td>
          <td className="desc">A car showroom page where the car fills the screen and every model asks for a visit.</td>
          <td className="num">2 models</td>
          <td className="live">Live</td>
        </tr>
      </tbody>
    </table>
  </section>

  <section className="stmt">
    <div className="stmt-head">
      <span className="folio">01 —</span>
      <h2 className="stmt-title">Big GYM</h2>
      <span className="stamp">Gym desk · Egypt<br />Sold to gyms · In use daily</span>
    </div>
    <div className="stmt-body">
      <div>
        <figure className="fig">
          <div className="frame"><img src="/shots/ledger/gym-desk.webp" alt="Big GYM dashboard" /></div>
          <figcaption className="cap"><span>Fig. 01 — The owner's screen</span><span>1440</span></figcaption>
        </figure>
        <div className="plates">
          <figure className="fig">
            <div className="frame"><img src="/shots/ledger/gym-till.webp" alt="Big GYM point of sale" /></div>
            <figcaption className="cap"><span>Fig. 02 — The till, mid-sale</span><span>1440</span></figcaption>
          </figure>
          <figure className="fig">
            <div className="frame"><img src="/shots/ledger/gym-till-390.webp" alt="Big GYM till on a phone" /></div>
            <figcaption className="cap"><span>Fig. 03 — The till</span><span>390</span></figcaption>
          </figure>
        </div>
      </div>
      <div className="data">
        <div className="entries">
          <div className="entry"><span className="k">Members this month</span><span className="dots"></span><span className="v">15</span></div>
          <div className="entry"><span className="k">Collected in December</span><span className="dots"></span><span className="v">12,530 EGP</span></div>
          <div className="entry"><span className="k">Late from three members</span><span className="dots"></span><span className="v">700 EGP</span></div>
          <div className="entry"><span className="k">Refunded</span><span className="dots"></span><span className="v">450 EGP</span></div>
        </div>
        <div className="prose">
          <p>The desk checks members in, renews the subscription, sells at the till and hands the shift over at closing. Two or three people can work it at once without the day's total drifting away from the cash in the drawer.</p>
          <p>The owner sees the same day from the other side: what came in, who is late, how many trained today, and what the till sold beside the memberships.</p>
        </div>
        <div className="decision">
          <span className="lbl">The decision</span>
          <p>A shift cannot close until the counted cash matches the day. The handover asks for the number, compares it, and records who signed it.</p>
        </div>
      </div>
    </div>
  </section>
</div>

<section className="stmt band">
  <div className="wrap">
    <div className="stmt-head">
      <span className="folio">02 —</span>
      <h2 className="stmt-title">Clothing store</h2>
      <span className="stamp">Online store · Egypt<br />Owner-run · Live</span>
    </div>
    <div className="frow">
      <figure className="fig">
        <div className="frame"><img src="/shots/ledger/store.webp" alt="Clothing store front page" /></div>
        <figcaption className="cap"><span>Fig. 04 — The store, first screen</span><span>1440</span></figcaption>
      </figure>
      <figure className="fig">
        <div className="frame"><img src="/shots/ledger/store-390.webp" alt="Clothing store on a phone" /></div>
        <figcaption className="cap"><span>Fig. 05 — The phone</span><span>390</span></figcaption>
      </figure>
    </div>
    <div className="drow">
      <div className="entries">
        <div className="entry"><span className="k">Free delivery from</span><span className="dots"></span><span className="v">3,000 EGP</span></div>
        <div className="entry"><span className="k">Payment</span><span className="dots"></span><span className="v">Cash on delivery</span></div>
        <div className="entry"><span className="k">Sizes</span><span className="dots"></span><span className="v">On the product page</span></div>
        <div className="entry"><span className="k">Who adds the products</span><span className="dots"></span><span className="v">The owner</span></div>
      </div>
      <div>
        <div className="prose">
          <p>Most of the shop's customers arrive on a phone, so the product page, the cart and the checkout were built and tested there first. The photographs carry the page; the type and the controls stay out of their way.</p>
          <p>Orders are confirmed by phone before they ship, and the owner adds products, changes prices and marks what is sold out herself. She does not call me to change a price.</p>
        </div>
        <div className="decision">
          <span className="lbl">The decision</span>
          <p>Measurements sit on the product page, not in a separate guide, because the only question a customer has before she buys is whether it will fit her.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="wrap">
  <section className="stmt">
    <div className="stmt-head">
      <span className="folio">03 —</span>
      <h2 className="stmt-title">The installment book</h2>
      <span className="stamp">Phone shop · Egypt<br />Replaces a paper notebook · Live</span>
    </div>
    <figure className="fig" style={{ margin: "0 0 40px" }}>
      <div className="frame"><img src="/shots/ledger/book.webp" alt="Installment book stock screen" /></div>
      <figcaption className="cap"><span>Fig. 06 — Stock by device and IMEI, 910,800 EGP on the floor</span><span>1440</span></figcaption>
    </figure>
    <div className="stmt-body">
      <figure className="fig">
        <div className="frame"><img src="/shots/ledger/book-contract.webp" alt="New installment contract" /></div>
        <figcaption className="cap"><span>Fig. 07 — A contract, month by month</span><span>1440</span></figcaption>
      </figure>
      <div className="data">
        <div className="entries">
          <div className="entry"><span className="k">Devices in stock</span><span className="dots"></span><span className="v">65</span></div>
          <div className="entry"><span className="k">Longest plan</span><span className="dots"></span><span className="v">36 months</span></div>
          <div className="entry"><span className="k">Statement per customer</span><span className="dots"></span><span className="v">Print or send</span></div>
          <div className="entry"><span className="k">Paper notebooks left</span><span className="dots"></span><span className="v">None</span></div>
        </div>
        <div className="prose">
          <p>The shop sold phones on installment and kept the whole book in a notebook. Stock is now tracked device by device by its IMEI, every contract carries its own schedule, and every customer has a statement the owner can print or send.</p>
          <p>The work was not typing the notebook into a screen. It was matching it month by month, including the customer who pays short one month and makes it up the next.</p>
        </div>
        <div className="decision">
          <span className="lbl">The decision</span>
          <p>A payment taken inside the shop with no signal still counts once: it waits on the phone and goes out when the connection returns, and a second attempt can never record it twice.</p>
        </div>
      </div>
    </div>
  </section>
</div>

<section className="stmt band">
  <div className="wrap">
    <div className="stmt-head">
      <span className="folio">04 —</span>
      <h2 className="stmt-title">The showroom</h2>
      <span className="stamp">Car showroom · Web<br />Arabic first · Live</span>
    </div>
    <div className="frow">
      <figure className="fig">
        <div className="frame"><img src="/shots/ledger/showroom.webp" alt="Car showroom page" /></div>
        <figcaption className="cap"><span>Fig. 08 — The car is the page</span><span>1440</span></figcaption>
      </figure>
      <figure className="fig">
        <div className="frame"><img src="/shots/ledger/showroom-390.webp" alt="Showroom on a phone" /></div>
        <figcaption className="cap"><span>Fig. 09 — On a phone</span><span>390</span></figcaption>
      </figure>
    </div>
    <div className="drow">
      <div className="entries">
        <div className="entry"><span className="k">Models on the floor</span><span className="dots"></span><span className="v">2</span></div>
        <div className="entry"><span className="k">Haval H6 HEV</span><span className="dots"></span><span className="v">240 hp</span></div>
        <div className="entry"><span className="k">Chery Tiggo 8 Pro Max</span><span className="dots"></span><span className="v">197 hp</span></div>
        <div className="entry"><span className="k">Starts from</span><span className="dots"></span><span className="v">1,515,000 EGP</span></div>
      </div>
      <div>
        <div className="prose">
          <p>The car fills the screen. Its power, its seats and where its price starts sit over the photograph, and the rest of the page is laid out like a sheet from the showroom: the fleet, a side-by-side comparison, and a request for a viewing.</p>
          <p>Arabic first and right to left, because that is the language the customer walks in with.</p>
        </div>
        <div className="decision">
          <span className="lbl">The decision</span>
          <p>A showroom's job is a visit, not a scroll. Every model ends with one clear ask, so the page never turns into a price calculator nobody finishes.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="wrap">
  <section className="work">
    <div className="work-grid">
      <div>
        <h2>The shop's words, not the framework's.</h2>
        <p className="lead">I'm Bassel Essam. I build web systems for small businesses in Egypt: a gym desk, a store, a shop's installment book. I write the software, set it up, and stay with it after it opens.</p>
      </div>
      <div>
        <div className="wrow">
          <span className="n">i</span>
          <div>
            <h3>One person, from the first conversation to the day it opens</h3>
            <p>No handover between a designer, a developer and an agency. The person you talk to is the one who writes it, sets it up, and answers the phone when something needs changing.</p>
          </div>
        </div>
        <div className="wrow">
          <span className="n">ii</span>
          <div>
            <h3>Every screen keeps the name the shop already uses</h3>
            <p>المستحق، الدرج، الشفت. If the owner has to learn a new vocabulary to use her own system, the vocabulary is wrong, not her.</p>
          </div>
        </div>
        <div className="wrow">
          <span className="n">iii</span>
          <div>
            <h3>The numbers have to match</h3>
            <p>A till that disagrees with the drawer is worse than no till. Money is written so the same pound cannot be counted twice, and the total on the screen is the total the owner can hold in her hand.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section className="contact">
    <div className="contact-grid">
      <div>
        <h2>Tell me what the shop does.</h2>
        <p className="lead">A sentence about the work is enough to start. I answer within a day.</p>
        <a className="mail" href="mailto:baselessam550@gmail.com">baselessam550@gmail.com</a>
      </div>
      <div className="links">
        <a className="link" href="tel:+201212301635"><span>Phone</span><b>+20 1212301635</b></a>
        <a className="link" href="https://www.linkedin.com/in/bassel-essam"><span>LinkedIn</span><b>/bassel-essam</b></a>
        <a className="link" href="https://github.com/basselessamm"><span>GitHub</span><b>/basselessamm</b></a>
      </div>
    </div>
    <footer className="foot">
      <span>End of statement</span>
      <b>Bassel Essam · Egypt · 2026</b>
    </footer>
  </section>
</div>

    </>
  );
}
