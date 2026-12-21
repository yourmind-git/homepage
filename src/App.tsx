import { useState } from "react";

const journey = [
  { number: "01", title: "Understand", text: "Get close to the challenge, the people involved and the outcome that matters." },
  { number: "02", title: "Connect", text: "Bring together the right expertise, perspectives and technology." },
  { number: "03", title: "Build", text: "Turn the opportunity into something tangible — a prototype, pilot or product." },
  { number: "04", title: "Validate", text: "Test in the real world, learn quickly and measure what changes." },
  { number: "05", title: "Scale", text: "Build on what works and create the conditions for lasting impact." },
];

const capabilities = [
  { index: "01", title: "AI & intelligent workflows", text: "Practical AI solutions that reduce friction, make knowledge accessible and give people more room to do meaningful work." },
  { index: "02", title: "Digital products & MVPs", text: "From a first concept to a working product. Focused sprints, prototypes and pilots designed to learn early." },
  { index: "03", title: "Data & decision support", text: "Make information useful through connected data, clear dashboards and better decision foundations." },
  { index: "04", title: "Innovation & venture building", text: "Explore opportunities, shape business models and bring the right people around ideas worth pursuing." },
  { index: "05", title: "Responsible technology", text: "Build with trust in mind — from AI governance and risk awareness to security-conscious ways of working." },
  { index: "06", title: "Technology optimisation", text: "Understand your technology landscape, reduce unnecessary complexity and get more value from what you already use." },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Yourmind home" onClick={closeMenu}>
          yourmind<span className="brand-dot">.</span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "navigation navigation-open" : "navigation"} aria-label="Main navigation">
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#capabilities" onClick={closeMenu}>What we do</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <Arrow diagonal /></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Independent thinking. Collective capability.</p>
          <h1>What's in<br />Yourmind<span className="hero-question">?</span></h1>
          <p className="hero-statement">Turning ideas<br /><em>into impact.</em></p>
          <p className="hero-description">We connect people, technology and global capabilities to move meaningful ideas forward — from first thought to real-world change.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#contact">Start a conversation <Arrow diagonal /></a>
            <a className="text-link" href="#approach">Discover our approach <Arrow /></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration representing connected ideas and possibilities">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-orbit orbit-three" />
          <div className="art-core"><span>ideas</span><i>into</i><strong>impact</strong></div>
          <span className="art-node node-one">People</span>
          <span className="art-node node-two">Technology</span>
          <span className="art-node node-three">Possibility</span>
          <span className="art-spark spark-one">✳</span>
          <span className="art-spark spark-two">+</span>
        </div>
        <div className="hero-bottom">
          <span>Curiosity is where it begins.</span>
          <a href="#approach" aria-label="Scroll to our approach">↓</a>
          <span>Built around people. Made for progress.</span>
        </div>
      </section>

      <section className="manifesto section-pad" id="about">
        <div className="section-kicker"><span>01</span> The reason we exist</div>
        <div className="manifesto-content">
          <h2>Good ideas are everywhere.<br /><span>Making them happen</span> takes the right connections.</h2>
          <div className="manifesto-aside">
            <p>Yourmind exists to turn ideas, challenges and opportunities into real impact. We bring together the people, knowledge and technology needed to make progress possible.</p>
            <p>Because meaningful change rarely comes from one discipline, one perspective or one piece of technology. It happens when the right capabilities meet the right challenge.</p>
            <a className="text-link" href="#approach">How we make it happen <Arrow /></a>
          </div>
        </div>
        <div className="manifesto-values">
          <div><span>01 / People first</span><p>Technology should serve people, not the other way around.</p></div>
          <div><span>02 / Open by design</span><p>The best answer may come from beyond the usual boundaries.</p></div>
          <div><span>03 / Progress over promises</span><p>Make it tangible. Learn from reality. Build what matters.</p></div>
        </div>
      </section>

      <section className="approach section-pad" id="approach">
        <div className="section-heading">
          <div className="section-kicker"><span>02</span> From possibility to progress</div>
          <h2>A clear path.<br /><em>Room to explore.</em></h2>
          <p>Every challenge is different. Our way of working gives direction without forcing every idea into the same box.</p>
        </div>
        <div className="journey-list">
          {journey.map((step) => (
            <article className="journey-step" key={step.number}>
              <span className="journey-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <span className="journey-arrow"><Arrow diagonal /></span>
            </article>
          ))}
        </div>
      </section>

      <section className="capabilities section-pad" id="capabilities">
        <div className="capabilities-intro">
          <div className="section-kicker"><span>03</span> What we bring together</div>
          <h2>Human insight.<br /><em>Useful technology.</em><br />Real progress.</h2>
          <p>We work across strategy, delivery and technology — bringing in the capabilities a challenge actually needs.</p>
          <a className="button button-light" href="#contact">Explore a challenge with us <Arrow diagonal /></a>
        </div>
        <div className="capability-list">
          {capabilities.map((item) => (
            <article className="capability" key={item.index}>
              <span>{item.index}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
              <Arrow diagonal />
            </article>
          ))}
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="work-heading">
          <div>
            <div className="section-kicker"><span>04</span> Selected work & ventures</div>
            <h2>Ideas in <em>motion.</em></h2>
          </div>
          <p>We collaborate with founders, organisations and changemakers to explore opportunities and create practical outcomes.</p>
        </div>
        <div className="work-grid">
          <article className="work-card work-pharmacy">
            <div className="work-card-top"><span>01 / Digital growth</span><span className="work-symbol">✳</span></div>
            <div className="work-card-content">
              <p className="work-label">Health · Commerce · Customer experience</p>
              <h3>Pharmacy<span>.</span>Garden</h3>
              <p>Bringing science and tradition together through a customer-focused digital health and wellbeing brand.</p>
              <a href="https://pharmacy.garden/" target="_blank" rel="noreferrer" aria-label="Explore Pharmacy Garden">Explore project <Arrow diagonal /></a>
            </div>
          </article>
          <article className="work-card work-eugenia">
            <div className="work-card-top"><span>02 / Venture exploration</span><span className="work-symbol">✳</span></div>
            <div className="work-card-content">
              <p className="work-label">Ideas · Collaboration · Development</p>
              <h3>Eugenia</h3>
              <p>An initiative in the Yourmind ecosystem — exploring how the right connections can move an idea towards its next chapter.</p>
              <a href="#contact">Discuss collaboration <Arrow diagonal /></a>
            </div>
          </article>
        </div>
        <p className="work-footnote">A selection from an evolving ecosystem of ideas, collaborations and initiatives.</p>
      </section>

      <section className="difference section-pad">
        <div className="section-kicker"><span>05</span> A different kind of partner</div>
        <div className="difference-layout">
          <h2>Not another layer.<br /><em>A way forward.</em></h2>
          <div className="difference-copy">
            <p className="difference-lead">We bring the focus of a senior team and the reach of a wider network — without making the process heavier than it needs to be.</p>
            <div className="difference-points">
              <div><span>01</span><p><strong>Senior-led.</strong> Experienced project leadership stays close to the challenge and the outcome.</p></div>
              <div><span>02</span><p><strong>Right-sized teams.</strong> We bring in vetted expertise around the work, not a fixed delivery structure.</p></div>
              <div><span>03</span><p><strong>Shared commitment.</strong> Where it makes sense, we can co-invest in a pilot and build towards evidence.</p></div>
              <div><span>04</span><p><strong>No unnecessary lock-in.</strong> Clear goals, transparent collaboration and outcomes over hours.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-orb" aria-hidden="true" />
        <div className="section-kicker"><span>06</span> The next step starts here</div>
        <div className="contact-content">
          <p className="eyebrow">Have a challenge, an idea or an opportunity?</p>
          <h2>Let's make<br /><em>something matter.</em></h2>
          <p>Tell us what you're working on. We'll help you find the right next step — and the people who can make it happen.</p>
          <a className="button button-light" href="mailto:hello@yourmind.se?subject=Let's%20start%20a%20conversation">Start a conversation <Arrow diagonal /></a>
        </div>
        <div className="contact-bottom">
          <span>YOURMIND AB · SWEDEN</span>
          <a href="mailto:hello@yourmind.se">hello@yourmind.se</a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand" href="#top">yourmind<span className="brand-dot">.</span></a>
        <span>Turning ideas into impact.</span>
        <span>© {new Date().getFullYear()} Yourmind AB</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
