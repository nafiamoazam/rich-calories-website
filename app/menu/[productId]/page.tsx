import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { allProducts, menuCategories } from "../menu-data";
import { ProductConfigurator } from "./ProductConfigurator";
import styles from "./product.module.css";

type Props = { params: Promise<{ productId: string }> };

export function generateStaticParams() {
  return allProducts.map(({ id }) => ({ productId: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { productId } = await params;
  const product = allProducts.find((item) => item.id === productId);
  return { title: product ? `${product.name} | RICH CALORIES Demo` : "Menu Item | RICH CALORIES" };
}

export default async function ProductPage({ params }: Props) {
  const { productId } = await params;
  const product = allProducts.find((item) => item.id === productId);
  const category = menuCategories.find((item) => item.products.some((productItem) => productItem.id === productId));
  if (!product || !category) notFound();
  const related = category.products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <main className={styles.page}>
      <SiteHeader currentPage="subpage" />
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/menu">Menu</Link><span>/</span><Link href={`/menu?category=${category.id}#category-${category.id}`}>{category.name}</Link><span>/</span><span aria-current="page">{product.name}</span>
        <Link className={styles.bag} href="/cart">Demo cart <span>→</span></Link>
      </nav>
      <ProductConfigurator product={product} category={category} />
      <section className={styles.related} aria-labelledby="related-heading">
        <div className={styles.relatedHeader}><div><p className={styles.eyebrow}>KEEP EXPLORING</p><h2 id="related-heading">More from <em>{category.name}</em></h2></div><Link href="/menu">Full menu <span>→</span></Link></div>
        <div className={styles.relatedGrid}>
          {related.map((item) => (
            <Link className={styles.relatedCard} key={item.id} href={`/menu/${item.id}`}>
              <div className={styles.relatedImage} style={{ backgroundImage: `url("${item.image}")` }} />
              <div><span>DEMO ITEM</span><h3>{item.name}</h3><p>PKR {item.price.toLocaleString("en-PK")}</p></div>
              <b aria-hidden="true">↗</b>
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
