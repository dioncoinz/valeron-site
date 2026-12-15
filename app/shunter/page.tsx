import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArrowUpRight from "@/components/ArrowUpRight";
import BuyerFaqs from "@/components/BuyerFaqs";
import styles from "./shunter.module.css";

const title = "Industrial Work Management Software | Shunter | Valeron";
const description = "Explore Shunter, Valeron’s industrial work management platform. Start with an individual module or plan whole-business adoption across multiple modules.";
const demo = "/book-demo?interest=shunter";

export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "/shunter" },
  openGraph: { title, description, url: "/shunter", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Valeron — operational software built around real work" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

const modules = [
  { id: "projects", name: "Projects", status: "In development", benefit: "Clearer ownership. Better project visibility.", text: "For project teams that need coordinated responsibilities, clearer priorities and a better view of progress.", link: demo, cta: "Discuss Projects" },
  { id: "assets-maintenance", name: "Assets & Maintenance", status: "Available for sale and demonstration", benefit: "Put equipment priorities in focus.", text: "Make asset information, maintenance needs and field checks the starting point for better equipment decisions.", link: demo, cta: "Explore Assets & Maintenance" },
  { id: "workforce", name: "Workforce", status: "Demo available · rollout by agreement", benefit: "Match the people to the work.", text: "Focus on who you need, their readiness for the job and the assignments ahead — so resourcing decisions start with the right questions.", link: "/solutions/mining-workforce-management", cta: "Explore Workforce for mining" },
  { id: "inventory-logistics", name: "Inventory & Logistics", status: "Availability by enquiry", benefit: "A clearer picture of what the job needs.", text: "Put parts, stock and logistics requirements in the context of the work, helping your team plan what needs to be where.", link: demo, cta: "Explore Inventory & Logistics" },
  { id: "documents", name: "Documents", status: "Availability by enquiry", benefit: "Useful information, closer to the work.", text: "Give operational documents a clear place in your business, with the people who need them and the responsibilities for maintaining them in focus.", link: demo, cta: "Explore Documents" },
  { id: "operations", name: "Operations", status: "Demo available · rollout by agreement", benefit: "Keep daily work moving.", text: "Bring priorities, resource needs and changing work into one operational conversation, with clearer handovers between planners and supervisors.", link: demo, cta: "Explore Operations" },
] as const;

const faqs = [
  { question: "Can we start with one module?", answer: "Yes. Choose an available module around your most immediate need, then add modules as your business is ready. You do not need to commit to a whole-business rollout to get started." },
  { question: "Can Shunter support a whole-business rollout?", answer: "Yes. Plan the combination of modules around how work moves across your business, then agree a rollout in manageable stages. Timing depends on the modules available and your team's priorities." },
  { question: "Which modules can we adopt today?", answer: "Assets & Maintenance is available for sale and demonstration. Workforce and Operations are available for demonstrations, with rollout agreed for your needs. Projects is in development. Ask Valeron about availability for Inventory & Logistics and Documents. We will confirm the features, dependencies and any additional work before you commit." },
  { question: "Is maintenance a separate module?", answer: "Maintenance belongs within Assets & Maintenance. Bring your servicing, defects, prestart or equipment inspection needs to the demonstration so we can establish the right fit." },
  { question: "Can Documents be adopted independently?", answer: "Documents is an independent commercial module. Ask about availability and the setup needed for your team." },
  { question: "How much does Shunter cost?", answer: "Pricing reflects the modules and implementation you need. Contact Valeron for a proposal tailored to your business." },
  { question: "Will it work with our existing systems?", answer: "Tell us which systems and data you work with. We will assess supported connections and any additional work before agreeing your implementation." },
  { question: "What should we bring to a demonstration?", answer: "Bring a practical problem and the workflow you want to improve. We will focus the demonstration on what matters to your team. Please do not submit confidential customer or personnel records through the enquiry form." },
];

export default function ShunterPage() {
  const schema = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Shunter", url: "https://valeron.com.au/shunter", applicationCategory: "BusinessApplication", operatingSystem: "Web", description, publisher: { "@type": "Organization", name: "Valeron Pty Ltd", url: "https://valeron.com.au" } };
  return <main className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className={styles.hero} data-analytics-placement="shunter_hero"><div className={styles.container}>
      <p className={styles.eyebrow}>Shunter / By Valeron</p>
      <div className={styles.heroGrid}><div><h1>Industrial work management.<br /><span>Built around your business.</span></h1><p className={styles.lead}>Enterprise capability. Without enterprise complexity.</p></div>
        <div className={styles.heroIntro}><p>Shunter is Valeron’s flagship industrial work management platform. Start with one module to tackle your most pressing operational need, or build a whole-business plan around the way your teams work.</p><div className={styles.actions}><Link className={styles.primary} href={demo}>Book a Shunter demo <ArrowUpRight /></Link><Link className={styles.secondary} href="#platform">Explore the six modules <span aria-hidden="true">↓</span></Link></div></div>
      </div><p className={styles.audience}>For small and medium industrial businesses — and larger organisations ready to make everyday work easier to manage.</p>
    </div></section>

    <section className={styles.softSection} data-analytics-placement="shunter_evidence" aria-labelledby="evidence-heading"><div className={`${styles.container} ${styles.evidenceGrid}`}>
      <div><p className={styles.eyebrow}>See Shunter in action</p><h2 id="evidence-heading">The right people. A clearer plan.</h2><p className={styles.intro}>Who is suitable for the work ahead? This Workforce view brings the candidate and match information into focus — a practical starting point for a better resourcing decision.</p><Link href="/solutions/mining-workforce-management" className={styles.textLink}>Explore the Workforce use case <ArrowUpRight /></Link></div>
      <figure><div className={styles.capture}><Image src="/images/shunter/workforce-request.webp" width={1440} height={900} sizes="1440px" loading="eager" alt="Detail of Shunter Workforce candidate review, showing a synthetic worker and recorded match information" /></div><figcaption>Shunter Workforce candidate review. Synthetic demonstration data, October 2026.</figcaption><a href="/images/shunter/workforce-request.webp" target="_blank" rel="noopener noreferrer" className={styles.textLink}>View the full request screenshot<span className="sr-only"> (opens in a new tab)</span> <ArrowUpRight /></a></figure>
    </div></section>

    <section className={styles.section} aria-labelledby="problems-heading"><div className={styles.container}>
      <p className={styles.eyebrow}>The work comes first</p><h2 id="problems-heading">Less time piecing the picture together.</h2><p className={styles.intro}>Equipment records in one spreadsheet. People and availability in another. Instructions in email. When plans change, your team needs a clear place to start.</p>
      <div className={styles.threeGrid}><article><h3>Clearer priorities</h3><p>Start with the decisions that slow your team down. Make the information needed for those decisions the focus of your first module.</p></article><article><h3>Better coordination</h3><p>Plan around the handovers between people, equipment and work, so each team’s needs are part of the same operational picture.</p></article><article><h3>A manageable first step</h3><p>Address an immediate need without taking on a whole-business change at once. Build the wider plan at a pace that suits your team.</p></article></div>
    </div></section>

    <section className={styles.softSection} id="adoption" data-analytics-placement="shunter_adoption" aria-labelledby="adoption-heading"><div className={styles.container}>
      <p className={styles.eyebrow}>Two ways to adopt Shunter</p><h2 id="adoption-heading">One module. Or a whole-business plan.</h2>
      <p className={styles.adoptionStatement}>Start small. Think big. Scale when you&apos;re ready.</p>
      <div className={styles.twoGrid}>
        <article className={styles.adoptionCard}><p className={styles.number}>01 / Individual module</p><h3>Solve the problem that matters now.</h3><p>Choose one module around a clear business need. Start with Assets & Maintenance, for example, when equipment information and maintenance priorities need attention.</p><p>Give your team a focused first step, with room to add modules when the time is right.</p><Link href={demo} className={styles.textLink}>Find your starting module <ArrowUpRight /></Link></article>
        <article className={styles.adoptionCard}><p className={styles.number}>02 / Whole business</p><h3>Connect the bigger picture.</h3><p>Plan how multiple modules can support work across your business — from equipment and people to the information your teams depend on.</p><p>Set the direction for the whole operation, then introduce modules in manageable stages around your priorities.</p><Link href={demo} className={styles.textLink}>Plan whole-business adoption <ArrowUpRight /></Link></article>
      </div><p className={styles.scopeNote}>Both paths start with your business needs. Module availability and the right rollout sequence are agreed before you commit.</p>
    </div></section>

    <section className={styles.section} id="platform" data-analytics-placement="shunter_modules" aria-labelledby="modules-heading"><div className={styles.container}>
      <p className={styles.eyebrow}>The modular platform</p><h2 id="modules-heading">Six modules. Built around your priorities.</h2><p className={styles.intro}>Choose the part of your business you want to improve, or combine modules in a wider plan. We&apos;ll confirm the available features and setup for your selected modules before you commit.</p>
      <div className={styles.moduleGrid}>{modules.map(module => <article key={module.id} className={styles.moduleCard} data-analytics-module={module.id}><h3>{module.name}</h3><p className={styles.status}>{module.status}</p><p className={styles.moduleBenefit}>{module.benefit}</p><p>{module.text}</p><Link href={module.link} className={styles.textLink}>{module.cta} <ArrowUpRight /></Link></article>)}</div>
      <div className={styles.shared}><h3>A shared foundation</h3><p>Dashboard, Administration and Master Data support your chosen modules, with access suited to your team. They form part of the platform, rather than additional separately licensed modules.</p></div>
    </div></section>

    <section className={styles.section} aria-labelledby="implementation-heading"><div className={styles.container}>
      <p className={styles.eyebrow}>Built by industry. Designed for industry.</p><h2 id="implementation-heading">Start with the way your team works.</h2><p className={styles.intro}>A useful system starts with a practical understanding of your operation. Work with Valeron to choose your starting point and agree the preparation, training and support your team needs.</p>
      <ol className={styles.steps}><li><h3>Understand the work</h3><p>Show us where information gets lost, decisions slow down or handovers become difficult.</p></li><li><h3>Choose your starting point</h3><p>Review the modules and features that fit your priorities, with a clear proposal for what is included.</p></li><li><h3>Plan a manageable rollout</h3><p>Agree the data, people, training and support arrangements so your team knows what happens next.</p></li></ol>
      <Link href="/about" className={styles.textLink}>Meet the industry experience behind Valeron <ArrowUpRight /></Link>
      <div className={styles.assurance}><h3>Know what you&apos;re committing to.</h3><p>Your access, data handling, hosting, backup and integration requirements belong in the buying decision. Agree the supported arrangements with Valeron as part of your proposal.</p></div>
    </div></section>

    <section className={styles.softSection} data-analytics-placement="shunter_solutions" aria-labelledby="solutions-heading"><div className={styles.container}>
      <p className={styles.eyebrow}>Industrial work in practice</p><h2 id="solutions-heading">Start with a familiar operational challenge.</h2>
      <div className={styles.twoGrid}><article><h3>Mining workforce coordination</h3><p>See the people, readiness and assignment questions behind a well-prepared workforce.</p><Link href="/solutions/mining-workforce-management" className={styles.textLink}>Explore mining workforce management <ArrowUpRight /></Link></article><article><h3>Mining shutdown coordination</h3><p>Explore the planning and preparation needed to bring people and work together for a shutdown.</p><Link href="/solutions/mining-shutdown-management" className={styles.textLink}>Explore mining shutdown management <ArrowUpRight /></Link></article></div>
      <p className={styles.scopeNote}>Looking for another solution? Explore Metricz and Valeron&apos;s other independent products. <Link href="/solutions" className={styles.textLink}>Explore Valeron solutions</Link></p>
    </div></section>
    <section className={styles.section}><div className={styles.container}><BuyerFaqs title="Questions about adopting Shunter" items={faqs} /></div></section>
    <section className={styles.conversion} data-analytics-placement="shunter_final"><div className={styles.container}><p className={styles.eyebrow}>Your next step</p><h2>Show us the work you want to improve.</h2><p>Start with one problem worth solving, or bring your vision for the whole business. Let&apos;s find the right first step with Shunter.</p><div className={styles.actions}><Link href={demo} className={styles.primary}>Book a Shunter demo <ArrowUpRight /></Link><Link href="/contact" className={styles.secondary}>Talk to Valeron <ArrowUpRight /></Link></div></div></section>
  </main>;
}
