import type { Dispatch, SetStateAction } from "react";

type Language = "sv" | "en";
type Props = { slug: string; language: Language; setLanguage: Dispatch<SetStateAction<Language>> };

const projects = {
  "pharmacy-garden": {
    sv: {
      category: "HÄLSA · DIGITAL HANDEL · MARKNADSETABLERING",
      title: "Pharmacy.Garden",
      intro: "Ett digitalt varumärke som förenar botanisk tradition och modern vetenskap – med ambitionen att göra växtbaserat välmående mer tillgängligt.",
      contextLabel: "Utgångspunkt",
      contextTitle: "En etablerad idé med nya marknader i sikte.",
      context: "Pharmacy.Garden bygger på en kombination av traditionell botanisk kunskap och ett modernt perspektiv på hälsa och välmående. Varumärket har en etablerad kundbas och utforskar möjligheter att nå fler människor genom digital handel och lokal marknadsnärvaro.",
      focusLabel: "Fokus för initiativet",
      focusTitle: "Göra marknadsinträdet konkret.",
      focus: "Yourminds arbete har fokuserat på att utforska en lokaliserad digital handelsmodell för en ny marknad – med kundupplevelse, e-handelsflöde och lokal operativ förmåga som centrala delar.",
      items: ["Lokaliserad e-handelsupplevelse och produktpresentation.", "Utforskning av betalnings-, order- och leveransflöden.", "Partner- och fulfillmentmodell för lokal marknadsnärvaro.", "Digital marknadsföring och kundanskaffning som testbara hypoteser."],
      statusLabel: "Vad initiativet ska möjliggöra",
      status: "En tydligare grund för att testa ett nytt marknadsupplägg, samla lärdomar från verkliga kundflöden och fatta välgrundade beslut om nästa steg.",
      note: "Beskrivningen avser ett marknadsinträdesinitiativ och dess fokusområden. Inga försäljningsresultat eller kommersiella effekter redovisas här.",
      back: "Till utvalda projekt", contact: "Prata med oss om ett liknande initiativ", toggle: "Byt språk"
    },
    en: {
      category: "HEALTH · DIGITAL COMMERCE · MARKET ENTRY",
      title: "Pharmacy.Garden",
      intro: "A digital brand bringing botanical tradition and modern science together — with the ambition of making plant-based wellbeing more accessible.",
      contextLabel: "The starting point",
      contextTitle: "An established idea looking towards new markets.",
      context: "Pharmacy.Garden is built around a combination of traditional botanical knowledge and a contemporary perspective on health and wellbeing. The brand has an established customer base and is exploring ways to reach more people through digital commerce and local market presence.",
      focusLabel: "Initiative focus",
      focusTitle: "Making market entry tangible.",
      focus: "Yourmind's work has focused on exploring a localised digital commerce model for a new market — with customer experience, e-commerce flows and local operational capability as central considerations.",
      items: ["Localised e-commerce experience and product presentation.", "Exploration of payment, ordering and delivery flows.", "Partner and fulfilment model for local market presence.", "Digital marketing and customer acquisition as testable hypotheses."],
      statusLabel: "What the initiative is designed to enable",
      status: "A clearer foundation for testing a new market approach, learning from real customer journeys and making informed decisions about the next step.",
      note: "This describes a market-entry initiative and its areas of focus. No sales results or commercial impact are claimed here.",
      back: "Back to selected work", contact: "Discuss a similar initiative", toggle: "Change language"
    }
  },
  eugenia: {
    sv: {
      category: "FASTIGHET · PROPTECH · BESLUTSSTÖD",
      title: "Eugenia",
      intro: "Ett koncept för smartare fastighetsförvaltning – ett intelligenslager som hjälper organisationer att omvandla befintlig fastighetsinformation till bättre underlag för prioritering, planering och beslut.",
      contextLabel: "Utgångspunkt",
      contextTitle: "Mycket information. Många beslut att samordna.",
      context: "Fastighetsorganisationer arbetar ofta med information som är utspridd över rapporter, dokument och befintliga system. Utmaningen är att skapa en samlad bild av behov, prioriteringar, planering och kostnader – utan att ersätta de system som redan används.",
      focusLabel: "Proof of concept",
      focusTitle: "Från dokument till planeringsunderlag.",
      focus: "Yourmind har bidragit med discovery, lösningsarkitektur och produktutveckling för ett proof of concept. Lösningen utforskar hur AI-baserad informationsbearbetning kan fungera som ett intelligenslager ovanpå befintliga fastighetssystem och hjälpa team att identifiera, strukturera och prioritera underhållsbehov.",
      items: ["Tolka och strukturera information från underhållsrapporter.", "Identifiera och prioritera möjliga underhållsåtgärder.", "Utforska veckoplanering och budgetberäkningar.", "Ta fram Excel- och rapportunderlag för uppföljning.", "Analysera möjliga integrationer med befintliga fastighets-, ärende- och kalendersystem."],
      statusLabel: "Status och nästa steg",
      status: "Ett proof of concept har tagits fram för att validera konceptet och dess arbetsflöden. Nästa steg är att pröva lösningen mot relevanta data, verkliga processer och användarbehov.",
      note: "Detta är ett proof of concept. Ingen produktionssättning, uppmätt tidsbesparing eller annan kvantifierad effekt anges.",
      back: "Till utvalda projekt", contact: "Prata med oss om ett liknande initiativ", toggle: "Byt språk"
    },
    en: {
      category: "REAL ESTATE · PLANNING · DECISION SUPPORT",
      title: "Eugenia",
      intro: "A concept for smarter property operations — an intelligence layer that helps organisations turn existing property information into a clearer basis for prioritisation, planning and decisions.",
      contextLabel: "The starting point",
      contextTitle: "A lot of information. Many decisions to coordinate.",
      context: "Property organisations often work with information spread across reports, documents and existing systems. The challenge is creating a coherent view of needs, priorities, plans and costs — without replacing the systems already in use.",
      focusLabel: "Proof of concept",
      focusTitle: "From documents to a planning foundation.",
      focus: "Yourmind has contributed discovery, solution architecture and product development for a proof of concept. The concept explores how AI-based information processing can act as an intelligence layer across existing property systems, helping teams identify, structure and prioritise maintenance needs.",
      items: ["Interpret and structure information from maintenance reports.", "Identify and prioritise potential maintenance actions.", "Explore weekly planning and budget calculations.", "Prepare Excel and reporting outputs for follow-up.", "Assess potential integrations with existing property, work-order and calendar systems."],
      statusLabel: "Status and next step",
      status: "A proof of concept has been developed to validate the concept and its workflows. The next step is to test it against relevant data, real processes and user needs.",
      note: "This is a proof of concept. No production deployment, measured time savings or other quantified impact is claimed.",
      back: "Back to selected work", contact: "Discuss a similar initiative", toggle: "Change language"
    }
  }
} as const;

