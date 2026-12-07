import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "../components/ScrollReveal";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About | RICH CALORIES Demo",
  description: "Discover the Rich Calories food shop concept and its presentation menu.",
};

const foodCollection = [
  { name: "Pizza", line: "A slice for the centre of the table.", image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=1100&q=88", alt: "Freshly baked pizza with a golden crust" },
  { name: "Burgers", line: "A satisfying stack of comfort.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=88", alt: "Juicy burger with crisp lettuce and cheese" },
  { name: "Wraps", line: "Good things, neatly wrapped.", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=1000&q=88", alt: "A fresh wrap filled with colourful ingredients" },
  { name: "Sides", line: "A little something for the side.", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1000&q=88", alt: "Crisp golden fries ready to share" },
];

const reasons = [
  { number: "01", title: "A variety of choices", text: "Explore a broad mix of familiar favourites and different ways to follow a craving." },
  { number: "02", title: "Flavour-led ideas", text: "A menu concept built around bold combinations, comforting classics, and satisfying bites." },
  { number: "03", title: "An easy way to explore", text: "Browse by category and discover the menu at a pace that suits you." },
  { number: "04", title: "Made for any moment", text: "Find ideas for a quick bite, a shared table, or a relaxed night in." },
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <SiteHeader currentPage="about" />

      <section className={styles.hero} aria-labelledby="about-title">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2200&q=90"
          alt="Warmly lit restaurant dining room prepared for a meal"
          fill
          priority
          unoptimized
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}><i /> A FOOD SHOP PRESENTATION DEMO</p>
          <h1 id="about-title">More Than<br />Just <em>Great Food</em></h1>
          <p>Good food has a way of bringing a moment together. Rich Calories is a food shop concept made to celebrate the choices, flavours, and shared moments around the table.</p>
          <Link href="/menu" className={styles.heroButton}>Discover the menu <span aria-hidden="true">↗</span></Link>
        </div>
        <span className={styles.heroCaption}>RICH CALORIES <i /> THE MENU CONCEPT</span>
        <span className={styles.heroIndex}>01 <i /> 04</span>
      </section>

      <section className={styles.story} aria-labelledby="story-title">
        <ScrollReveal className={styles.storyCopy}>
          <p className={styles.eyebrow}><i /> THE IDEA BEHIND THE TABLE</p>
          <h2 id="story-title">A good meal can<br />make a moment <em>more.</em></h2>
          <p>Rich Calories brings together a simple idea: delicious food and an enjoyable meal belong side by side. This demo presents a place to explore that idea through a varied menu, warm details, and food made for sharing—or keeping all to yourself.</p>
          <p className={styles.storyNote}>A BRAND PRESENTATION CONCEPT <span>·</span> NO UNVERIFIED HISTORY OR CLAIMS</p>
        </ScrollReveal>
        <ScrollReveal className={styles.storyPhoto} delay={100}>
          <Image
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1300&q=88"
            alt="A colourful meal arranged across a shared dining table"
            fill
            unoptimized
            sizes="(max-width: 760px) 100vw, 48vw"
            className={styles.storyImage}
          />
          <span>GOOD FOOD, GOOD COMPANY</span>
        </ScrollReveal>
        <span className={styles.storyNumber} aria-hidden="true">01</span>
      </section>

      <section className={styles.foodSection} aria-labelledby="food-title">
        <ScrollReveal className={styles.foodHeading}>
          <div><p className={styles.eyebrow}><i /> SOMETHING FOR EVERY CRAVING</p><h2 id="food-title">A menu with<br /><em>room to explore.</em></h2></div>
          <p>From golden pizza and stacked burgers to fresh wraps and savoury sides, discover the food categories in this illustrative menu.</p>
        </ScrollReveal>
        <div className={styles.foodGrid}>
          {foodCollection.map((food, index) => (
            <ScrollReveal key={food.name} delay={index * 70} className={`${styles.foodCard} ${index === 0 ? styles.foodCardLarge : ""}`}>
              <Link href="/menu" className={styles.foodLink} aria-label={`Explore ${food.name} in the menu`}>
                <Image src={food.image} alt={food.alt} fill unoptimized sizes={index === 0 ? "(max-width: 700px) 100vw, 50vw" : "(max-width: 700px) 100vw, 25vw"} className={styles.foodImage} />
                <span className={styles.foodShade} aria-hidden="true" />
                <span className={styles.foodIndex}>0{index + 1} <i /> DEMO MENU</span>
                <span className={styles.foodText}><small>{food.line}</small><strong>{food.name}<b aria-hidden="true">↗</b></strong></span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
        <p className={styles.foodDisclaimer}>ILLUSTRATIVE FOOD PHOTOGRAPHY · DEMO MENU CATEGORIES</p>
      </section>

      <section className={styles.whySection} aria-labelledby="why-title">
        <div className={styles.whyBackdrop} aria-hidden="true" />
        <ScrollReveal className={styles.whyIntro}>
          <p className={styles.eyebrow}><i /> THE RICH CALORIES APPROACH</p>
          <h2 id="why-title">Why explore<br /><em>Rich Calories?</em></h2>
          <p>A thoughtful food-shop concept designed around choice, flavour, and the pleasure of sharing a meal.</p>
        </ScrollReveal>
        <div className={styles.reasonGrid}>
          {reasons.map((reason, index) => (
            <ScrollReveal key={reason.number} delay={index * 75} className={styles.reasonCard}>
              <span>{reason.number}</span><i aria-hidden="true" /><h3>{reason.title}</h3><p>{reason.text}</p>
            </ScrollReveal>
          ))}
        </div>
        <p className={styles.brandDisclaimer}>PRESENTATION LANGUAGE ONLY · NO SPECIFIC SERVICE OR BUSINESS CLAIMS ARE IMPLIED</p>
      </section>

      <section className={styles.menuCallout}>
        <div className={styles.calloutImage}>
          <Image src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=88" alt="A pizza served as part of a shared meal" fill unoptimized sizes="(max-width: 760px) 100vw, 50vw" className={styles.calloutPhoto} />
        </div>
        <div className={styles.calloutCopy}>
          <p className={styles.eyebrow}><i /> FIND YOUR NEXT FAVOURITE</p>
          <h2>Follow your<br /><em>appetite.</em></h2>
          <p>Take a look through the demo menu and find the category that sounds good right now.</p>
          <Link href="/menu" className={styles.heroButton}>Explore the menu <span aria-hidden="true">↗</span></Link>
          <span>RICH CALORIES · PRESENTATION DEMO</span>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
