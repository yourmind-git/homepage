import { useEffect, useState } from "react";
import ServicePage from "./pages/ServicePage";
import ProjectPage from "./pages/ProjectPage";
import "./figma.css";

type Language = "en" | "sv";
const A = "https://www.figma.com/api/mcp/asset/abf40921-c010-4576-8733-d20f8bba7663";
const assets = {
  hero: A + "/2abb3b40f3153295.png",
  photo1: A + "/6b4de0cfcbfba077.png",
  photo2: A + "/49eb40c4dc8da7f7.png",
  photo3: A + "/8178b4c863e4c55a.png",
  david: A + "/5ec01e8b4593d0f6.png",
  cta: A + "/e787a515ef33846f.png",
  lattice: A + "/58a008f5cfa8025d.svg",
  wallenstam: A + "/3e67f35a50111282.svg",
  solidx: A + "/38c84686551d551e.svg",
  pharmacy: A + "/caed186f77e3162f.svg"
};
const copy = {
 en: {
  nav:["Offers","Results","Our approach","About","FAQ"], cta:"Book a 30-min call",
  pill:"AI implementation partner · Sweden", hero:"Practical AI That Pays Off in Weeks",
  intro:"Yourmind designs and delivers AI assistants and automations that remove manual work from your operations. Fixed scope, fixed price and measurable results within weeks.",
  secondary:"Explore starter offers", quote:"Swedish business understanding, global capability.", quoteBy:"YOURMIND × SOLIDX VENTURE STUDIO",
  proof:[["61%","faster consultant matching than manual processes","Solid Match · Solidx AB"],["3 weeks","from concept to a working AI platform","Eugenia · Wallenstam"],["5 weeks","from kick-off to a market decision","Pharmacy.Garden"]],
  trusted:"TRUSTED BY TEAMS AT", starter:"Starter offers", startTitle:"Start small. See value fast.",
  startText:"Choose one time-consuming process. We apply AI to it using the systems you already have, and deliver a working solution at a fixed scope and price.",
  quick:[
   ["AI ASSISTANT","Your expertise, on demand","An AI assistant built on your documents and know-how. It answers clients and colleagues the way your most experienced expert would.","A working assistant with integrated chat, a project dashboard and role-based access.","From 3 weeks","AI support for property owners (in progress)"],
   ["DOCUMENT AUTOMATION","Automated paperwork","AI reads invoices, contracts and forms, extracts the key data and routes it to the right system.","A working workflow on your own documents, with the time saved measured each month.","From 2 weeks","Invoice automation (in progress)"],
   ["AI QUICK SCAN","Your best AI opportunity","A focused workshop and short report. We map your most time-consuming tasks and identify where AI will add value first.","Three prioritised opportunities, estimated time savings for each and a fixed quote for the first build.","1 week","Fixed price [confirm with David]"]
  ],
  services:"Services", servicesTitle:"Ready to scale?", servicesIntro:"Practical support to move from opportunity to implementation.",
  serviceCards:[["AI pilots","Test a focused use case, validate the value and build a working solution."],["Website growth","Build a stronger digital presence that supports your business goals."],["Market tests","Explore a market, test assumptions and make a confident next decision."]],
  work:"Results", workTitle:"Work that moves business forward.", workIntro:"Explore how we connect business understanding, technology and delivery to create practical outcomes.",
  cases:[["Solid Match","AI-powered matching of business needs to relevant expertise. Connecting organisations with the capabilities they need.","61% faster consultant matching"],["Eugenia","An intelligence layer that helps property teams turn existing information into clearer maintenance priorities and decisions.","Property intelligence"],["Pharmacy.Garden","A digital market-entry initiative connecting botanical tradition, customer experience and local commerce.","Market validation"]],
  approach:"Our approach", approachTitle:"From first question to lasting value.", steps:[["Understand","We learn about your business, challenge and desired outcome."],["Connect","We bring together the right people, expertise and technology."],["Build","We turn the opportunity into a working solution."],["Validate","We test in real conditions and learn from evidence."],["Grow","We improve what works and build towards lasting impact."]],
  faq:"Frequently asked questions", faqs:[["How quickly can we get started?","Most focused starter offers can begin within a short planning period. The delivery timeline depends on scope and access to the required information."],["Do we need to replace our existing systems?","No. We aim to work with the systems and workflows you already use."],["How do you price projects?","We define scope and deliverables up front. Starter offers are designed around a clear scope and price."],["Who will work with us?","A senior project lead stays accountable and brings in vetted specialists when needed."],["Can you work with our internal team?","Yes. We work alongside your people and transfer knowledge as we go."],["Do you only work with AI?","No. We start with the business need and use the most appropriate technology."],["Can we start with a small pilot?","Yes. A focused pilot is often the best way to validate an opportunity."],["Where are you based?","Yourmind is based in Sweden and works with a wider network of global capabilities."]],
  about:"About", aboutTitle:"A focused team with a broad network.", aboutText:"Yourmind brings Swedish business understanding together with a global network of specialists. One accountable partner, a team shaped around your needs and a practical focus on outcomes.",
  principles:[["One accountable partner","A senior project lead stays close from first conversation to delivery."],["Start small. Prove value.","We make opportunities tangible before scaling what works."],["Global reach","We connect the right expertise across borders and disciplines."]],
  closing:"Let's Find Your First AI Win", closingText:"Choose one process. Find the opportunity. Build something that makes a difference.", contact:"Book a 30-min call",
  footer:"Practical AI. Real business value.", links:["Offers","Results","Our approach","About","FAQ","Contact"]
 },
 sv: {
  nav:["Erbjudanden","Resultat","Vårt arbetssätt","Om oss","FAQ"], cta:"Boka ett 30-minuterssamtal",
  pill:"Partner för AI-implementering · Sverige", hero:"Praktisk AI som skapar värde på några veckor",
  intro:"Yourmind utformar och levererar AI-assistenter och automatiseringar som minskar manuellt arbete i verksamheten. Tydlig omfattning, fast pris och mätbara resultat inom några veckor.",
  secondary:"Utforska våra starternbjudanden", quote:"Svensk affärsförståelse, global kapacitet.", quoteBy:"YOURMIND × SOLIDX VENTURE STUDIO",
  proof:[["61 %","snabbare konsultmatchning än manuella processer","Solid Match · Solidx AB"],["3 veckor","från koncept till fungerande AI-plattform","Eugenia · Wallenstam"],["5 veckor","från uppstart till marknadsbeslut","Pharmacy.Garden"]],
  trusted:"BETRODDA AV TEAM HOS", starter:"Starternbjudanden", startTitle:"Börja smått. Se värdet snabbt.",
  startText:"Välj en tidskrävande process. Vi tillämpar AI med hjälp av de system ni redan har och levererar en fungerande lösning med tydlig omfattning och fast pris.",
  quick:[
   ["AI-ASSISTENT","Er expertis, alltid tillgänglig","En AI-assistent som bygger på era dokument och er kunskap. Den svarar kunder och kollegor på samma sätt som er mest erfarna expert skulle göra.","En fungerande assistent med integrerad chatt, projektöversikt och rollbaserad åtkomst.","Från 3 veckor","AI-stöd för fastighetsägare (pågående)"],
   ["DOKUMENTAUTOMATISERING","Automatiserad dokumenthantering","AI läser fakturor, avtal och formulär, extraherar viktiga uppgifter och skickar dem vidare till rätt system.","Ett fungerande arbetsflöde för era egna dokument, där tidsbesparingen mäts varje månad.","Från 2 veckor","Automatisering av fakturor (pågående)"],
   ["AI QUICK SCAN","Er bästa AI-möjlighet","En fokuserad workshop och en kort rapport. Vi kartlägger era mest tidskrävande uppgifter och identifierar var AI skapar värde först.","Tre prioriterade möjligheter, uppskattad tidsbesparing för varje och en fast offert för den första lösningen.","1 vecka","Fast pris [bekräftas med David]"]
  ],
  services:"Tjänster", servicesTitle:"Redo att växa?", servicesIntro:"Praktiskt stöd för att gå från möjlighet till genomförande.",
  serviceCards:[["AI-piloter","Testa ett avgränsat användningsfall, validera värdet och bygg en fungerande lösning."],["Webbplatstillväxt","Bygg en starkare digital närvaro som stödjer verksamhetens mål."],["Marknadstester","Utforska en marknad, testa antaganden och fatta nästa beslut med större trygghet."]],
  work:"Resultat", workTitle:"Arbete som för verksamheten framåt.", workIntro:"Se hur vi förenar affärsförståelse, teknik och genomförande för att skapa konkreta resultat.",
  cases:[["Solid Match","AI-driven matchning av verksamhetsbehov med relevant expertis. Kopplar organisationer till den kompetens de behöver.","61 % snabbare konsultmatchning"],["Eugenia","Ett intelligenslager som hjälper fastighetsteam att omvandla befintlig information till tydligare underhållsprioriteringar och beslut.","Fastighetsintelligens"],["Pharmacy.Garden","Ett digitalt marknadsinträdesinitiativ som förenar botanisk tradition, kundupplevelse och lokal handel.","Marknadsvalidering"]],
  approach:"Vårt arbetssätt", approachTitle:"Från första fråga till långsiktigt värde.", steps:[["Förstå","Vi lär känna verksamheten, utmaningen och det önskade resultatet."],["Koppla samman","Vi samlar rätt människor, kompetens och teknik."],["Bygga","Vi omvandlar möjligheten till en fungerande lösning."],["Validera","Vi testar i verkliga förhållanden och lär av resultaten."],["Utveckla","Vi förbättrar det som fungerar och bygger för långsiktig effekt."]],
  faq:"Vanliga frågor", faqs:[["Hur snabbt kan vi komma igång?","De flesta avgränsade starternbjudanden kan starta efter en kort planeringsperiod. Tidsplanen beror på omfattning och tillgång till relevant information."],["Behöver vi byta ut våra befintliga system?","Nej. Vi strävar efter att arbeta med de system och arbetsflöden ni redan använder."],["Hur prissätter ni projekt?","Vi definierar omfattning och leveranser i förväg. Våra starternbjudanden bygger på tydlig omfattning och pris."],["Vilka kommer att arbeta med oss?","En senior projektledare har helhetsansvar och tar in kvalitetssäkrade specialister vid behov."],["Kan ni arbeta tillsammans med vårt team?","Ja. Vi arbetar tillsammans med era medarbetare och delar kunskap längs vägen."],["Arbetar ni enbart med AI?","Nej. Vi börjar med verksamhetens behov och använder den teknik som passar bäst."],["Kan vi börja med en mindre pilot?","Ja. En avgränsad pilot är ofta det bästa sättet att validera en möjlighet."],["Var finns ni?","Yourmind finns i Sverige och arbetar med ett bredare nätverk av global kompetens."]],
  about:"Om oss", aboutTitle:"Ett fokuserat team med ett brett nätverk.", aboutText:"Yourmind förenar svensk affärsförståelse med ett globalt nätverk av specialister. En ansvarig partner, ett team format efter era behov och ett praktiskt fokus på resultat.",
  principles:[["En ansvarig partner","En senior projektledare följer arbetet från första samtal till leverans."],["Börja smått. Bevisa värdet.","Vi gör möjligheter konkreta innan vi skalar det som fungerar."],["Global räckvidd","Vi kopplar samman rätt kompetens över gränser och discipliner."]],
  closing:"Låt oss hitta er första AI-möjlighet", closingText:"Välj en process. Hitta möjligheten. Bygg något som gör skillnad.", contact:"Boka ett 30-minuterssamtal",
  footer:"Praktisk AI. Verkligt affärsvärde.", links:["Erbjudanden","Resultat","Vårt arbetssätt","Om oss","FAQ","Kontakt"]
 }
} as const;

