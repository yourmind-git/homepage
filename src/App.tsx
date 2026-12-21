export default function App() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="Yourmind home">
          yourmind<span>.</span>
        </a>
        <span className="header-note">Turning ideas into impact</span>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">A new digital home is taking shape</p>
        <h1 id="page-title">Ideas deserve<br />to become <em>impact.</em></h1>
        <p className="intro-copy">
          We connect people, technology and capabilities to help meaningful
          ideas move forward.
        </p>
        <p className="development-note">Website development preview</p>
      </section>

      <footer className="site-footer">
        <span>YOURMIND AB · SWEDEN</span>
        <span>Curiosity into capability. Ideas into impact.</span>
      </footer>
    </main>
  );
}