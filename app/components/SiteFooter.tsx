import Link from "next/link";
import { menuCategories } from "../menu/menu-data";
import styles from "./site-footer.module.css";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

async function currentCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentCopyrightYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <section className={styles.brandColumn} aria-label="About RICH CALORIES">
          <Link className="brand" href="/" aria-label="RICH CALORIES home">
            <span className="brand-monogram" aria-hidden="true">RC</span>
            <span className="brand-wordmark">RICH <span>CALORIES</span></span>
          </Link>
          <p>A food-shop presentation celebrating comfort-food favourites, bold flavours, and good moments around the table.</p>
          <span className={styles.demoMark}><i /> PRESENTATION DEMO</span>
        </section>

        <nav className={styles.footerColumn} aria-label="Quick links">
          <h2>Explore</h2>
          {primaryLinks.map((link) => <Link key={link.label} href={link.href}>{link.label}<span aria-hidden="true">↗</span></Link>)}
        </nav>

        <nav className={`${styles.footerColumn} ${styles.categoryColumn}`} aria-label="Menu categories">
          <h2>Menu categories</h2>
          <div className={styles.categoryLinks}>
            {menuCategories.map((category) => (
              <Link key={category.id} href={`/menu?category=${category.id}#category-${category.id}`}>
                {category.name}<span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </nav>

        <section className={`${styles.footerColumn} ${styles.contactColumn}`} aria-label="Contact information placeholders">
          <h2>Contact details</h2>
          <dl>
            <div><dt>Phone / WhatsApp</dt><dd>Not provided</dd></div>
            <div><dt>Business address</dt><dd>To be confirmed</dd></div>
            <div><dt>Opening hours</dt><dd>Not provided</dd></div>
            <div><dt>Social media</dt><dd>Verified profiles pending</dd></div>
          </dl>
          <Link className={styles.contactLink} href="/contact">Contact page <span aria-hidden="true">↗</span></Link>
        </section>
      </div>

      <div className={styles.footerBottom}>
        <p>© {year} RICH CALORIES <span>·</span> Demo website</p>
        <p>Presentation only <span>·</span> No orders or payments</p>
        <p className={styles.developerCredit}>
          <span className={styles.signature} aria-label="Nafia">NAFIA</span>
          <span>Website Concept Designed &amp; Developed by <strong>Nafia</strong></span>
        </p>
      </div>
    </footer>
  );
}
