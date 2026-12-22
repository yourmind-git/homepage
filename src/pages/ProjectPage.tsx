import type { Dispatch, SetStateAction } from "react";

type Language = "sv" | "en";
type Props = { slug: string; language: Language; setLanguage: Dispatch<SetStateAction<Language>> };

const projects = {
  "pharmacy-garden": {
    sv: {
      category: "HÄLSA · DIGITAL HANDEL · MARKNADSETABLERING",
      title: "Pharmacy.Garden",
      intro: "Från ett etablerat svenskt varumärke inom växtbaserat välmående till att utforska en lokaliserad digital närvaro på en ny marknad.",
      client: "Pharmacy.Garden",
      scope: "Marknadsinträde · Digital handel · Kundresa",
      status: "Marknadsinitiativ / testfas",
      challengeTitle: "Ett starkt varumärkeskoncept behöver översättas till en lokal kundupplevelse.",
      challenge: "Pharmacy.Garden förenar botanisk tradition och modern vetenskap i produkter för växtbaserat välmående. Nästa utmaning var att undersöka hur varumärket och erbjudandet kunde göras relevanta och tillgängliga på en ny marknad – med lokala förutsättningar för språk, handel, betalning och leverans.",
      opportunityTitle: "Bygga en konkret väg från intresse till beställning.",
      opportunity: "Ett marknadsinträde handlar om mer än att översätta en webbplats. Kundresan, produktinformationen, betalningsflödet, leveransen och den lokala operativa modellen behöver fungera tillsammans. Initiativet fokuserade därför på att göra dessa delar möjliga att testa och utvärdera.",
      roleTitle: "Yourminds roll",
      role: "Yourmind har drivit arbetet med att utforska och forma en lokaliserad digital handelsmodell, med fokus på kundupplevelse, e-handelsflöde och förutsättningar för lokal marknadsnärvaro.",
      solutionTitle: "Vad arbetet omfattade",
      items: [
        ["Lokaliserad digital upplevelse", "Struktur och produktpresentation anpassade för den tänkta marknaden."],
        ["E-handel och transaktion", "Utforskning av flöden för betalning, beställning och leverans."],
        ["Lokal operativ modell", "Kartläggning av partner- och fulfillmentbehov för att kunna hantera kundorder lokalt."],
        ["Marknadsaktivering", "Digital marknadsföring och kundanskaffning formulerade som hypoteser att testa och lära av."]
      ],
      outcomesTitle: "Vad initiativet har skapat förutsättningar för",
      outcomes: "Arbetet har konkretiserat de delar som behöver samverka för att testa ett nytt marknadsupplägg: digital kundupplevelse, handel, leverans och lokal operativ förmåga. Det ger en tydligare grund för att samla lärdomar från verkliga kundflöden och fatta beslut om nästa steg.",
      statusTitle: "Status och nästa steg",
      statusText: "Detta ska beskrivas som ett marknadsinträdesinitiativ och en testbar modell – inte som bevisad kommersiell framgång. Nästa steg är att utvärdera kundrespons och operativ funktion i praktiken.",
      note: "Inga försäljningssiffror, konverteringsnivåer eller kommersiella effekter anges här.",
      back: "Till utvalda projekt", contact: "Prata med oss om ett liknande initiativ", toggle: "Byt språk"
    },
    en: {
      category: "HEALTH · DIGITAL COMMERCE · MARKET ENTRY",
      title: "Pharmacy.Garden",
      intro: "Taking an established Swedish botanical wellbeing brand towards a localised digital presence in a new market.",
      client: "Pharmacy.Garden",
      scope: "Market entry · Digital commerce · Customer journey",
      status: "Market initiative / test phase",
      challengeTitle: "An established brand concept needs to become a relevant local customer experience.",
      challenge: "Pharmacy.Garden brings botanical tradition and modern science together in products for plant-based wellbeing. The next challenge was to explore how the brand and its offer could become relevant and accessible in a new market, taking local language, commerce, payment and delivery conditions into account.",
      opportunityTitle: "Creating a practical path from interest to order.",
      opportunity: "Entering a market requires more than translating a website. The customer journey, product information, payment flow, delivery and local operating model need to work together. The initiative therefore focused on making these elements testable and assessable.",
      roleTitle: "Yourmind's role",
      role: "Yourmind has led the exploration and shaping of a localised digital commerce model, focusing on customer experience, e-commerce flows and the requirements for local market presence.",
      solutionTitle: "What the work covered",
      items: [
        ["Localised digital experience", "Structure and product presentation adapted for the intended market."],
        ["E-commerce and transactions", "Exploration of payment, ordering and delivery flows."],
        ["Local operating model", "Mapping partner and fulfilment needs for handling customer orders locally."],
        ["Market activation", "Digital marketing and customer acquisition framed as hypotheses to test and learn from."]
      ],
      outcomesTitle: "What the initiative has made possible",
      outcomes: "The work has clarified the elements that need to operate together to test a new market approach: digital customer experience, commerce, delivery and local operational capability. This creates a clearer foundation for learning from real customer journeys and deciding what to do next.",
      statusTitle: "Status and next step",
      statusText: "This should be understood as a market-entry initiative and a testable model, not as proven commercial success. The next step is to evaluate customer response and operational performance in practice.",
      note: "No sales figures, conversion rates or commercial impact are claimed here.",
      back: "Back to selected work", contact: "Discuss a similar initiative", toggle: "Change language"
    }
  },
  eugenia: {
    sv: {
      category: "FASTIGHET · PROPTECH · BESLUTSSTÖD",
      title: "Eugenia",
      intro: "Ett intelligenslager för fastighetsförvaltning som omvandlar befintlig information till tydligare underlag för prioritering, planering och beslut.",
      client: "Eugenia / fastighetsinitiativ",
      scope: "Discovery · Lösningsarkitektur · Proof of concept",
      status: "Proof of concept utvecklat",
      challengeTitle: "Fastighetsinformation finns – men är svår att omsätta i samordnade beslut.",
      challenge: "Fastighetsorganisationer arbetar ofta med information som är utspridd över underhållsrapporter, dokument och befintliga system. Att skapa en samlad bild av behov, prioriteringar, planering och kostnader kräver manuellt arbete och samordning. Samtidigt är det sällan önskvärt att ersätta de system som redan används.",
      opportunityTitle: "Ett intelligenslager ovanpå befintliga system.",
      opportunity: "Eugenia utforskar hur AI-baserad informationsbearbetning kan hjälpa team att gå från ostrukturerat underlag till identifierade behov, prioriterade åtgärder och mer användbara planeringsunderlag – utan att göra ett systembyte till förutsättning.",
      roleTitle: "Yourminds roll",
      role: "Yourmind har bidragit med discovery, lösningsarkitektur och produktutveckling för ett proof of concept. Arbetet har fokuserat på att omsätta konceptet i konkreta arbetsflöden och undersöka hur information kan struktureras och användas som beslutsstöd.",
      solutionTitle: "Vad proof of concept omfattar",
      items: [
        ["Tolka underhållsinformation", "Bearbeta och strukturera information från underhållsrapporter och dokument."],
        ["Identifiera behov", "Synliggöra möjliga underhållsåtgärder utifrån det tillgängliga underlaget."],
        ["Prioritera och planera", "Utforska prioritering, veckoplanering och budgetberäkningar."],
        ["Skapa arbetsunderlag", "Ta fram Excel- och rapportunderlag för vidare uppföljning."],
        ["Undersöka integrationer", "Analysera möjliga kopplingar till befintliga fastighets-, ärende- och kalendersystem."]
      ],
      outcomesTitle: "Vad som har uppnåtts",
      outcomes: "Ett proof of concept har utvecklats för att konkretisera konceptet och demonstrera centrala informations- och planeringsflöden. Det ger en grund för fortsatt validering med relevanta data, användare och verkliga processer.",
      statusTitle: "Status och nästa steg",
      statusText: "Nästa steg är att testa lösningen mot relevanta fastighetsdata och verkliga arbetssätt, och därefter utvärdera användbarhet, datakvalitet och integrationsbehov.",
      note: "Detta är ett proof of concept. Ingen produktionssättning, uppmätt tidsbesparing eller annan kvantifierad effekt anges.",
      back: "Till utvalda projekt", contact: "Prata med oss om ett liknande initiativ", toggle: "Byt språk"
    },
    en: {
      category: "REAL ESTATE · PROPTECH · DECISION SUPPORT",
      title: "Eugenia",
      intro: "An intelligence layer for property operations, turning existing information into a clearer basis for prioritisation, planning and decisions.",
      client: "Eugenia / property initiative",
      scope: "Discovery · Solution architecture · Proof of concept",
      status: "Proof of concept developed",
      challengeTitle: "Property information exists – but is difficult to turn into coordinated decisions.",
      challenge: "Property organisations often work with information spread across maintenance reports, documents and existing systems. Creating a coherent view of needs, priorities, plans and costs requires manual work and coordination. At the same time, replacing the systems already in use is rarely desirable.",
      opportunityTitle: "An intelligence layer across existing systems.",
      opportunity: "Eugenia explores how AI-based information processing can help teams move from unstructured source material to identified needs, prioritised actions and more useful planning inputs – without making system replacement a prerequisite.",
      roleTitle: "Yourmind's role",
      role: "Yourmind has contributed discovery, solution architecture and product development for a proof of concept. The work has focused on translating the concept into practical workflows and exploring how information can be structured and used to support decisions.",
      solutionTitle: "What the proof of concept covers",
      items: [
        ["Interpret maintenance information", "Process and structure information from maintenance reports and documents."],
        ["Identify needs", "Surface potential maintenance actions from the available source material."],
        ["Prioritise and plan", "Explore prioritisation, weekly planning and budget calculations."],
        ["Create working outputs", "Prepare Excel and reporting outputs for further follow-up."],
        ["Explore integrations", "Assess potential connections to existing property, work-order and calendar systems."]
      ],
      outcomesTitle: "What has been achieved",
      outcomes: "A proof of concept has been developed to make the concept tangible and demonstrate key information and planning workflows. It provides a foundation for further validation with relevant data, users and real operating processes.",
      statusTitle: "Status and next step",
      statusText: "The next step is to test the solution against relevant property data and real working practices, then evaluate usability, data quality and integration requirements.",
      note: "This is a proof of concept. No production deployment, measured time savings or other quantified impact is claimed.",
      back: "Back to selected work", contact: "Discuss a similar initiative", toggle: "Change language"
    }
  }
} as const;

