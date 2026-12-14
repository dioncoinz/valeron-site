import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./home.module.css";

// Metadata remains at the approved production baseline pending owner review.
export const metadata: Metadata = {
  title: "Operational Software Built Around Real Work",
  description: "Valeron builds operational software connecting assets, people and work across mining, maintenance and complex industrial environments in Australia.",
  alternates: { canonical: "/" },
};

const benefits = [
  { title: "Save time", text: "Reduce manual administration and time spent maintaining spreadsheets, duplicating information and chasing updates.", icon: "clock" },
  { title: "Gain visibility", text: "Understand what is happening across your operations without manually consolidating information.", icon: "view" },
  { title: "Simplify work", text: "Replace disconnected processes with practical software designed around industrial workflows.", icon: "work" },
  { title: "Scale confidently", text: "Start with what your business needs and expand as your requirements grow.", icon: "scale" },
] as const;

const industries = [
  { title: "Civil and equipment contractors", text: "Keep equipment, maintenance and field work in view as teams move between jobs.", label: "Explore equipment and fleet solutions", href: "/solutions/digital-prestart-fleet-management" },
  { title: "Mining and maintenance services", text: "Bring people, readiness and work together across demanding maintenance and shutdown schedules.", label: "Explore mining shutdown management", href: "/solutions/mining-shutdown-management" },
  { title: "Labour hire businesses", text: "Keep workforce availability, qualifications and mobilisation information together.", label: "Explore mining workforce management", href: "/solutions/mining-workforce-management" },
  { title: "Fleet operators", text: "Make prestarts, defects and maintenance history easier to follow across your fleet.", label: "Explore digital prestarts and fleet management", href: "/solutions/digital-prestart-fleet-management" },
] as const;

const products = [
  { name: "Inspectz", purpose: "Digital prestarts and fleet visibility", href: "/solutions/digital-prestart-fleet-management" },
  { name: "Requestz", purpose: "Workforce requests and mobilisation", href: "/solutions/contractor-mobilisation" },
  { name: "Timesheetz", purpose: "Structured labour capture", href: "/solutions/mining-timesheet-labour-capture" },
  { name: "Logz", purpose: "Tools and equipment tracking", href: "/solutions/tool-equipment-tracking" },
] as const;

function BenefitIcon({ kind }: { kind: typeof benefits[number]["icon"] }) {
  const paths = {
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    view: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
    work: <><path d="M8 5h13M8 12h13M8 19h13M2 5l1 1 2-3M2 12l1 1 2-3M2 19l1 1 2-3" /></>,
    scale: <><path d="M3 21V14h5v7M9 21V9h5v12M15 21V3h6v18" /></>,
  };
  return <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>;
}

