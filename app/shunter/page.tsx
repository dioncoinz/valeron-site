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
  { id: "projects", name: "Projects", status: "In development", text: "Discuss the project work, responsibilities and progress information your team needs to coordinate.", note: "Projects is under development and validation. It is not presented as a fully released module.", link: demo, cta: "Discuss Projects" },
  { id: "assets-maintenance", name: "Assets & Maintenance", status: "Available for sale and demonstration", text: "Start with the equipment your operation depends on. Discuss the asset records, maintenance and field checks relevant to your business.", note: "The available workflows and implementation scope are confirmed for your operation.", link: demo, cta: "Explore Assets & Maintenance" },
  { id: "workforce", name: "Workforce", status: "Demonstrations and scoping", text: "Bring a workforce requirement: the people you need, the evidence to review and the assignments to coordinate.", note: "Confirm current functionality and rollout boundaries with Valeron.", link: "/solutions/mining-workforce-management", cta: "Explore Workforce for mining" },
  { id: "inventory-logistics", name: "Inventory & Logistics", status: "Availability confirmed by enquiry", text: "Discuss how your teams keep track of parts, stock and the logistics information needed for operational work.", note: "Available functionality and commercial release scope need to be confirmed.", link: demo, cta: "Discuss Inventory & Logistics" },
  { id: "documents", name: "Documents", status: "Availability confirmed by enquiry", text: "Make operational documents part of the conversation: who needs them, how they are maintained and how access should work.", note: "An independent commercial module. Available functionality and implementation dependencies are confirmed during scoping.", link: demo, cta: "Discuss Documents" },
  { id: "operations", name: "Operations", status: "Demonstrations and scoping", text: "Discuss how planners and supervisors allocate work, coordinate resources and follow up changing priorities.", note: "Confirm production capability and any additional development needed for your scope.", link: demo, cta: "Discuss Operations" },
] as const;

const faqs = [
  { question: "Can we start with one module?", answer: "Yes. Shunter supports individual-module and multiple-module adoption. Valeron will confirm the available functionality, dependencies and implementation scope for your requirement." },
  { question: "Can Shunter support a whole-business rollout?", answer: "Multiple modules can form part of a wider operational plan. The module combination, available workflows and rollout sequence are agreed during scoping. Whole-business adoption does not mean every module or capability is ready for immediate deployment." },
  { question: "Are all six modules fully released?", answer: "No. Assets & Maintenance is available for sale and demonstration. Workforce and Operations are available for demonstrations and commercial discussions, with rollout boundaries to confirm. Projects is in development and validation. Current commercial release scope for Inventory & Logistics and Documents is confirmed by enquiry." },
  { question: "Is maintenance a separate module?", answer: "Maintenance is part of Assets & Maintenance. Relevant servicing, defects, digital prestarts and equipment inspections are discussed within that module’s implementation scope." },
  { question: "Can Documents be adopted independently?", answer: "Documents is an independent commercial module. Valeron will confirm its available functionality, dependencies, access permissions and implementation arrangements for your needs." },
  { question: "How much does Shunter cost?", answer: "Talk to Valeron about the modules and implementation scope you need. Pricing is provided through an enquiry-led proposal." },
  { question: "Will it work with our existing systems?", answer: "Bring your integration and data requirements to the discussion. Supported connections and any additional work must be assessed and agreed. No specific third-party integration is assumed." },
  { question: "What should we bring to a demonstration?", answer: "Describe the operational problem, the people involved and the workflow you want to review. Valeron will confirm which available capabilities can be demonstrated. Please do not submit confidential customer or personnel records through the enquiry form." },
];

