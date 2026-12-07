import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "../components/ScrollReveal";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { ContactForm } from "./ContactForm";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact | RICH CALORIES Demo",
  description: "Contact information and location placeholders for the Rich Calories presentation demo.",
};

const contactDetails = [
  { number: "01", symbol: "↗", title: "Phone", value: "Not provided", note: "Verified business number to be added." },
  { number: "02", symbol: "◌", title: "WhatsApp", value: "Not provided", note: "Verified WhatsApp details to be added." },
  { number: "03", symbol: "⌖", title: "Business address", value: "To be confirmed", note: "No verified location is available." },
  { number: "04", symbol: "◷", title: "Opening hours", value: "Not provided", note: "Confirmed hours to be added." },
  { number: "05", symbol: "◎", title: "Social media", value: "Not provided", note: "Verified profile links to be added." },
];

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <SiteHeader currentPage="contact" />

      <section className={styles.hero} aria-labelledby="contact-title">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=90"
          alt="An inviting restaurant table set for a meal"
          fill
          priority
          unoptimized
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}><i /> RICH CALORIES · PRESENTATION DEMO</p>
          <h1 id="contact-title">We&apos;d Love to<br /><em>Hear From You</em></h1>
          <p>Questions, thoughts, or just a little enthusiasm for good food? We&apos;ve made a place to connect—this demo contact experience is ready for verified details when they are available.</p>
          <Link href="#contact-information" className={styles.heroButton}>Find contact details <span aria-hidden="true">↓</span></Link>
        </div>
        <span className={styles.heroCaption}>A WARM WELCOME <i /> NO VERIFIED CONTACT DETAILS</span>
      </section>

      <section id="contact-information" className={styles.contactSection} aria-labelledby="details-title">
        <ScrollReveal className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}><i /> HERE WHEN DETAILS ARE READY</p><h2 id="details-title">Let&apos;s make a<br /><em>connection.</em></h2></div>
          <p>Verified business contact information has not been supplied. Each detail below is a clearly marked placeholder, ready to be replaced later.</p>
        </ScrollReveal>
        <div className={styles.contactGrid}>
          {contactDetails.map((detail, index) => (
            <ScrollReveal key={detail.number} delay={index * 55} className={styles.contactCard}>
              <div className={styles.cardTop}><span>{detail.number} <i /></span><b aria-hidden="true">{detail.symbol}</b></div>
              <h3>{detail.title}</h3>
              <strong>{detail.value}</strong>
              <p>{detail.note}</p>
              <span className={styles.placeholderTag}>DETAIL NOT VERIFIED</span>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className={styles.locationSection} aria-labelledby="location-title">
        <div className={styles.locationCopy}>
          <ScrollReveal>
            <p className={styles.eyebrow}><i /> FIND US WHEN WE CAN CONFIRM</p>
            <h2 id="location-title">A place on<br /><em>the map.</em></h2>
            <p>The business address and map location have not been provided. This space is reserved for the verified location when it is ready.</p>
            <div className={styles.addressPlaceholder}><span aria-hidden="true">⌖</span><p><strong>Location to be confirmed</strong><small>No address or map coordinates are shown in this demo.</small></p></div>
            <span className={styles.directionsPending}>DIRECTIONS LINK WILL BE ADDED AFTER LOCATION VERIFICATION</span>
          </ScrollReveal>
        </div>
        <div className={styles.mapPlaceholder} role="img" aria-label="Decorative map placeholder; no business location or coordinates are provided">
          <div className={styles.mapGrid} aria-hidden="true" />
          <div className={styles.mapRoads} aria-hidden="true"><i /><i /><i /><i /></div>
          <div className={styles.mapLabel}><span className={styles.mapPin} aria-hidden="true">⌖</span><strong>LOCATION PENDING</strong><small>VERIFIED ADDRESS NOT PROVIDED</small></div>
          <span className={styles.mapEdge}>MAP PREVIEW PLACEHOLDER</span>
        </div>
      </section>

      <section className={styles.messageSection} aria-labelledby="message-title">
        <div className={styles.messageIntro}>
          <ScrollReveal>
            <p className={styles.eyebrow}><i /> A NOTE FOR THE DEMO</p>
            <h2 id="message-title">Drop us<br /><em>a line.</em></h2>
            <p>The form is here to demonstrate the experience. It does not send, store, or deliver messages anywhere.</p>
            <div className={styles.privacyNote}><span aria-hidden="true">✳</span><p><strong>Demo form only</strong><small>Please use sample information. No real message is sent or retained.</small></p></div>
          </ScrollReveal>
        </div>
        <ScrollReveal className={styles.formWrap} delay={80}>
          <ContactForm />
        </ScrollReveal>
      </section>

      <section className={styles.explore}>
        <div><p className={styles.eyebrow}><i /> KEEP EXPLORING</p><h2>Good things<br /><em>are on the menu.</em></h2></div>
        <div className={styles.exploreLinks}>
          <Link href="/">Home <span>↗</span></Link>
          <Link href="/menu">Menu <span>↗</span></Link>
          <Link href="/about">About <span>↗</span></Link>
          <Link href="/contact" aria-current="page">Contact <span>↗</span></Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