export default function HomePage() {
  return <main className={styles.home} id="homepage">
    <section className={styles.hero} aria-labelledby="home-heading" data-analytics-placement="homepage_hero">
      <div className={styles.container}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Australian industrial software</p>
            <h1 id="home-heading">Enterprise capability.<br /><span>Without enterprise complexity.</span></h1>
            <p className={styles.heroStatement}>Built by industry. Designed for industry.</p>
            <p className={styles.heroDescription}>Practical software that helps industrial businesses manage their assets, people and work — with less administration and greater control.</p>
            <div className={styles.actions}>
              <Link href="/shunter" className={styles.primary}>Explore Shunter</Link>
              <Link href="/book-demo" className={styles.secondaryLight}>Book a demo</Link>
            </div>
          </div>
          <figure className={styles.heroVisual}>
            <Image src="/images/home/industrial-yard-generated.webp" alt="Illustrative Australian equipment yard with two workers, a loader and a maintenance workshop" width={1122} height={1402} sizes="(min-width: 1200px) 500px, (min-width: 900px) 40vw, (min-width: 600px) 560px, 100vw" priority />
            <figcaption>AI-generated industrial scene.</figcaption>
          </figure>
        </div>
        <p className={styles.heroAudience}>For contractors, mining services, labour hire and fleet operators.<span>Start small. Grow with your business.</span></p>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="benefits-heading">
      <div className={styles.container}>
        <p className={styles.eyebrow}>More control. Less complexity.</p>
        <h2 id="benefits-heading" className={styles.sectionTitle}>Less administration. More time for the work that matters.</h2>
        <div className={styles.benefits}>
          {benefits.map(benefit => <article key={benefit.title}>
            <div className={styles.icon}><BenefitIcon kind={benefit.icon} /></div>
            <h3>{benefit.title}</h3><p>{benefit.text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section id="shunter" className={styles.flagship} aria-labelledby="shunter-heading" data-analytics-placement="homepage_product">
      <div className={styles.container}>
        <div className={styles.flagshipHeading}>
          <div><p className={styles.eyebrow}>Shunter / Our flagship product</p><h2 id="shunter-heading">Your assets.<br />Your people.<br /><span>Your work.</span></h2></div>
          <div className={styles.flagshipCopy}>
            <p className={styles.lead}>One modular industrial work management platform, designed around the way your business operates.</p>
            <ul className={styles.capabilities} aria-label="Shunter capability areas">{["Assets", "Maintenance", "Workforce", "Operations", "Inventory"].map(name => <li key={name}>{name}</li>)}</ul>
            <p className={styles.modular}>Start with what you need.<br />Expand when you&apos;re ready.</p>
            <div className={styles.actions}><Link href="/shunter" className={styles.primary}>Explore Shunter</Link><Link href="/book-demo" className={styles.textLink}>Book a demo</Link></div>
          </div>
        </div>
        <figure className={styles.productFigure}>
          <Image src="/images/shunter/workforce-request.webp" alt="A Shunter workforce request with availability, qualifications and assignment readiness in one view" width={1440} height={900} sizes="(min-width: 1280px) 1200px, 100vw" />
            <figcaption>Workforce coordination in Shunter. Genuine product capture with synthetic demonstration records; people and figures shown are not customer results.</figcaption>
        </figure>
      </div>
    </section>

    <section id="commercial-value" className={styles.value} aria-labelledby="value-heading" data-analytics-placement="homepage_value">
      <div className={styles.container}>
        <div className={styles.valueGrid}>
          <div><p className={styles.eyebrow}>Make the business case</p><h2 id="value-heading" className={styles.sectionTitle}>What is administration costing your business?</h2></div>
          <div><p className={styles.lead}>Discover how reducing manual processes could deliver measurable business value.</p><p>Start with the work your team repeats: updating spreadsheets, chasing information and reconciling records. Talk through where simpler processes could make a difference in your business.</p><Link href="/book-demo" className={styles.primary}>Discuss your business needs</Link></div>
        </div>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="industries-heading">
      <div className={styles.container}>
        <div className={styles.sectionIntro}><div><p className={styles.eyebrow}>Practical software. Real operations.</p><h2 id="industries-heading" className={styles.sectionTitle}>Built for businesses like yours.</h2></div><p>From small teams to larger operations, keep the work moving without adding unnecessary administration.</p></div>
        <div className={styles.industries}>{industries.map(industry => <article key={industry.title}><h3>{industry.title}</h3><p>{industry.text}</p><Link href={industry.href} className={styles.textLink}>{industry.label}</Link></article>)}</div>
        <Link href="/industries" className={styles.textLink}>Explore all industries</Link>
      </div>
    </section>

    <section id="founder" className={styles.founder} aria-labelledby="founder-heading">
      <div className={styles.container}>
        <div className={styles.founderGrid}>
          <figure><Image src="/images/about/dion-georgel.webp" alt="Dion Georgel, Founder of Valeron" width={1254} height={1254} sizes="(min-width: 1200px) 420px, (min-width: 800px) 36vw, 85vw" /><figcaption><strong>Dion Georgel</strong><span>Founder, Valeron</span></figcaption></figure>
          <div><p className={styles.eyebrow}>Built by industry</p><h2 id="founder-heading" className={styles.sectionTitle}>Industry experience. Not just software experience.</h2><p className={styles.founderIntro}>Valeron was founded on firsthand experience of the challenges faced by industrial businesses.</p><blockquote><p>After years working across mining, maintenance, shutdowns and industrial operations, I have seen how much valuable time is lost managing information rather than managing the work itself.</p><p className={styles.founderEmphasis}>I founded Valeron to change that.</p><p>Our software is built around the realities of industrial businesses — practical, straightforward and designed to deliver real operational value without unnecessary complexity.</p></blockquote><Link href="/about" className={styles.textLink}>About Valeron</Link></div>
        </div>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="products-heading" data-analytics-placement="homepage_products">
      <div className={styles.container}>
        <p className={styles.eyebrow}>The Valeron product family</p><h2 id="products-heading" className={styles.sectionTitle}>Specialised software.<br />Independent solutions.</h2>
        <div className={styles.metricz}><div><h3>Metricz</h3><p className={styles.lead}>Turn maintenance data into actionable insights.</p><p>Explore maintenance data from Excel and CSV exports, investigate material movements and trace findings to source evidence.</p></div><Link href="/metricz" className={styles.darkButton}>Explore Metricz</Link></div>
        <div className={styles.products}>{products.map(product => <Link key={product.name} href={product.href}><h3>{product.name}</h3><p>{product.purpose}</p><span>Explore {product.name}</span></Link>)}</div>
        <p className={styles.productNote}>Independent products for specific operational needs. <Link href="/custom-solutions" className={styles.textLink}>Explore custom solutions</Link></p>
      </div>
    </section>

    <section id="conversation" className={styles.conversion} aria-labelledby="conversation-heading" data-analytics-placement="homepage_final">
      <div className={styles.container}><p className={styles.eyebrow}>Let&apos;s talk about your business</p><h2 id="conversation-heading">Let&apos;s simplify<br />the way you work.</h2><p>Talk directly with the people who build the software.</p><Link href="/book-demo" className={styles.primary}>Book a demo</Link></div>
    </section>
  </main>;
}
