import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { CartContents } from "./CartContents";
import styles from "./cart.module.css";

export const metadata: Metadata = { title: "Demo Cart | RICH CALORIES", description: "Review your illustrative Rich Calories menu selections." };

export default function CartPage() {
  return <main className={styles.page}>
    <SiteHeader currentPage="subpage" />
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <p>RICH CALORIES <i /> PRESENTATION DEMO</p>
        <h1>Your demo<br /><em>selection.</em></h1>
      </div>
      <Link className={styles.heroAside} href="/menu"><strong>←</strong><span>CONTINUE SHOPPING</span><small>BACK TO THE MENU</small></Link>
    </section>
    <CartContents />
    <SiteFooter />
  </main>;
}
