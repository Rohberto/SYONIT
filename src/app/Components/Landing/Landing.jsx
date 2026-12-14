import Link from "next/link";
import "./landing.css";

// Where the "Play" buttons lead: the existing intro flow (intro banner -> about -> login/signup -> game)
const PLAY_HREF = "/welcome";

const PRINCIPLES = [
  {
    title: "Decisions change Destiny",
    text: "Decisions have consequences. They change destiny. Don’t over analyze. Learn from the outcome. Move on.",
  },
  {
    title: "Be Decisive",
    text: "Do not procrastinate. Opportunity once lost can seldom be regained. Let your Yes be Yes and your No be No. Don’t dwell on the outcome. Decide again. Move on.",
  },
  {
    title: "Be Different",
    text: "Don’t follow the crowd. Stand for something different. Better, with purpose.",
  },
];

const STEPS = [
  {
    title: "Play a Round of Opportunity Events",
    text: "Each round has four Yes or No decisions. Everyone faces the same Opportunity Prompts. The 1st Bounce reveals the players' mind set without consequences, so it does not score.",
  },
  {
    title: "The minority scores",
    text: "Land on the smaller side of a decision and you earn a fixed award of 10 coins. The majority earns nothing.",
  },
  {
    title: "Top scores progress",
    text: "The highest totals move on. Everyone else is frozen, not yet out.",
  },
  {
    title: "One remains",
    text: "When an even number progress, a Bounce Tie-Breaker brings back the fastest frozen player. Play ends with a single player: the SYONAIRE™.",
  },
];

export default function Landing() {
  return (
    <div className="lp" id="top">
      <header className="lp-bar">
        <div className="lp-brand">SYONAIRE™</div>
        <nav className="lp-nav" aria-label="Sections">
          <a href="#sport">Mind sport</a>
          <a href="#creed">The creed</a>
          <a href="#principles">Three principles</a>
        </nav>
      </header>

      <section className="lp-hero">
        <div className="lp-glass">
          <h1 className="lp-h1">
            Become a<br />
            <span className="lp-accent">SYONAIRE.</span>
          </h1>
          <div className="lp-kicker">The last person standing</div>
          <p className="lp-lead">It’s simple Yes or No.</p>
          <div className="lp-cta">
            <Link href={PLAY_HREF} className="lp-btn lp-btn--gold">
              Play to become one &amp; Redeem prizes
            </Link>
            <a href="#creed" className="lp-btn lp-btn--glass">
              Read the creed
            </a>
          </div>
        </div>
      </section>

      <section id="sport" className="lp-sport">
        <div className="lp-wrap lp-col40">
          <div className="lp-col12">
            <div className="lp-eyebrow">The Mind Sport</div>
            <h2 className="lp-h2">SYONit! Tournamusement™</h2>
            <p className="lp-copy">
              SYONit! stands for Simple Yes or No interactive Tournamusement. It is a mind sport: Thinking differently
              against other minds. If the majority choose Yes, you choose No, or vice versa.
            </p>
          </div>
          <div className="lp-grid">
            {STEPS.map((s) => (
              <div className="lp-card" key={s.title}>
                <div className="lp-card-title">{s.title}</div>
                <div className="lp-card-text">{s.text}</div>
              </div>
            ))}
          </div>
          <div>
            <Link href={PLAY_HREF} className="lp-btn lp-btn--gold">
              Play now
            </Link>
          </div>
        </div>
      </section>

      <section id="creed" className="lp-creed">
        <div className="lp-wrap lp-creed-row">
          <div className="lp-creed-word">TDDDit!</div>
          <p className="lp-creed-line">Think. Decide Differently. Do it.</p>
        </div>
      </section>

      <section id="principles" className="lp-principles">
        <div className="lp-wrap lp-col32">
          <h2 className="lp-h2">Three principles of a SYONAIRE</h2>
          {PRINCIPLES.map((p) => (
            <div className="lp-principle" key={p.title}>
              <div className="lp-principle-title">{p.title}</div>
              <div className="lp-principle-text">{p.text}</div>
            </div>
          ))}
          <div>
            <Link href={PLAY_HREF} className="lp-btn lp-btn--gold">
              Play to become one &amp; Redeem prizes
            </Link>
          </div>
        </div>
      </section>

      <footer className="lp-foot">
        <div className="lp-wrap lp-foot-in">
          <div>
            SYONit! Tournamusement™ is a mind sport. Taking part does not guarantee winning, prizes, income or any other
            outcome. Results depend on your own decisions and on how other players decide.
          </div>
          <div>© SYONit! Tournamusement. syonaire.com</div>
        </div>
      </footer>
    </div>
  );
}
