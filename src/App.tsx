import { useEffect, useState } from "react";
import ServicePage from "./pages/ServicePage";
import ProjectPage from "./pages/ProjectPage";

type Language = "sv" | "en";

const copy = {
  sv: {
    nav: ["Vårt arbetssätt", "Vad vi gör", "Utvalda projekt", "Om oss", "Låt oss prata"],
    eyebrow: "Oberoende perspektiv. Gemensam förmåga.",
    heroLead: <>Från idé<br /><em>till verklig effekt.</em></>,
    heroText: "Vi förenar människor, teknik och global kompetens för att ta meningsfulla idéer vidare – från första tanke till verklig förändring.",
    start: "Inled ett samtal", discover: "Upptäck vårt arbetssätt",
    curiosity: "Nyfikenhet är början.", progress: "Människan i centrum. Utveckling i fokus.",
    reason: "Därför finns vi",
    manifesto: <>Bra idéer finns överallt.<br /><span>Att förverkliga dem</span> kräver rätt samarbeten.</>,
    manifesto1: "Yourmind finns för att omvandla idéer, utmaningar och möjligheter till verklig effekt. Vi samlar människorna, kunskapen och tekniken som behövs för att skapa framsteg.",
    manifesto2: "Meningsfull förändring kommer sällan från en enda disciplin, ett enda perspektiv eller en enskild teknik. Den uppstår när rätt kompetenser möter rätt utmaning.",
    how: "Så gör vi idéer möjliga",
    values: [
      ["01 / Människan först", "Tekniken ska stärka människor – inte tvärtom."],
      ["02 / Öppenhet som grund", "De bästa lösningarna finns ibland utanför de vanliga ramarna."],
      ["03 / Framsteg framför löften", "Gör det konkret. Lär av verkligheten. Bygg det som gör skillnad."]
    ],
    approachKicker: "Från möjlighet till framsteg",
    approachTitle: <>En tydlig riktning.<br /><em>Utrymme att utforska.</em></>,
    approachText: "Varje utmaning är unik. Vårt arbetssätt skapar riktning utan att pressa in varje idé i samma mall.",
    steps: [
      ["Förstå", "Lär känna utmaningen, människorna och det resultat som verkligen spelar roll."],
      ["Koppla samman", "Samla rätt kompetens, perspektiv och teknik."],
      ["Bygga", "Gör möjligheten konkret – som en prototyp, pilot eller produkt."],
      ["Validera", "Testa i verkligheten, lär snabbt och mät vad som förändras."],
      ["Skala", "Utveckla det som fungerar och skapa förutsättningar för långsiktig effekt."]
    ],
    capabilityKicker: "Det vi förenar",
    capabilityTitle: <>Mänsklig insikt.<br /><em>Användbar teknik.</em><br />Verklig utveckling.</>,
    capabilityIntro: "Vi arbetar i skärningspunkten mellan strategi, genomförande och teknik – och samlar den kompetens som utmaningen faktiskt kräver.",
    explore: "Utforska en utmaning med oss",
    capabilities: [
      ["AI och smarta arbetsflöden", "Praktiska AI-lösningar som minskar friktion, gör kunskap tillgänglig och ger människor mer utrymme för meningsfullt arbete."],
      ["Digitala produkter och MVP:er", "Från första idé till fungerande produkt. Fokuserade sprintar, prototyper och piloter som hjälper oss att lära tidigt."],
      ["Data och beslutsstöd", "Gör information användbar med sammankopplade data, tydliga dashboards och bättre beslutsunderlag."],
      ["Innovation och venture building", "Utforska möjligheter, forma affärsmodeller och samla rätt människor kring idéer värda att förverkliga."],
      ["Ansvarsfull teknik", "Bygg med tillit i fokus – från AI-styrning och riskmedvetenhet till säkerhetsmedvetna arbetssätt."],
      ["Teknikoptimering", "Förstå er teknikmiljö, minska onödig komplexitet och få större värde av det ni redan har."]
    ],
    workKicker: "Utvalda projekt och initiativ",
    workTitle: <>Idéer i <em>rörelse.</em></>,
    workIntro: "Vi samarbetar med grundare, organisationer och förändringsskapare för att utforska möjligheter och skapa konkreta resultat.",
    projectLabels: ["01 / Digital utveckling", "Hälsa · Handel · Kundupplevelse", "02 / Ventureutforskning", "Idéer · Samarbete · Utveckling"],
    pharmacy: "Vi förenar vetenskap och tradition genom ett kundnära digitalt varumärke inom hälsa och välmående.",
    eugenia: "Ett initiativ i Yourminds ekosystem – med fokus på hur rätt samarbeten kan föra en idé vidare till nästa steg.",
    exploreProject: "Utforska projektet", discuss: "Prata om samarbete",
    workFoot: "Ett urval ur ett växande ekosystem av idéer, samarbeten och initiativ.",
    differenceKicker: "En partner på ett annat sätt",
    differenceTitle: <>Inte ännu ett lager.<br /><em>En väg framåt.</em></>,
    differenceLead: "Vi förenar fokus från ett erfaret team med räckvidden i ett större nätverk – utan att göra processen tyngre än nödvändigt.",
    differences: [
      ["Seniorledd leverans.", "Erfarna projektledare håller fokus på utmaningen och resultatet."],
      ["Team efter behov.", "Vi samlar kvalitetssäkrad kompetens utifrån uppdraget, inte en fast leveransmodell."],
      ["Gemensamt engagemang.", "När det passar kan vi medinvestera i en pilot och bygga vidare på konkreta resultat."],
      ["Inga onödiga inlåsningar.", "Tydliga mål, transparent samarbete och resultat framför debiterade timmar."]
    ],
    contactKicker: "Nästa steg börjar här",
    contactEyebrow: "Har ni en utmaning, en idé eller en möjlighet?",
    contactTitle: <>Låt oss skapa<br /><em>något som gör skillnad.</em></>,
    contactText: "Berätta vad ni arbetar med. Vi hjälper er att hitta nästa steg – och människorna som kan göra det möjligt.",
    contactNote: "Kontaktuppgifter bekräftas före lansering.",
    footerLine: "Från idé till verklig effekt.", back: "Till toppen ↑",
    artPeople: "Människor", artTech: "Teknik", artPossibility: "Möjligheter", artIdeas: "idéer", artInto: "till", artImpact: "effekt",
    ariaHome: "Yourmind startsida", ariaMenu: "Öppna eller stäng menyn", ariaIllustration: "Abstrakt illustration av sammanlänkade idéer och möjligheter",
    langLabel: "Språk", langName: "Svenska"
  },
  en: {
    nav: ["Our approach", "What we do", "Selected work", "About", "Let's talk"],
    eyebrow: "Independent thinking. Collective capability.",
    heroLead: <>Turning ideas<br /><em>into impact.</em></>,
    heroText: "We connect people, technology and global capabilities to move meaningful ideas forward — from first thought to real-world change.",
    start: "Start a conversation", discover: "Discover our approach",
    curiosity: "Curiosity is where it begins.", progress: "Built around people. Made for progress.",
    reason: "The reason we exist",
    manifesto: <>Good ideas are everywhere.<br /><span>Making them happen</span> takes the right connections.</>,
    manifesto1: "Yourmind exists to turn ideas, challenges and opportunities into real impact. We bring together the people, knowledge and technology needed to make progress possible.",
    manifesto2: "Meaningful change rarely comes from one discipline, one perspective or one piece of technology. It happens when the right capabilities meet the right challenge.",
    how: "How we make it happen",
    values: [
      ["01 / People first", "Technology should serve people, not the other way around."],
      ["02 / Open by design", "The best answer may come from beyond the usual boundaries."],
      ["03 / Progress over promises", "Make it tangible. Learn from reality. Build what matters."]
    ],
    approachKicker: "From possibility to progress",
    approachTitle: <>A clear path.<br /><em>Room to explore.</em></>,
    approachText: "Every challenge is different. Our way of working gives direction without forcing every idea into the same box.",
    steps: [
      ["Understand", "Get close to the challenge, the people involved and the outcome that matters."],
      ["Connect", "Bring together the right expertise, perspectives and technology."],
      ["Build", "Turn the opportunity into something tangible — a prototype, pilot or product."],
      ["Validate", "Test in the real world, learn quickly and measure what changes."],
      ["Scale", "Build on what works and create the conditions for lasting impact."]
    ],
    capabilityKicker: "What we bring together",
    capabilityTitle: <>Human insight.<br /><em>Useful technology.</em><br />Real progress.</>,
    capabilityIntro: "We work across strategy, delivery and technology — bringing in the capabilities a challenge actually needs.",
    explore: "Explore a challenge with us",
    capabilities: [
      ["AI & intelligent workflows", "Practical AI solutions that reduce friction, make knowledge accessible and give people more room to do meaningful work."],
      ["Digital products & MVPs", "From a first concept to a working product. Focused sprints, prototypes and pilots designed to learn early."],
      ["Data & decision support", "Make information useful through connected data, clear dashboards and better decision foundations."],
      ["Innovation & venture building", "Explore opportunities, shape business models and bring the right people around ideas worth pursuing."],
      ["Responsible technology", "Build with trust in mind — from AI governance and risk awareness to security-conscious ways of working."],
      ["Technology optimisation", "Understand your technology landscape, reduce unnecessary complexity and get more value from what you already use."]
    ],
    workKicker: "Selected work & ventures",
    workTitle: <>Ideas in <em>motion.</em></>,
    workIntro: "We collaborate with founders, organisations and changemakers to explore opportunities and create practical outcomes.",
    projectLabels: ["01 / Digital growth", "Health · Commerce · Customer experience", "02 / Venture exploration", "Ideas · Collaboration · Development"],
    pharmacy: "Bringing science and tradition together through a customer-focused digital health and wellbeing brand.",
    eugenia: "An initiative in the Yourmind ecosystem — exploring how the right connections can move an idea towards its next chapter.",
    exploreProject: "Explore project", discuss: "Discuss collaboration",
    workFoot: "A selection from an evolving ecosystem of ideas, collaborations and initiatives.",
    differenceKicker: "A different kind of partner",
    differenceTitle: <>Not another layer.<br /><em>A way forward.</em></>,
    differenceLead: "We bring the focus of a senior team and the reach of a wider network — without making the process heavier than it needs to be.",
    differences: [
      ["Senior-led.", "Experienced project leadership stays close to the challenge and the outcome."],
      ["Right-sized teams.", "We bring in vetted expertise around the work, not a fixed delivery structure."],
      ["Shared commitment.", "Where it makes sense, we can co-invest in a pilot and build towards evidence."],
      ["No unnecessary lock-in.", "Clear goals, transparent collaboration and outcomes over hours."]
    ],
    contactKicker: "The next step starts here",
    contactEyebrow: "Have a challenge, an idea or an opportunity?",
    contactTitle: <>Let's make<br /><em>something matter.</em></>,
    contactText: "Tell us what you're working on. We'll help you find the right next step — and the people who can make it happen.",
    contactNote: "Contact details will be confirmed before launch.",
    footerLine: "Turning ideas into impact.", back: "Back to top ↑",
    artPeople: "People", artTech: "Technology", artPossibility: "Possibility", artIdeas: "ideas", artInto: "into", artImpact: "impact",
    ariaHome: "Yourmind home", ariaMenu: "Toggle navigation", ariaIllustration: "Abstract illustration representing connected ideas and possibilities",
    langLabel: "Language", langName: "English"
  }
};

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => window.localStorage.getItem("yourmind-language") === "en" ? "en" : "sv");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];
  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("yourmind-language", language);
    const path = window.location.pathname.replace(/\/$/, "") || "/";
    const pageTitle = path === "/projects/eugenia"
      ? "Eugenia — Proof of concept | Yourmind"
      : path === "/projects/pharmacy-garden"
        ? "Pharmacy.Garden — Project | Yourmind"
        : path.startsWith("/services/")
          ? (language === "sv" ? "Tjänster | Yourmind" : "Services | Yourmind")
          : (language === "sv" ? "Yourmind — Från idé till verklig effekt" : "Yourmind — Turning Ideas Into Impact");
    document.title = pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", language === "sv"
      ? "Yourmind förenar människor, teknik och global kompetens för att omvandla idéer, utmaningar och möjligheter till verklig effekt."
      : "Yourmind connects people, technology and global capabilities to turn ideas, challenges and opportunities into real impact.");
  }, [language]);
  const closeMenu = () => setMenuOpen(false);
  const navIds = ["approach", "capabilities", "work", "about", "contact"];
  const serviceSlugs = ["ai-workflows", "digital-products", "data-decision-support", "venture-building", "responsible-technology", "technology-optimisation"];
  const serviceMatch = window.location.pathname.match(/^\/services\/([^/]+)\/?$/);
  if (serviceMatch) return <ServicePage slug={serviceMatch[1]} language={language} setLanguage={setLanguage} />;
  const projectMatch = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (projectMatch) return <ProjectPage slug={projectMatch[1]} language={language} setLanguage={setLanguage} />;

  return (
    <main lang={language}>
      <a className="skip-link" href="#hero-title">{language === "sv" ? "Hoppa till innehållet" : "Skip to content"}</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={t.ariaHome} onClick={closeMenu}>yourmind<span className="brand-dot">.</span></a>
        <button className="menu-toggle" aria-label={t.ariaMenu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <nav className={menuOpen ? "navigation navigation-open" : "navigation"} aria-label={language === "sv" ? "Huvudmeny" : "Main navigation"}>
          {t.nav.map((item, i) => <a key={navIds[i]} href={`#${navIds[i]}`} onClick={closeMenu}>{item}</a>)}
          <button className="language-toggle" onClick={() => { setLanguage(language === "sv" ? "en" : "sv"); closeMenu(); }} aria-label={`${t.langLabel}: ${language === "sv" ? "English" : "Svenska"}`}>
            <span className={language === "sv" ? "language-active" : ""}>SV</span><span className="language-divider">/</span><span className={language === "en" ? "language-active" : ""}>EN</span>
          </button>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>{t.nav[4]} <Arrow diagonal /></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> {t.eyebrow}</p>
          <h1 id="hero-title" tabIndex={-1}>What's in<br />Yourmind<span className="hero-question">?</span></h1>
          <p className="hero-statement">{t.heroLead}</p>
          <p className="hero-description">{t.heroText}</p>
          <div className="hero-actions"><a className="button button-dark" href="#contact">{t.start} <Arrow diagonal /></a><a className="text-link" href="#approach">{t.discover} <Arrow /></a></div>
        </div>
        <div className="hero-art" role="img" aria-label={t.ariaIllustration}>
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orbit orbit-three" />
          <div className="art-core"><span>{t.artIdeas}</span><i>{t.artInto}</i><strong>{t.artImpact}</strong></div>
          <span className="art-node node-one">{t.artPeople}</span><span className="art-node node-two">{t.artTech}</span><span className="art-node node-three">{t.artPossibility}</span>
          <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">+</span>
        </div>
        <div className="hero-bottom"><span>{t.curiosity}</span><a href="#approach" aria-label={t.discover}>↓</a><span>{t.progress}</span></div>
      </section>

      <section className="manifesto section-pad" id="about">
        <div className="section-kicker"><span>01</span> {t.reason}</div>
        <div className="manifesto-content"><h2>{t.manifesto}</h2><div className="manifesto-aside"><p>{t.manifesto1}</p><p>{t.manifesto2}</p><a className="text-link" href="#approach">{t.how} <Arrow /></a></div></div>
        <div className="manifesto-values">{t.values.map(([title, text]) => <div key={title}><span>{title}</span><p>{text}</p></div>)}</div>
      </section>

      <section className="approach section-pad" id="approach">
        <div className="section-heading"><div className="section-kicker"><span>02</span> {t.approachKicker}</div><h2>{t.approachTitle}</h2><p>{t.approachText}</p></div>
        <div className="journey-list">{t.steps.map(([title, text], i) => <article className="journey-step" key={title}><span className="journey-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p><span className="journey-arrow"><Arrow diagonal /></span></article>)}</div>
      </section>

      <section className="capabilities section-pad" id="capabilities">
        <div className="capabilities-intro"><div className="section-kicker"><span>03</span> {t.capabilityKicker}</div><h2>{t.capabilityTitle}</h2><p>{t.capabilityIntro}</p><a className="button button-light" href="#contact">{t.explore} <Arrow diagonal /></a></div>
        <div className="capability-list">{t.capabilities.map(([title, text], i) => <a className="capability capability-link" href={`/services/${serviceSlugs[i]}`} key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div><Arrow diagonal /></a>)}</div>
      </section>

      <section className="work section-pad" id="work">
        <div className="work-heading"><div><div className="section-kicker"><span>04</span> {t.workKicker}</div><h2>{t.workTitle}</h2></div><p>{t.workIntro}</p></div>
        <div className="work-grid">
          <article className="work-card work-pharmacy"><div className="work-card-top"><span>{t.projectLabels[0]}</span><span className="work-symbol">✳</span></div><div className="work-card-content"><p className="work-label">{t.projectLabels[1]}</p><h3>Pharmacy<span>.</span>Garden</h3><p>{t.pharmacy}</p><a href="/projects/pharmacy-garden">{t.exploreProject} <Arrow diagonal /></a></div></article>
          <article className="work-card work-eugenia"><div className="work-card-top"><span>{t.projectLabels[2]}</span><span className="work-symbol">✳</span></div><div className="work-card-content"><p className="work-label">{t.projectLabels[3]}</p><h3>Eugenia</h3><p>{t.eugenia}</p><a href="/projects/eugenia">{t.exploreProject} <Arrow diagonal /></a></div></article>
        </div>
        <p className="work-footnote">{t.workFoot}</p>
      </section>

      <section className="difference section-pad">
        <div className="section-kicker"><span>05</span> {t.differenceKicker}</div>
        <div className="difference-layout"><h2>{t.differenceTitle}</h2><div className="difference-copy"><p className="difference-lead">{t.differenceLead}</p><div className="difference-points">{t.differences.map(([title, text], i) => <div key={title}><span>0{i + 1}</span><p><strong>{title}</strong> {text}</p></div>)}</div></div></div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-orb" aria-hidden="true" /><div className="section-kicker"><span>06</span> {t.contactKicker}</div>
        <div className="contact-content"><p className="eyebrow">{t.contactEyebrow}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p><p className="contact-placeholder">{t.contactNote}</p></div>
        <div className="contact-bottom"><span>YOURMIND AB · SWEDEN</span><span>Sweden</span></div>
      </section>

      <footer className="site-footer"><a className="brand" href="#top">yourmind<span className="brand-dot">.</span></a><span>{t.footerLine}</span><span>© {new Date().getFullYear()} Yourmind AB</span><a href="#top">{t.back}</a></footer>
    </main>
  );
}