export default function ProjectPage({ slug, language, setLanguage }: Props) {
  const project = projects[slug as keyof typeof projects];
  const t = project?.[language];
  if (!t) return <main className="service-page"><a className="brand" href="/">yourmind<span className="brand-dot">.</span></a><h1>404</h1><a href="/">Back to homepage →</a></main>;
  return <main className="fy-case-detail" lang={language}>
    <section className="fy-subhero">
      <span className="fy-pill">CASE STUDY · {t.category}</span>
      <h1>{t.title}</h1>
      <p>{t.intro}</p>
      <button className="fy-text-link" onClick={() => setLanguage(language === "sv" ? "en" : "sv")}>{language === "sv" ? "English" : "Svenska"} ↗</button>
    </section>
    <section className="fy-section fy-case-facts">
      <article><small>{language === "sv" ? "KUND / INITIATIV" : "CLIENT / INITIATIVE"}</small><strong>{t.client}</strong></article>
      <article><small>{language === "sv" ? "OMFATTNING" : "SCOPE"}</small><strong>{t.scope}</strong></article>
      <article><small>{language === "sv" ? "STATUS" : "STATUS"}</small><strong>{t.status}</strong></article>
      <article><small>{language === "sv" ? "NÄSTA STEG" : "NEXT STEP"}</small><strong>{language === "sv" ? "Validering och fortsatt utveckling" : "Validation and further development"}</strong></article>
    </section>
    <section className="fy-section">
      <h2>{t.challengeTitle}</h2>
      <p className="fy-section-lead">{t.challenge}</p>
      <div className="fy-case-next"><small>{language === "sv" ? "MÖJLIGHETEN" : "THE OPPORTUNITY"}</small><h3>{t.opportunityTitle}</h3><p>{t.opportunity}</p></div>
    </section>
    <section className="fy-section fy-approach">
      <h2>{t.roleTitle}</h2>
      <p className="fy-section-lead">{t.role}</p>
      <h2>{t.solutionTitle}</h2>
      <div className="fy-steps">{t.items.map(([heading, description], i) => <article key={heading}><b>0{i+1}</b><h3>{heading}</h3><p>{description}</p></article>)}</div>
    </section>
    <section className="fy-section fy-results">
      <span className="fy-pill">{t.outcomesTitle}</span>
      <h2>{t.outcomes}</h2>
      <div className="fy-case-next"><small>{t.statusTitle}</small><p>{t.statusText}</p><p>{t.note}</p>
      {slug === "pharmacy-garden" ? <a className="fy-text-link" href="https://bd.pharmacy.garden/" target="_blank" rel="noopener noreferrer">{language === "sv" ? "Besök Pharmacy.Garden Bangladesh" : "Visit Pharmacy.Garden Bangladesh"} ↗</a> : null}
      </div>
      <a className="fy-button fy-button-primary" href="/contact">{t.contact} ↗</a>
      <a className="fy-text-link" href="/#results">← {t.back}</a>
    </section>
  </main>;
}
