"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { DEMO_ORDER_STORAGE_KEY, verifyCartForCheckout, type DemoOrder } from "../order-validation";
import styles from "./confirmation.module.css";

const money = (amount: number) => `PKR ${amount.toLocaleString("en-PK")}`;

function isDemoOrder(value: unknown): value is DemoOrder {
  if (typeof value !== "object" || value === null) return false;
  const order = value as Partial<DemoOrder>;
  return typeof order.reference === "string"
    && /^RC-DEMO-[A-F0-9]{32}$/.test(order.reference)
    && typeof order.createdAt === "string"
    && (order.fulfillment === "delivery" || order.fulfillment === "pickup")
    && (order.payment === "cash-on-delivery" || order.payment === "pay-at-pickup")
    && ((order.fulfillment === "delivery" && order.payment === "cash-on-delivery") || (order.fulfillment === "pickup" && order.payment === "pay-at-pickup"))
    && typeof order.customer?.fullName === "string"
    && typeof order.customer?.phone === "string"
    && typeof order.customer?.email === "string"
    && typeof order.customer?.address === "string"
    && typeof order.customer?.area === "string"
    && typeof order.customer?.instructions === "string"
    && Array.isArray(order.lines);
}

export function OrderConfirmation() {
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(DEMO_ORDER_STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isDemoOrder(parsed)) {
          const verified = verifyCartForCheckout(parsed.lines.map((line) => ({
            product: line.product,
            quantity: line.quantity,
            options: line.options,
          })));
          if (verified.ok) {
            const fee = 0;
            const discount = 0;
            // Session storage is read after hydration so server and client markup match.
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setOrder({ ...parsed, lines: verified.lines, subtotal: verified.subtotal, deliveryFee: fee, discount, total: verified.subtotal + fee - discount });
          }
        }
      }
    } catch {
      sessionStorage.removeItem(DEMO_ORDER_STORAGE_KEY);
    }
    setReady(true);
  }, []);

  if (!ready) return <div className={styles.loading} role="status">Loading demo confirmation…</div>;
  if (!order) return (
    <section className={styles.noOrder}>
      <p className={styles.eyebrow}><i /> PRESENTATION DEMO</p>
      <h1>No demo order<br /><em>to display yet.</em></h1>
      <p>Confirmation details are available in the same browser session after submitting the demo checkout form.</p>
      <Link href="/menu" className={styles.primary}>Explore the menu <span>↗</span></Link>
    </section>
  );

  return (
    <>
      <section className={styles.hero}>
        <p className={styles.eyebrow}><i /> RICH CALORIES · LOCAL DEMO</p>
        <div className={styles.checkMark} aria-hidden="true">✓</div>
        <h1>Demo details<br /><em>saved.</em></h1>
        <p className={styles.heroDescription}>Thanks, {order.customer.fullName}. This is a local presentation confirmation only; the restaurant has not received an order.</p>
        <div className={styles.reference}><span>DEMO REFERENCE</span><strong>{order.reference}</strong></div>
      </section>
      <nav className={styles.progress} aria-label="Checkout progress"><Link href="/cart"><span>01</span> Cart</Link><i /><Link href="/checkout"><span>02</span> Details</Link><i /><span aria-current="step"><span>03</span> Confirmation</span></nav>
      <div className={styles.confirmationGrid}>
        <section className={styles.orderDetails} aria-labelledby="confirmed-items-heading">
          <div className={styles.heading}><div><p className={styles.eyebrow}><i /> ORDER SNAPSHOT</p><h2 id="confirmed-items-heading">Your demo <em>selection.</em></h2></div><span>{order.lines.reduce((sum, line) => sum + line.quantity, 0)} ITEMS</span></div>
          {order.lines.map((line) => (
            <article className={styles.item} key={`${line.product.id}:${line.options.map((option) => `${option.name}=${option.value}`).join("|")}`}>
              <div className={styles.itemImage}><Image src={line.product.image} alt={line.product.imageAlt} fill unoptimized sizes="90px" /></div>
              <div className={styles.itemCopy}><strong>{line.product.name}</strong><span>Quantity {line.quantity} · {money(line.unitPrice)} each</span>{line.options.length > 0 && <small>{line.options.map((option) => `${option.name}: ${option.value}`).join(" · ")}</small>}</div>
              <b>{money(line.lineTotal)}</b>
            </article>
          ))}
        </section>
        <aside className={styles.detailsCard}>
          <p className={styles.eyebrow}><i /> {order.fulfillment === "delivery" ? "DELIVERY DETAILS" : "PICKUP DETAILS"}</p>
          <h2>{order.fulfillment === "delivery" ? "Demo delivery" : "Demo pickup"}</h2>
          <dl>
            <div><dt>Name</dt><dd>{order.customer.fullName}</dd></div>
            <div><dt>Phone</dt><dd>{order.customer.phone}</dd></div>
            {order.customer.email && <div><dt>Email</dt><dd>{order.customer.email}</dd></div>}
            {order.fulfillment === "delivery" && <>
              <div><dt>Address</dt><dd>{order.customer.address}</dd></div>
              <div><dt>Area</dt><dd>{order.customer.area}</dd></div>
            </>}
            <div><dt>Payment preference</dt><dd>{order.payment === "cash-on-delivery" ? "Cash on Delivery (demo)" : "Pay at Pickup (demo)"}</dd></div>
            {order.customer.instructions && <div><dt>Instructions</dt><dd>{order.customer.instructions}</dd></div>}
          </dl>
          <div className={styles.costs}><div><span>Subtotal</span><strong>{money(order.subtotal)}</strong></div><div><span>{order.fulfillment === "delivery" ? "Delivery fee (demo placeholder)" : "Delivery fee (pickup)"}</span><strong>{money(order.deliveryFee)}</strong></div><div><span>Discount placeholder</span><strong>− {money(order.discount)}</strong></div><div className={styles.total}><span>Estimated total</span><strong>{money(order.total)}</strong></div></div>
        </aside>
      </div>
      <section className={styles.demoNotice}><strong>DEMO ONLY</strong><p>These details are stored in this browser tab for demonstration. No live order was sent, and no payment was processed.</p></section>
    </>
  );
}
