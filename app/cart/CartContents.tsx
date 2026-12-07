"use client";

import Image from "next/image";
import Link from "next/link";
import { allProducts } from "../menu/menu-data";
import { useCart } from "../components/CartProvider";
import styles from "./cart.module.css";

const emptyCartPhoto = allProducts.find((product) => product.id === "ember-pepperoni")!;
const DEMO_DELIVERY_FEE = 0;
const DEMO_DISCOUNT = 0;

const money = (amount: number) => `PKR ${amount.toLocaleString("en-PK")}`;

export function CartContents() {
  const { items, subtotal, hydrated, setQuantity, removeItem, clearCart } = useCart();
  const total = subtotal + DEMO_DELIVERY_FEE - DEMO_DISCOUNT;

  if (!hydrated) return <div className={styles.loading} role="status">Preparing your demo cart…</div>;

  if (!items.length) return (
    <section className={styles.empty} aria-labelledby="empty-cart-title">
      <div className={styles.emptyPhoto}>
        <Image src={emptyCartPhoto.image} alt="Illustrative pizza from the Rich Calories demo menu" fill unoptimized sizes="(max-width: 700px) 82vw, 390px" />
        <span>FROM THE DEMO MENU</span>
      </div>
      <div className={styles.emptyCopy}>
        <span className={styles.sectionLabel}>YOUR DEMO BAG <i /></span>
        <h1 id="empty-cart-title">A little room<br /><em>for something good.</em></h1>
        <p>Your bag is empty for now. Explore the demo menu and add a craving to see it here.</p>
        <Link className={styles.primaryLink} href="/menu">Explore the menu <b aria-hidden="true">↗</b></Link>
        <span className={styles.emptyNote}>ILLUSTRATIVE MENU · NO ORDERS OR PAYMENTS</span>
      </div>
    </section>
  );

  return (
    <div className={styles.cartLayout}>
      <section className={styles.cartItems} aria-labelledby="cart-items-title">
        <div className={styles.listHeading}>
          <div><p className={styles.sectionLabel}>YOUR SELECTION <i /></p><h2 id="cart-items-title">In your <em>demo bag.</em></h2></div>
          <span>{items.reduce((count, item) => count + item.quantity, 0).toString().padStart(2, "0")} ITEMS</span>
        </div>
        <div className={styles.itemList}>
          {items.map((item) => (
            <article className={styles.cartItem} key={item.key}>
              <Link href={`/menu/${item.product.id}`} className={styles.itemImage} aria-label={`View ${item.product.name}`}>
                <Image src={item.product.image} alt={item.product.imageAlt} fill unoptimized sizes="(max-width: 600px) 92px, 145px" />
                <span>DEMO ITEM</span>
              </Link>
              <div className={styles.itemDetails}>
                <span className={styles.categoryLabel}>RICH CALORIES · DEMO MENU</span>
                <h3><Link href={`/menu/${item.product.id}`}>{item.product.name}</Link></h3>
                {item.options.length > 0 ? (
                  <ul className={styles.optionList} aria-label="Selected customizations">
                    {item.options.map((option, index) => (
                      <li key={`${item.key}-${option.name}-${option.value}-${index}`}>
                        <span>{option.name}: {option.value}</span>
                        {option.price > 0 && <small>+ {money(option.price)}</small>}
                      </li>
                    ))}
                  </ul>
                ) : <p className={styles.standardChoice}>Standard selection</p>}
                <div className={styles.itemControls}>
                  <div className={styles.quantityControl} aria-label={`Quantity of ${item.product.name}`}>
                    <button type="button" aria-label={`Decrease ${item.product.name} quantity`} disabled={item.quantity <= 1} onClick={() => setQuantity(item.key, item.quantity - 1)}>−</button>
                    <output aria-live="polite">{item.quantity}</output>
                    <button type="button" aria-label={`Increase ${item.product.name} quantity`} disabled={item.quantity >= 99} onClick={() => setQuantity(item.key, item.quantity + 1)}>+</button>
                  </div>
                  <div className={styles.linePrice}><span>{money(item.unitPrice)} / item</span><strong>{money(item.unitPrice * item.quantity)}</strong></div>
                </div>
              </div>
              <button className={styles.remove} type="button" onClick={() => removeItem(item.key)} aria-label={`Remove ${item.product.name} from cart`}>×</button>
            </article>
          ))}
        </div>
        <div className={styles.listActions}>
          <Link href="/menu" className={styles.continueLink}><span aria-hidden="true">←</span> Continue shopping</Link>
          <button type="button" className={styles.clearButton} onClick={clearCart}>Clear demo cart</button>
        </div>
      </section>

      <aside className={styles.summary} aria-labelledby="summary-title">
        <p className={styles.sectionLabel}>A QUICK RECAP <i /></p>
        <h2 id="summary-title">Order <em>summary.</em></h2>
        <div className={styles.summaryLine}><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
        <div className={styles.summaryLine}><span>Delivery <small>DEMO PLACEHOLDER</small></span><strong>{money(DEMO_DELIVERY_FEE)}</strong></div>
        <div className={styles.summaryLine}><span>Discount <small>NOT CONFIGURED</small></span><strong>− {money(DEMO_DISCOUNT)}</strong></div>
        <div className={styles.summaryTotal}><span>Estimated total</span><strong>{money(total)}</strong></div>
        <p className={styles.disclaimer}>Delivery and discount are unconfigured demo placeholders. Final costs are not available in this presentation demo.</p>
        <Link href="/checkout" className={styles.checkoutButton}>Proceed to checkout <span aria-hidden="true">↗</span></Link>
        <div className={styles.safeNote}><span aria-hidden="true">✳</span> DEMO ONLY · NO CUSTOMER DETAILS OR PAYMENTS</div>
      </aside>
    </div>
  );
}
