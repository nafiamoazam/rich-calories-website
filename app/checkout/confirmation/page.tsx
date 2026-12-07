import type { Metadata } from "next";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { OrderConfirmation } from "./OrderConfirmation";
import styles from "./confirmation.module.css";

export const metadata: Metadata = { title: "Demo Confirmation | RICH CALORIES", description: "Review a local-only Rich Calories demo order confirmation." };

export default function ConfirmationPage() {
  return <main className={styles.page}><SiteHeader currentPage="subpage" /><OrderConfirmation /><SiteFooter /></main>;
}
