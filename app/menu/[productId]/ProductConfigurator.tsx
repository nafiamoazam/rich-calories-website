"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart, type CartOption } from "../../components/CartProvider";
import { getProductOptionGroups } from "../customization-options";
import type { MenuCategory, MenuProduct } from "../menu-data";
import styles from "./product.module.css";

export function ProductConfigurator({ product, category }: { product: MenuProduct; category: MenuCategory }) {
  const groups = useMemo(() => getProductOptionGroups(category.id), [category.id]);
  const [selected, setSelected] = useState<Record<string, string | string[]>>(() => Object.fromEntries(groups.map((group) => [group.name, group.kind === "check" ? [] : group.choices[0].label])));
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const { addItem } = useCart();

  const options = useMemo<CartOption[]>(() => groups.flatMap((group) => {
    const value = selected[group.name];
    const values = Array.isArray(value) ? value : [value];
    return values.filter((entry): entry is string => Boolean(entry)).map((entry) => {
      const choice = group.choices.find((candidate) => candidate.label === entry)!;
      return { name: group.name, value: entry, price: choice.add };
    });
  }), [groups, selected]);
  const unitPrice = product.price + options.reduce((sum, option) => sum + option.price, 0);

  function addToCart() {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) return;
    addItem({ product, quantity, options, unitPrice });
    setMessage(`${quantity} × ${product.name} added to your demo cart.`);
  }

  return (
    <>
      <div className={styles.productLayout}>
        <div className={styles.photoPanel}>
          <Image src={product.image} alt={product.imageAlt} fill unoptimized priority sizes="(max-width: 850px) 100vw, 55vw" className={styles.productPhoto} />
          <span className={styles.photoBadge}>ILLUSTRATIVE DEMO PHOTOGRAPHY</span>
          <span className={styles.photoIndex}>RICH CALORIES <i /> MENU CONCEPT</span>
        </div>
        <section className={styles.detailPanel} aria-labelledby="product-title">
          <p className={styles.eyebrow}>DEMO MENU ITEM <i /> {category.name.toUpperCase()}</p>
          <h1 id="product-title">{product.name}</h1>
          <p className={styles.description}>{product.description}</p>
          <div className={styles.basePrice}><span>DEMO BASE PRICE</span><strong>PKR {product.price.toLocaleString("en-PK")}</strong></div>
          <p className={styles.demoNotice}>This is an illustrative product and sample price, not verified Rich Calories menu information.</p>

          <div className={styles.optionsList}>
            {groups.map((group) => (
              <fieldset className={styles.optionGroup} key={group.name}>
                <legend>{group.name} <span>{group.kind === "check" ? "OPTIONAL" : "CHOOSE ONE"}</span></legend>
                <div className={styles.choiceList}>
                  {group.choices.map((choice) => {
                    const value = selected[group.name];
                    const active = Array.isArray(value) ? value.includes(choice.label) : value === choice.label;
                    return (
                      <label className={active ? `${styles.choice} ${styles.choiceActive}` : styles.choice} key={choice.label}>
                        <input
                          type={group.kind === "check" ? "checkbox" : "radio"}
                          name={group.name}
                          checked={active}
                          onChange={() => setSelected((current) => {
                            const existing = current[group.name];
                            if (group.kind !== "check") return { ...current, [group.name]: choice.label };
                            const values = Array.isArray(existing) ? existing : [];
                            return { ...current, [group.name]: values.includes(choice.label) ? values.filter((entry) => entry !== choice.label) : [...values, choice.label] };
                          })}
                        />
                        <span>{choice.label}</span>
                        {choice.add > 0 && <small>+ PKR {choice.add.toLocaleString("en-PK")}</small>}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <div className={styles.purchaseRow}>
            <div className={styles.quantityControl} aria-label="Quantity selector">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button>
              <output aria-live="polite">{quantity}</output>
              <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => Math.min(99, value + 1))}>+</button>
            </div>
            <button type="button" className={styles.addButton} onClick={addToCart}>Add to demo cart <span>PKR {(unitPrice * quantity).toLocaleString("en-PK")}</span></button>
          </div>
          <p className={styles.feedback} role="status" aria-live="polite">{message || "No order or payment is placed on this demo website."}</p>
          <Link className={styles.cartLink} href="/cart">View demo cart <span>→</span></Link>
        </section>
      </div>
    </>
  );
}
