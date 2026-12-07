import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { CheckoutForm } from "./CheckoutForm";
import styles from "./checkout.module.css";

export const metadata: Metadata = { title: "Demo Checkout | RICH CALORIES", description: "Review your demo cart and create a local-only sample order confirmation." };

export default function CheckoutPage() {
  return (
    <main className={styles.page}>
      <SiteHeader currentPage="subpage" />
      <section className={styles.pageHero}>
        <div><p className={styles.eyebrow}><i /> RICH CALORIES · PRESENTATION DEMO</p><h1>A few details,<br /><em>then you&apos;re set.</em></h1></div>
        <p className={styles.heroNote}>This demo does not send orders to a restaurant or process payments. Use sample information only.</p>
      </section>
      <nav className={styles.progress} aria-label="Checkout progress">
        <Link href="/cart"><span>01</span> Cart</Link><i aria-hidden="true" />
        <span aria-current="step"><span>02</span> Details</span><i aria-hidden="true" />
        <span className={styles.upcoming}><span>03</span> Confirmation</span>
      </nav>
      <CheckoutForm />
      <SiteFooter />
    </main>
  );
}