export default function ProjectPage({ slug, language, setLanguage }: Props) {
  const project = projects[slug as keyof typeof projects];
  const t = project?.[language];
  if (!t) return <main className="service-page"><a className="brand" href="/">yourmind<span className="brand-dot">.</span></a><h1>404</h1><a href="/">Back to homepage →</a></main>;
  return <main className="service-page project-page" lang={language}>
    <header className="service-header"><a className="brand" href="/">yourmind<span className="brand-dot">.</span></a><nav><a href="/#work">{t.back}</a><button className="language-toggle" aria-label={t.toggle} onClick={() => setLanguage(language === "sv" ? "en" : "sv")}><span className={language === "sv" ? "language-active" : ""}>SV</span><span>/</span><span className={language === "en" ? "language-active" : ""}>EN</span></button></nav></header>
    <section className="service-hero section-pad"><p className="eyebrow">{t.category}</p><h1>{t.title}</h1><p className="service-intro">{t.intro}</p><a className="text-link" href="/#work">← {t.back}</a></section>
    <section className="service-detail section-pad"><div><p className="section-kicker">{t.contextLabel}</p><h2>{t.contextTitle}</h2></div><div><p>{t.context}</p><h3>{t.focusLabel}</h3><h2 className="project-subheading">{t.focusTitle}</h2><p>{t.focus}</p><ul>{t.items.map(item => <li key={item}>{item}</li>)}</ul></div></section>
    <section className="service-outcome section-pad"><p className="section-kicker">{t.statusLabel}</p><h2>{t.status}</h2><p className="project-note">{t.note}</p><a className="button button-dark" href="/#contact">{t.contact} <span className="arrow">↗</span></a></section>
    <footer className="site-footer"><a className="brand" href="/">yourmind<span className="brand-dot">.</span></a><span>© {new Date().getFullYear()} Yourmind AB</span><a href="/#top">{language === "sv" ? "Till toppen ↑" : "Back to top ↑"}</a></footer>
  </main>;
}
