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
      focus: "Yourminds arbete har fokuserat på att utforska en lokaliserad digital handelsmodell för Bangladesh – med kundupplevelse, e-handelsflöde och lokal operativ förmåga som centrala delar.",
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
      focus: "Yourmind's work has focused on exploring a localised digital commerce model for Bangladesh — with customer experience, e-commerce flows and local operational capability as central considerations.",
      items: ["Localised e-commerce experience and product presentation.", "Exploration of payment, ordering and delivery flows.", "Partner and fulfilment model for local market presence.", "Digital marketing and customer acquisition as testable hypotheses."],
      statusLabel: "What the initiative is designed to enable",
      status: "A clearer foundation for testing a new market approach, learning from real customer journeys and making informed decisions about the next step.",
      note: "This describes a market-entry initiative and its areas of focus. No sales results or commercial impact are claimed here.",
      back: "Back to selected work", contact: "Discuss a similar initiative", toggle: "Change language"
    }
  },
  eugenia: {
    sv: {
      category: "FASTIGHET · PLANERING · BESLUTSSTÖD",
      title: "Eugenia",
      intro: "Ett koncept för smartare underhållsplanering – där fastighetsinformation kan bli ett tydligare underlag för prioritering, planering och beslut.",
      contextLabel: "Utgångspunkt",
      contextTitle: "Mycket information. Många beslut att samordna.",
      context: "Fastighetsunderhåll bygger ofta på information från rapporter, dokument, system och människors erfarenhet. Utmaningen är att omvandla den informationen till en samlad bild av behov, prioriteringar, tidplaner och budget.",
      focusLabel: "Proof of concept",
      focusTitle: "Från dokument till planeringsunderlag.",
      focus: "Yourmind har arbetat med discovery, lösningsarkitektur och produktutveckling för ett proof of concept som utforskar hur AI-baserad dokumenttolkning kan hjälpa till att identifiera och prioritera underhållsbehov.",
      items: ["Tolka och strukturera information från underhållsrapporter.", "Identifiera och prioritera möjliga underhållsåtgärder.", "Utforska veckoplanering och budgetberäkningar.", "Ta fram Excel- och rapportunderlag för uppföljning.", "Undersöka möjliga kopplingar till kalender- och fastighetssystem."],
      statusLabel: "Status och nästa steg",
      status: "Ett proof of concept och en valideringsinriktning har tagits fram. Nästa steg är att pröva arbetssättet mot historiska rapporter, faktiska arbetsflöden, fastighetsportföljer och användarfeedback.",
      note: "Detta är ett proof of concept. Ingen produktionssättning, uppmätt tidsbesparing eller annan kvantifierad effekt anges.",
      back: "Till utvalda projekt", contact: "Prata med oss om ett liknande initiativ", toggle: "Byt språk"
    },
    en: {
      category: "REAL ESTATE · PLANNING · DECISION SUPPORT",
      title: "Eugenia",
      intro: "A concept for smarter maintenance planning — turning property information into a clearer basis for prioritisation, planning and decisions.",
      contextLabel: "The starting point",
      contextTitle: "A lot of information. Many decisions to coordinate.",
      context: "Property maintenance often relies on information spread across reports, documents, systems and people's experience. The challenge is turning that information into a coherent view of needs, priorities, schedules and budgets.",
      focusLabel: "Proof of concept",
      focusTitle: "From documents to a planning foundation.",
      focus: "Yourmind has worked on discovery, solution architecture and product development for a proof of concept exploring how AI-based document interpretation can help identify and prioritise maintenance needs.",
      items: ["Interpret and structure information from maintenance reports.", "Identify and prioritise potential maintenance actions.", "Explore weekly planning and budget calculations.", "Prepare Excel and reporting outputs for follow-up.", "Investigate possible connections to calendar and property systems."],
      statusLabel: "Status and next step",
      status: "A proof of concept and a validation approach have been developed. The next step is to test the approach against historical reports, real workflows, property portfolios and user feedback.",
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
