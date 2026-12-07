"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { useCart } from "../components/CartProvider";
import { validateCustomerDetails, type FieldErrors, type FormValues, type Fulfillment } from "./form-validation";
import { DEMO_DELIVERY_FEE, DEMO_DISCOUNT, DEMO_ORDER_STORAGE_KEY, verifyCartForCheckout, type DemoOrder } from "./order-validation";
import styles from "./checkout.module.css";

const initialValues: FormValues = { fullName: "", phone: "", email: "", address: "", area: "", instructions: "" };
const money = (amount: number) => `PKR ${amount.toLocaleString("en-PK")}`;

export function CheckoutForm() {
  const router = useRouter();
  const { items, hydrated, clearCart } = useCart();
  const [fulfillment, setFulfillment] = useState<Fulfillment>("delivery");
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formMessage, setFormMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const cart = useMemo(() => verifyCartForCheckout(items), [items]);
  const payment = fulfillment === "delivery" ? "cash-on-delivery" : "pay-at-pickup";
  const deliveryFee = fulfillment === "delivery" ? DEMO_DELIVERY_FEE : 0;
  const subtotal = cart.ok ? cart.subtotal : 0;
  const estimatedTotal = subtotal + deliveryFee - DEMO_DISCOUNT;

  function update<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFormMessage("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;
    if (!hydrated || !cart.ok) {
      setFormMessage(cart.ok ? "Your cart is still loading. Please try again." : cart.message);
      return;
    }

    const nextErrors = validateCustomerDetails(values, fulfillment);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setFormMessage("Please review the highlighted fields before continuing.");
      const firstInvalid = Object.keys(nextErrors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    try {
      const reference = `RC-DEMO-${crypto.randomUUID().replaceAll("-", "").toUpperCase()}`;
      const order: DemoOrder = {
        reference,
        createdAt: new Date().toISOString(),
        fulfillment,
        payment,
        customer: {
          fullName: values.fullName.trim(), phone: values.phone.trim(), email: values.email.trim(),
          address: fulfillment === "delivery" ? values.address.trim() : "",
          area: fulfillment === "delivery" ? values.area.trim() : "",
          instructions: values.instructions.trim(),
        },
        lines: cart.lines,
        subtotal: cart.subtotal,
        deliveryFee,
        discount: DEMO_DISCOUNT,
        total: cart.subtotal + deliveryFee - DEMO_DISCOUNT,
      };
      sessionStorage.setItem(DEMO_ORDER_STORAGE_KEY, JSON.stringify(order));
      clearCart();
      router.push("/checkout/confirmation");
    } catch {
      submittingRef.current = false;
      setSubmitting(false);
      setFormMessage("This browser could not save the demo confirmation. Please check storage settings and try again.");
    }
  }

  if (!hydrated) return <div className={styles.loading} role="status">Preparing demo checkout…</div>;
  if (!cart.ok) return (
    <section className={styles.emptyState}>
      <span className={styles.sectionLabel}>DEMO CART NEEDED <i /></span>
      <h2>Your cart needs<br /><em>a little attention.</em></h2>
      <p>{cart.message}</p>
      <Link href="/cart" className={styles.secondaryButton}>Review your cart <span>←</span></Link>
    </section>
  );

  return (
    <div className={styles.checkoutGrid}>
      <form className={styles.form} ref={formRef} onSubmit={submit} noValidate>
        <section className={styles.formSection} aria-labelledby="fulfillment-title">
          <div className={styles.sectionHeading}><span>01</span><div><h2 id="fulfillment-title">How would you like it?</h2><p>Choose a demo fulfillment option.</p></div></div>
          <fieldset className={styles.choiceCards}>
            <legend className={styles.srOnly}>Delivery or pickup</legend>
            <label className={fulfillment === "delivery" ? `${styles.fulfillmentCard} ${styles.choiceSelected}` : styles.fulfillmentCard}>
              <input type="radio" name="fulfillment" value="delivery" checked={fulfillment === "delivery"} onChange={() => { setFulfillment("delivery"); setFormMessage(""); }} />
              <span className={styles.choiceIcon} aria-hidden="true">⌂</span><span className={styles.choiceCopy}><strong>Home delivery</strong><small>Enter a demo delivery address</small></span><span className={styles.radioMark} aria-hidden="true" />
            </label>
            <label className={fulfillment === "pickup" ? `${styles.fulfillmentCard} ${styles.choiceSelected}` : styles.fulfillmentCard}>
              <input type="radio" name="fulfillment" value="pickup" checked={fulfillment === "pickup"} onChange={() => { setFulfillment("pickup"); setFormMessage(""); }} />
              <span className={styles.choiceIcon} aria-hidden="true">↗</span><span className={styles.choiceCopy}><strong>Self-pickup</strong><small>Pickup details are not configured</small></span><span className={styles.radioMark} aria-hidden="true" />
            </label>
          </fieldset>
          <p className={styles.configNote}>Delivery areas, pickup location, and any related fees are unverified demo placeholders.</p>
        </section>

        <section className={styles.formSection} aria-labelledby="contact-title">
          <div className={styles.sectionHeading}><span>02</span><div><h2 id="contact-title">Your details</h2><p>Use sample information only. This stays in this browser session.</p></div></div>
          <div className={styles.fieldsGrid}>
            <label className={styles.field} htmlFor="fullName"><span>Full name <b>*</b></span><input id="fullName" name="fullName" autoComplete="name" value={values.fullName} onChange={(event) => update("fullName", event.target.value)} placeholder="e.g. Alex Morgan" aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? "fullName-error" : undefined} />{errors.fullName && <small id="fullName-error" className={styles.fieldError}>{errors.fullName}</small>}</label>
            <label className={styles.field} htmlFor="phone"><span>Phone number <b>*</b></span><input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={(event) => update("phone", event.target.value)} placeholder="e.g. +92 300 1234567" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} />{errors.phone && <small id="phone-error" className={styles.fieldError}>{errors.phone}</small>}</label>
            <label className={styles.field} htmlFor="email"><span>Email address <small>OPTIONAL</small></span><input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={(event) => update("email", event.target.value)} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />{errors.email && <small id="email-error" className={styles.fieldError}>{errors.email}</small>}</label>
            {fulfillment === "delivery" && <>
              <label className={`${styles.field} ${styles.fieldWide}`} htmlFor="address"><span>Delivery address <b>*</b></span><input id="address" name="address" autoComplete="street-address" value={values.address} onChange={(event) => update("address", event.target.value)} placeholder="House, street, and nearby landmark" aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? "address-error" : undefined} />{errors.address && <small id="address-error" className={styles.fieldError}>{errors.address}</small>}</label>
              <label className={styles.field} htmlFor="area"><span>Area / neighbourhood <b>*</b></span><input id="area" name="area" autoComplete="address-level2" value={values.area} onChange={(event) => update("area", event.target.value)} placeholder="Your area" aria-invalid={Boolean(errors.area)} aria-describedby={errors.area ? "area-error" : undefined} />{errors.area && <small id="area-error" className={styles.fieldError}>{errors.area}</small>}</label>
            </>}
            <label className={`${styles.field} ${styles.fieldWide}`} htmlFor="instructions"><span>Additional instructions <small>OPTIONAL</small></span><textarea id="instructions" name="instructions" rows={3} maxLength={400} value={values.instructions} onChange={(event) => update("instructions", event.target.value)} placeholder="Anything helpful for this demo delivery?" aria-invalid={Boolean(errors.instructions)} aria-describedby={errors.instructions ? "instructions-error" : "instructions-hint"} />{errors.instructions ? <small id="instructions-error" className={styles.fieldError}>{errors.instructions}</small> : <small id="instructions-hint" className={styles.fieldHint}>{values.instructions.length}/400 characters</small>}</label>
          </div>
        </section>

        <section className={styles.formSection} aria-labelledby="payment-title">
          <div className={styles.sectionHeading}><span>03</span><div><h2 id="payment-title">Payment preference</h2><p>Demo selection only. No payment will be taken.</p></div></div>
          <div className={`${styles.paymentCard} ${styles.choiceSelected}`}><span className={styles.paymentIcon} aria-hidden="true">✳</span><span><strong>{fulfillment === "delivery" ? "Cash on Delivery" : "Pay at Pickup"}</strong><small>{fulfillment === "delivery" ? "Shown as a demo preference only" : "Shown as a demo preference only"}</small></span><span className={styles.selectedPill}>SELECTED</span></div>
        </section>

        {formMessage && <p className={styles.formMessage} role="alert">{formMessage}</p>}
        <button type="submit" className={styles.placeOrder} disabled={submitting || !cart.ok}>{submitting ? "Saving demo confirmation…" : "Place Demo Order"}<span aria-hidden="true">↗</span></button>
        <p className={styles.formFootnote}>Your sample details are saved only in this browser session for the confirmation screen. No business receives this information.</p>
      </form>

      <aside className={styles.summary} aria-labelledby="order-summary-title">
        <div className={styles.summaryHeading}><div><span className={styles.sectionLabel}>A FINAL LOOK <i /></span><h2 id="order-summary-title">Your <em>order.</em></h2></div><Link href="/cart">Edit cart</Link></div>
        <div className={styles.summaryItems}>
          {cart.lines.map((line) => (
            <article className={styles.summaryItem} key={`${line.product.id}:${line.options.map((option) => `${option.name}=${option.value}`).join("|")}`}>
              <div className={styles.summaryImage}><Image src={line.product.image} alt={line.product.imageAlt} fill unoptimized sizes="72px" /></div>
              <div className={styles.summaryItemCopy}><strong>{line.product.name}</strong><span>Qty {line.quantity} · {money(line.unitPrice)} each</span>{line.options.length > 0 && <small>{line.options.map((option) => `${option.name}: ${option.value}`).join(" · ")}</small>}</div>
              <b>{money(line.lineTotal)}</b>
            </article>
          ))}
        </div>
        <div className={styles.totals}>
          <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
          <div><span>Delivery fee<small>{fulfillment === "delivery" ? "DEMO PLACEHOLDER" : "NOT APPLICABLE TO PICKUP"}</small></span><strong>{money(deliveryFee)}</strong></div>
          <div><span>Discount <small>NOT CONFIGURED</small></span><strong>− {money(DEMO_DISCOUNT)}</strong></div>
          <div className={styles.estimated}><span>Estimated total</span><strong>{money(estimatedTotal)}</strong></div>
        </div>
        <p className={styles.summaryNote}>All menu prices are demo content. Delivery fee and discount remain unconfigured placeholders.</p>
        <Link className={styles.backToCart} href="/cart"><span>←</span> Return to cart</Link>
      </aside>
    </div>
  );
}