export default function ShunterPage() {
  const schema = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Shunter", url: "https://valeron.com.au/shunter", applicationCategory: "BusinessApplication", operatingSystem: "Web", description, publisher: { "@type": "Organization", name: "Valeron Pty Ltd", url: "https://valeron.com.au" } };
  return <main className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className={styles.hero} data-analytics-placement="shunter_hero"><div className={styles.container}>
      <p className={styles.eyebrow}>Shunter / By Valeron</p>
      <div className={styles.heroGrid}><div><h1>Industrial work management.<br /><span>Built around your business.</span></h1><p className={styles.lead}>Enterprise capability. Without enterprise complexity.</p></div>
        <div className={styles.heroIntro}><p>Shunter is Valeron’s flagship industrial work management platform. Start with an individual module to address an immediate need, or plan whole-business adoption across multiple modules.</p><div className={styles.actions}><Link className={styles.primary} href={demo}>Book a Shunter demo <ArrowUpRight /></Link><Link className={styles.secondary} href="#platform">Explore the six modules <span aria-hidden="true">↓</span></Link></div></div>
      </div><p className={styles.audience}>For small and medium industrial businesses — and larger organisations looking for a practical, scoped approach.</p>
    </div></section>

    <section className={styles.section} aria-labelledby="problems-heading"><div className={styles.container}>
      <p className={styles.eyebrow}>The work comes first</p><h2 id="problems-heading">Less time piecing the picture together.</h2><p className={styles.intro}>Equipment records in one spreadsheet. People and availability in another. Instructions in email. When plans change, your team needs a clear place to start.</p>
      <div className={styles.threeGrid}><article><h3>Know what needs attention</h3><p>Identify the records, decisions and follow-up actions that matter to your operation.</p></article><article><h3>Keep people and work in context</h3><p>Define the people, information and preparation needed for the job before making a commitment.</p></article><article><h3>Make the first step manageable</h3><p>Choose an immediate business problem and agree the available functionality and scope to address it.</p></article></div>
    </div></section>

    <section className={styles.softSection} id="adoption" data-analytics-placement="shunter_adoption" aria-labelledby="adoption-heading"><div className={styles.container}>
      <p className={styles.eyebrow}>Two ways to adopt Shunter</p><h2 id="adoption-heading">One module. Or a whole-business plan.</h2>
      <div className={styles.twoGrid}>
        <article className={styles.adoptionCard}><p className={styles.number}>01 / Individual module</p><h3>Start with the problem in front of you.</h3><p>Choose a focused starting point. Assets & Maintenance, for example, can be the starting conversation for an equipment management requirement.</p><p>Agree the available workflows, data, people and implementation steps for that first scope.</p><Link href={demo} className={styles.textLink}>Discuss an individual module <ArrowUpRight /></Link></article>
        <article className={styles.adoptionCard}><p className={styles.number}>02 / Whole business</p><h3>Plan across your operation.</h3><p>Map how work moves across your business and identify the combination of Shunter modules that belongs in the plan.</p><p>Confirm available capability, dependencies and responsibilities, then agree a practical rollout sequence.</p><Link href={demo} className={styles.textLink}>Discuss whole-business adoption <ArrowUpRight /></Link></article>
      </div><p className={styles.scopeNote}>Your scope determines the starting point. Adding modules is planned around available capability and your organisation’s needs.</p>
    </div></section>

    <section className={styles.section} id="platform" data-analytics-placement="shunter_modules" aria-labelledby="modules-heading"><div className={styles.container}>
      <p className={styles.eyebrow}>The modular platform</p><h2 id="modules-heading">Six modules. A scope that fits.</h2><p className={styles.intro}>Choose an individual module or discuss a combination. Availability differs by module; the descriptions below explain where to start the conversation.</p>
      <div className={styles.moduleGrid}>{modules.map(module => <article key={module.id} className={styles.moduleCard} data-analytics-module={module.id}><h3>{module.name}</h3><p className={styles.status}>{module.status}</p><p>{module.text}</p><p className={styles.moduleNote}>{module.note}</p><Link href={module.link} className={styles.textLink}>{module.cta} <ArrowUpRight /></Link></article>)}</div>
      <div className={styles.shared}><h3>Shared platform capabilities</h3><p>Dashboard, Administration and Master Data support the platform. Access depends on the modules, permissions and configuration agreed for your organisation. These are not additional separately licensed modules.</p></div>
    </div></section>

    <section className={styles.softSection} data-analytics-placement="shunter_evidence" aria-labelledby="evidence-heading"><div className={`${styles.container} ${styles.evidenceGrid}`}>
      <div><p className={styles.eyebrow}>See the work in context</p><h2 id="evidence-heading">A closer look at Workforce.</h2><p className={styles.intro}>This genuine Shunter test capture shows a workforce request and candidate review. It illustrates the workflow with synthetic records, not customer results.</p><p className={styles.scopeNote}>Bring your own process to a demonstration. Valeron will confirm the current capability and implementation boundaries relevant to your operation.</p><Link href="/solutions/mining-workforce-management" className={styles.textLink}>Explore the Workforce use case <ArrowUpRight /></Link></div>
      <figure><div className={styles.capture}><Image src="/images/shunter/workforce-request.webp" width={1440} height={900} sizes="1440px" alt="Detail of Shunter Workforce candidate review, showing a synthetic worker and recorded match information" /></div><figcaption>Candidate-review detail from a persisted test workflow. Synthetic data; historical capture, not a current production release record.</figcaption><a href="/images/shunter/workforce-request.webp" target="_blank" rel="noopener noreferrer" className={styles.textLink}>View the full request screenshot<span className="sr-only"> (opens in a new tab)</span> <ArrowUpRight /></a></figure>
    </div></section>

    <section className={styles.section} aria-labelledby="implementation-heading"><div className={styles.container}>
      <p className={styles.eyebrow}>Built by industry. Designed for industry.</p><h2 id="implementation-heading">Start with the way your team works.</h2><p className={styles.intro}>Work with Valeron to define the first scope and the wider plan. Data preparation, configuration, training and support arrangements are discussed as part of your implementation.</p>
      <ol className={styles.steps}><li><h3>Understand the work</h3><p>Bring the process, people and information you need to coordinate.</p></li><li><h3>Confirm the scope</h3><p>Review available modules, capability boundaries and any additional requirements.</p></li><li><h3>Agree the rollout</h3><p>Define responsibilities, preparation and support before implementation.</p></li></ol>
      <Link href="/about" className={styles.textLink}>Meet the industry experience behind Valeron <ArrowUpRight /></Link>
      <div className={styles.assurance}><h3>Make assurance part of the scope.</h3><p>Discuss your access, data handling and operational assurance requirements with Valeron. Supported configuration, authentication, hosting, backup and integration arrangements must be confirmed for your scope before you commit.</p><p>No specific security certification or third-party integration is assumed.</p></div>
    </div></section>

    <section className={styles.softSection} data-analytics-placement="shunter_solutions" aria-labelledby="solutions-heading"><div className={styles.container}>
      <p className={styles.eyebrow}>Industrial work in practice</p><h2 id="solutions-heading">Start with a familiar operational challenge.</h2>
      <div className={styles.twoGrid}><article><h3>Mining workforce coordination</h3><p>Explore the people, requirements, readiness and assignment use case, including its scope boundaries.</p><Link href="/solutions/mining-workforce-management" className={styles.textLink}>Explore mining workforce management <ArrowUpRight /></Link></article><article><h3>Mining shutdown coordination</h3><p>Review the shutdown planning, readiness and work-coordination conversation with Valeron.</p><Link href="/solutions/mining-shutdown-management" className={styles.textLink}>Explore mining shutdown management <ArrowUpRight /></Link></article></div>
      <p className={styles.scopeNote}>Metricz and other Valeron products remain independently positioned. <Link href="/solutions" className={styles.textLink}>Explore Valeron solutions</Link></p>
    </div></section>
    <section className={styles.section}><div className={styles.container}><BuyerFaqs title="Questions about adopting Shunter" items={faqs} /></div></section>
    <section className={styles.conversion} data-analytics-placement="shunter_final"><div className={styles.container}><p className={styles.eyebrow}>Your next step</p><h2>Show us the work you want to improve.</h2><p>One module or a wider operational plan. Tell us about the problem, and we’ll discuss where Shunter could fit.</p><div className={styles.actions}><Link href={demo} className={styles.primary}>Book a Shunter demo <ArrowUpRight /></Link><Link href="/contact" className={styles.secondary}>Talk to Valeron <ArrowUpRight /></Link></div></div></section>
  </main>;
}
