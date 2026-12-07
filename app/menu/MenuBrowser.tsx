"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useCart } from "../components/CartProvider";
import { ScrollReveal } from "../components/ScrollReveal";
import {
  customerFavorites,
  getProductsByCategory,
  menuCategories,
  popularProducts,
  specialDeals,
  type MenuProduct,
} from "./menu-data";
import styles from "./menu.module.css";

type ProductCardProps = {
  product: MenuProduct;
  onAdd: (product: MenuProduct) => void;
  variant?: "popular" | "deal" | "favorite";
};

function ProductCard({ product, onAdd, variant }: ProductCardProps) {
  const variantClass = variant === "popular"
    ? styles.productCardPopular
    : variant === "deal"
      ? styles.productCardDeal
      : variant === "favorite"
        ? styles.productCardFavorite
        : "";

  return (
    <article className={`${styles.productCard} ${variantClass}`}>
      <Link className={styles.productImageWrap} href={`/menu/${product.id}`} aria-label={`View ${product.name} details`}>
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          unoptimized
          sizes="(max-width: 640px) 92vw, (max-width: 980px) 45vw, 25vw"
          className={styles.productImage}
        />
        <span className={styles.demoProductTag}>DEMO CONTENT</span>
        <span className={styles.productImageIndex} aria-hidden="true">RICH CALORIES <i /> DEMO</span>
      </Link>
      <div className={styles.productInfo}>
        <div className={styles.productTitleRow}>
          <h3><Link href={`/menu/${product.id}`}>{product.name}</Link></h3>
          <span className={styles.demoStamp}>DEMO ITEM</span>
        </div>
        <p>{product.description}</p>
        <div className={styles.productCardBottom}>
          <div className={styles.productPrice}>
            <span>DEMO PRICE</span>
            <strong>PKR {product.price.toLocaleString("en-PK")}</strong>
          </div>
          <button className={styles.addButton} type="button" onClick={() => onAdd(product)}>
            Add to Cart <span aria-hidden="true">+</span>
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductGrid({
  products,
  onAdd,
  variant,
}: {
  products: MenuProduct[];
  onAdd: (product: MenuProduct) => void;
  variant?: "popular" | "deal" | "favorite";
}) {
  const gridClass = variant === "popular"
    ? styles.productGridPopular
    : variant === "deal"
      ? styles.productGridDeals
      : variant === "favorite"
        ? styles.productGridFavorites
        : "";

  return (
    <div className={`${styles.productGrid} ${gridClass}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} variant={variant} />
      ))}
    </div>
  );
}

function SectionHeading({
  id,
  overline,
  title,
  accent,
  note,
}: {
  id?: string;
  overline: string;
  title: string;
  accent: string;
  note: string;
}) {
  return (
    <div className={styles.sectionHeading}>
      <div>
        <p className="eyebrow"><span /> {overline}</p>
        <h2 id={id}>{title} <em>{accent}</em></h2>
      </div>
      <p>{note}</p>
    </div>
  );
}

export function MenuBrowser({ initialCategory = menuCategories[0].id }: { initialCategory?: string }) {
  const searchParams = useSearchParams();
  const requestedCategory = searchParams.get("category");
  const requestedCategoryId = menuCategories.some((category) => category.id === requestedCategory)
    ? requestedCategory!
    : initialCategory;
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const activeId = selectedCategoryId ?? requestedCategoryId;
  const [cartMessage, setCartMessage] = useState("No orders are placed in this demo.");
  const { itemCount, addItem } = useCart();
  const activeCategory = menuCategories.find((category) => category.id === activeId) ?? menuCategories[0];

  function addToDemoBag(product: MenuProduct) {
    addItem({ product, quantity: 1, options: [], unitPrice: product.price });
    setCartMessage(`${product.name} added to the demo bag. This does not place an order.`);
  }

  return (
    <>
      <section id="menu-content" className={styles.catalogueSection} aria-labelledby="catalogue-title">
        <ScrollReveal className={styles.catalogueIntro}>
          <div>
            <p className="eyebrow"><span /> THE FULL DEMO CATALOGUE</p>
            <h2 id="catalogue-title">Choose your<br /><em>kind of craving.</em></h2>
          </div>
          <div className={styles.demoBag}>
            <span className={styles.bagLabel}>DEMO BAG</span>
            <strong>{itemCount.toString().padStart(2, "0")}</strong>
            <span className={styles.bagCaption}>ITEMS · NO CHECKOUT</span>
          </div>
        </ScrollReveal>

        <div className={styles.categoryNav} role="group" aria-label="Filter menu by category">
          {menuCategories.map((category, index) => (
            <button
              key={category.id}
              id={`category-${category.id}`}
              type="button"
              className={activeId === category.id ? `${styles.categoryButton} ${styles.categoryButtonActive}` : styles.categoryButton}
              aria-pressed={activeId === category.id}
              onClick={() => setSelectedCategoryId(category.id)}
            >
              <span>{`0${index + 1}`}</span>
              {category.name}
              <small>{category.products.length}</small>
            </button>
          ))}
        </div>

        <div className={styles.catalogueStatus} aria-live="polite">
          <span>{activeCategory.name}</span>
          <span>{activeCategory.products.length} DEMO ITEMS</span>
        </div>

        <div key={activeCategory.id} className={styles.filteredProducts}>
          <ProductGrid products={getProductsByCategory(activeId)} onAdd={addToDemoBag} />
        </div>
        <p className={styles.cartMessage} role="status" aria-live="polite">{cartMessage}</p>
      </section>

      <section className={styles.popularSection} aria-labelledby="popular-title">
        <ScrollReveal className={styles.sectionInner}>
          <SectionHeading
            id="popular-title"
            overline="THE CROWD-PLEASING EDIT"
            title="Start with the"
            accent="popular."
            note="Four demo favourites to set the mood. Every name, image pairing, and price is illustrative."
          />
          <ProductGrid products={popularProducts} onAdd={addToDemoBag} variant="popular" />
        </ScrollReveal>
      </section>

      <section className={styles.dealsSection} aria-labelledby="deals-title">
        <ScrollReveal className={styles.sectionInner}>
          <div className={styles.dealsMasthead}>
            <div>
              <p className="eyebrow"><span /> THE SHARING TABLE</p>
              <h2 id="deals-title">Special deals,<br /><em>demo edition.</em></h2>
            </div>
            <p>Made-up combinations for the showcase. The sample prices are clearly marked and are not actual offers.</p>
          </div>
          <ProductGrid products={specialDeals} onAdd={addToDemoBag} variant="deal" />
        </ScrollReveal>
      </section>

      <section className={styles.favoritesSection} aria-labelledby="favorites-title">
        <ScrollReveal className={styles.sectionInner}>
          <SectionHeading
            id="favorites-title"
            overline="A FEW MORE TO LOVE"
            title="Customer"
            accent="favourites."
            note="A visual collection for the demo. No customer ratings or sales claims are implied."
          />
          <ProductGrid products={customerFavorites} onAdd={addToDemoBag} variant="favorite" />
        </ScrollReveal>
      </section>

      <section className={styles.promoSection} aria-labelledby="promo-title">
        <div className={styles.promoGlow} aria-hidden="true" />
        <div className={styles.promoNumber} aria-hidden="true">RC<span>08</span></div>
        <div className={styles.promoCopy}>
          <p className="eyebrow"><span /> SOMETHING FOR THE WHOLE TABLE</p>
          <h2 id="promo-title">Bring on the<br /><em>good stuff.</em></h2>
          <p>Explore the demo deal collection, then imagine your own perfect spread.</p>
        </div>
        <a className={styles.promoButton} href="#menu-content" onClick={() => setSelectedCategoryId("special-deals")}>
          Explore demo deals <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section id="about" className={styles.restaurantSection} aria-labelledby="restaurant-title">
        <ScrollReveal className={styles.restaurantCopy}>
          <p className="eyebrow"><span /> THE RICH CALORIES IDEA</p>
          <h2 id="restaurant-title">Good food is<br />a <em>feeling.</em></h2>
          <p>
            RICH CALORIES is presented here as a restaurant website demo: a premium place to explore the mood, the menu categories, and a little visual inspiration. The product ideas and sample prices on this page are demonstration content only.
          </p>
        </ScrollReveal>
        <div className={styles.restaurantAside}>
          <span className={styles.asideRule} />
          <p>RICH CALORIES<br /><span>MENU CONCEPT · DEMO CONTENT</span></p>
        </div>
      </section>
    </>
  );
}
