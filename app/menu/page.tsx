import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ScrollReveal } from "../components/ScrollReveal";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { MenuBrowser } from "./MenuBrowser";
import { menuCategories } from "./menu-data";
import styles from "./menu.module.css";

export const metadata: Metadata = {
  title: "Menu | RICH CALORIES",
  description: "Explore the RICH CALORIES presentation menu by category.",
};

type MenuPageProps = { searchParams: Promise<{ category?: string }> };

async function CategoryMenu({ searchParams }: MenuPageProps) {
  const { category } = await searchParams;
  const initialCategory = menuCategories.some((item) => item.id === category) ? category! : menuCategories[0].id;
  return <MenuBrowser initialCategory={initialCategory} />;
}

export default function MenuPage({ searchParams }: MenuPageProps) {
  return (
    <main className={styles.page}>
      <SiteHeader currentPage="menu" />

      <section className={styles.menuHero} aria-labelledby="page-title">
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroContent}>
          <p className="eyebrow"><span /> THE RICH CALORIES MENU · DEMO EDITION</p>
          <h1 id="page-title">A menu for<br /><em>every mood.</em></h1>
          <p className={styles.heroDescription}>
            Take your time. Find a craving, explore the collection, and build a little inspiration for the table.
          </p>
          <Link className={styles.heroButton} href="#menu-content">Browse the menu <span aria-hidden="true">↘</span></Link>
        </div>
        <div className={styles.heroAside}>
          <span>32</span>
          <i aria-hidden="true" />
          <p>DEMO ITEMS<br />ACROSS 08 CATEGORIES</p>
        </div>
        <span className={styles.heroFoot}>ALL PRODUCT NAMES & PRICES ARE DEMO CONTENT</span>
      </section>

      <ScrollReveal className={styles.noticeWrap}>
        <div className={styles.sourceNotice} role="note">
          <span className={styles.noticeMark} aria-hidden="true">i</span>
          <p>
            DEMO CONTENT — These invented products, descriptions, sample prices, and food photos are for presentation only. They are not verified RICH CALORIES menu information.
          </p>
        </div>
      </ScrollReveal>

      <Suspense fallback={<div className={styles.catalogueSection} role="status">Loading menu categories…</div>}>
        <CategoryMenu searchParams={searchParams} />
      </Suspense>

      <SiteFooter />
    </main>
  );
}