function Header({lang,setLang}:{lang:Language;setLang:(l:Language)=>void}){
 const t=copy[lang];
 return <header className="fy-header"><a className="fy-logo" href="/">yourmind</a><nav>{t.nav.map((n,i)=><a key={n} href={["/offers","/results","/#approach","/#about","/#faq"][i]}>{n}</a>)}<button className="fy-lang" onClick={()=>setLang(lang==="en"?"sv":"en")}>{lang==="en"?"SV":"EN"}</button><a className="fy-button fy-button-primary" href="/contact">{t.cta}</a></nav><button className="fy-mobile-lang" onClick={()=>setLang(lang==="en"?"sv":"en")}>{lang==="en"?"SV":"EN"}</button></header>
}
function Home({lang}:{lang:Language}){
 const t=copy[lang];
 return <><section className="fy-hero" id="top"><img className="fy-lattice" src={assets.lattice}/><div className="fy-hero-grid"><div className="fy-hero-copy"><span className="fy-pill">{t.pill}</span><h1>{t.hero}</h1><p className="fy-lead">{t.intro}</p><div className="fy-actions"><a className="fy-button fy-button-primary" href="/contact">{t.cta}</a><a className="fy-button fy-button-secondary" href="#offers">{t.secondary}</a></div></div><div className="fy-hero-photo"><img src={assets.hero} alt="Team collaboration in a modern workspace"/><div className="fy-glass"><strong>{t.quote}</strong><small>{t.quoteBy}</small></div></div></div><div className="fy-stats">{t.proof.map(([n,d,s])=><article key={n}><i/><strong>{n}</strong><p>{d}</p><small>{s}</small></article>)}</div></section>
 <section className="fy-trust"><p>{t.trusted}</p><div><img src={assets.wallenstam} alt="Wallenstam"/><img src={assets.solidx} alt="Solidx"/><img src={assets.pharmacy} alt="Pharmacy.Garden"/></div></section>
 <section className="fy-section fy-offers" id="offers"><span className="fy-pill">{t.starter}</span><h2>{t.startTitle}</h2><p className="fy-section-lead">{t.startText}</p><div className="fy-card-grid">{t.quick.map((c,i)=><article className="fy-card" key={c[0]}><span className="fy-icon">{["✳","▤","⌕"][i]}</span><small className="fy-label">{c[0]}</small><h3>{c[1]}</h3><p>{c[2]}</p><hr/><small className="fy-label">YOU GET</small><p className="fy-card-detail">{c[3]}</p><small className="fy-label">TIME</small><p className="fy-card-detail">{c[4]}</p><small className="fy-label">{i===2?"PRICE":"EXAMPLE"}</small><p className="fy-card-detail">{c[5]}</p><a href="/contact" className="fy-text-link">Learn more →</a></article>)}</div></section>
 <section className="fy-services" id="services"><div className="fy-section"><span className="fy-pill">{t.services}</span><h2>{t.servicesTitle}</h2><p className="fy-section-lead">{t.servicesIntro}</p><div className="fy-service-grid">{t.serviceCards.map((c,i)=><article key={c[0]}><img src={[assets.photo1,assets.photo2,assets.photo3][i]} alt=""/><div><small className="fy-label">{t.services}</small><h3>{c[0]}</h3><p>{c[1]}</p><a className="fy-text-link" href="/offers">Learn more →</a></div></article>)}</div></div></section>
 <section className="fy-section fy-results" id="results"><span className="fy-pill">{t.work}</span><h2>{t.workTitle}</h2><p className="fy-section-lead">{t.workIntro}</p><div className="fy-case-grid">{t.cases.map((c,i)=><article key={c[0]}><div className="fy-case-visual"><span>0{i+1}</span><b>{c[0]}</b></div><small className="fy-label">{c[2]}</small><h3>{c[0]}</h3><p>{c[1]}</p><a className="fy-text-link" href={"/case-studies/"+["solid-match","eugenia","pharmacy-garden"][i]}>Read the case study →</a></article>)}</div></section>
 <section className="fy-approach" id="approach"><div className="fy-section"><span className="fy-pill">{t.approach}</span><h2>{t.approachTitle}</h2><div className="fy-steps">{t.steps.map((s,i)=><article key={s[0]}><b>0{i+1}</b><h3>{s[0]}</h3><p>{s[1]}</p></article>)}</div></div></section>
 <section className="fy-faq" id="faq"><div className="fy-section fy-faq-layout"><div><span className="fy-pill">{t.faq}</span><h2>{t.faq}</h2><p>{t.aboutText}</p><a className="fy-button fy-button-primary" href="/contact">{t.cta}</a></div><div>{t.faqs.map((f,i)=><details key={f[0]}><summary>{f[0]}<span>+</span></summary><p>{f[1]}</p></details>)}</div></div></section>
 <section className="fy-about" id="about"><div className="fy-section fy-about-grid"><img src={assets.david} alt="David Nayeem"/><div><span className="fy-pill">{t.about}</span><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><div className="fy-principles">{t.principles.map(p=><article key={p[0]}><h3>{p[0]}</h3><p>{p[1]}</p></article>)}</div></div></div></section>
 <section className="fy-cta"><img src={assets.cta} alt=""/><div><h2>{t.closing}</h2><p>{t.closingText}</p><a className="fy-button fy-button-primary" href="/contact">{t.contact}</a></div></section>
 <Footer lang={lang}/></>
}
function Footer({lang}:{lang:Language}){const t=copy[lang];return <footer className="fy-footer"><a className="fy-logo" href="/">yourmind</a><p>{t.footer}</p><nav><a href="/offers">{t.nav[0]}</a><a href="/results">{t.nav[1]}</a><a href="/#approach">{t.nav[2]}</a><a href="/#about">{t.nav[3]}</a><a href="/#faq">{t.nav[4]}</a><a href="/contact">{lang==="en"?"Contact":"Kontakt"}</a></nav><small>© {new Date().getFullYear()} Yourmind AB</small></footer>}
function ContentPage({path,lang}:{path:string;lang:Language}){
 const t=copy[lang];
 const title=path==="/offers"?t.startTitle:path==="/results"?t.workTitle:path==="/contact"?(lang==="en"?"Contact":"Kontakt"):path==="/faq"?t.faq:path==="/about"?t.aboutTitle:t.approachTitle;
 const intro=path==="/offers"?t.startText:path==="/results"?t.workIntro:path==="/contact"?t.closingText:t.aboutText;
 return <><section className="fy-subhero"><span className="fy-pill">{path.replace("/","").replace("-"," ").toUpperCase()}</span><h1>{title}</h1><p>{intro}</p><a className="fy-button fy-button-primary" href="/#offers">{lang==="en"?"Explore the homepage":"Utforska startsidan"}</a></section>{path==="/contact"?<section className="fy-section fy-contact"><h2>{t.closing}</h2><p>{t.closingText}</p><p>Contact details will be confirmed before launch.</p></section>:<HomeSections path={path} lang={lang}/>}<Footer lang={lang}/></>
}
function HomeSections({path,lang}:{path:string;lang:Language}){
 const t=copy[lang];
 if(path==="/offers") return <section className="fy-section"><div className="fy-card-grid">{t.quick.map(c=><article className="fy-card" key={c[0]}><small className="fy-label">{c[0]}</small><h3>{c[1]}</h3><p>{c[2]}</p><p>{c[3]}</p><p>{c[4]}</p></article>)}</div></section>;
 if(path==="/results") return <section className="fy-section"><div className="fy-case-grid">{t.cases.map((c,i)=><article key={c[0]}><h3>{c[0]}</h3><p>{c[1]}</p><a className="fy-text-link" href={"/case-studies/"+["solid-match","eugenia","pharmacy-garden"][i]}>Read the case study →</a></article>)}</div></section>;
 if(path==="/faq") return <section className="fy-section">{t.faqs.map(f=><details key={f[0]}><summary>{f[0]}</summary><p>{f[1]}</p></details>)}</section>;
 return <section className="fy-section"><div className="fy-steps">{t.steps.map(s=><article key={s[0]}><h3>{s[0]}</h3><p>{s[1]}</p></article>)}</div></section>;
}
export default function App(){
 const [lang,setLang]=useState<Language>(()=>localStorage.getItem("yourmind-language")==="en"?"en":"sv");
 useEffect(()=>{localStorage.setItem("yourmind-language",lang);document.documentElement.lang=lang;const desc=document.querySelector('meta[name="description"]');if(desc)desc.setAttribute("content",copy[lang].intro);},[lang]);
 const path=window.location.pathname.replace(/\/$/,"")||"/";
 const sm=path.match(/^\/services\/([^/]+)$/);if(sm)return <ServicePage slug={sm[1]} language={lang} setLanguage={setLang}/>;
function SolidMatchPage({lang}:{lang:Language}){
 const en=lang==="en";
 return <main className="fy-subhero"><span className="fy-pill">CASE STUDY · SOLID MATCH</span><h1>Solid Match</h1><p>{en?"AI-powered matching of business needs to relevant expertise. Connecting organisations with the capabilities they need.":"AI-driven matchning av verksamhetsbehov med relevant expertis. Kopplar organisationer till den kompetens de behöver."}</p><div className="fy-case-grid"><article><h3>{en?"The challenge":"Utmaningen"}</h3><p>{en?"Help organisations identify relevant expertise from a large and changing pool of consultants and assignments.":"Hjälpa organisationer att identifiera relevant kompetens i en stor och föränderlig pool av konsulter och uppdrag."}</p></article><article><h3>{en?"The approach":"Arbetssättet"}</h3><p>{en?"A matching workflow combining structured rules, semantic representations and AI-assisted relevance assessment.":"Ett matchningsflöde som kombinerar strukturerade regler, semantiska representationer och AI-baserad relevansbedömning."}</p></article><article><h3>{en?"The outcome":"Resultatet"}</h3><p>{en?"A focused product direction for connecting business needs with relevant expertise. Performance claims and measured impact require separate validation.":"En fokuserad produktriktning för att koppla verksamhetsbehov till relevant kompetens. Påståenden om prestanda och uppmätt effekt behöver separat validering."}</p></article></div></main>;
}

 const pm=path.match(/^\/(?:projects|case-studies)\/([^/]+)$/);if(pm){if(pm[1]==="solid-match")return <><Header lang={lang} setLang={setLang}/><SolidMatchPage lang={lang}/><Footer lang={lang}/></>;return <><Header lang={lang} setLang={setLang}/><ProjectPage slug={pm[1]} language={lang} setLanguage={setLang}/></>; }
 if(path!=="/")return <><Header lang={lang} setLang={setLang}/><ContentPage path={path} lang={lang}/></>;
 return <><Header lang={lang} setLang={setLang}/><Home lang={lang}/></>;
}
