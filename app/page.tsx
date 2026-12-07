import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ScrollReveal } from "./components/ScrollReveal";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { menuCategories } from "./menu/menu-data";

const featuredFood = [
  {
    name: "Pizza",
    note: "For the love of a great slice",
    image:
      "https://images.unsplash.com/photo-1682013951909-7e76b54cbdcf?auto=format&fit=crop&w=1400&q=88",
    alt: "Golden crust pepperoni pizza with melted cheese",
    size: "featured-large",
  },
  {
    name: "Burgers",
    note: "A proper stack of comfort",
    image:
      "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?auto=format&fit=crop&w=1100&q=88",
    alt: "Juicy double cheeseburger with melted cheddar",
    size: "",
  },
  {
    name: "Shawarma",
    note: "A little extra wrapped up",
    image:
      "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=1100&q=88",
    alt: "Freshly prepared shawarma wrap",
    size: "",
  },
];

function ArrowIcon() {
  return <span className="arrow-icon" aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main id="home" className="site-shell">
      <SiteHeader currentPage="home" />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-photo">
          <Image
            src="https://images.unsplash.com/photo-1607929298871-fbdcf7e84852?auto=format&fit=crop&w=1900&q=90"
            alt="Pepperoni pizza with melted cheese and a golden crust"
            fill
            preload
            unoptimized
            sizes="(max-width: 700px) 100vw, 68vw"
            className="hero-photo-image"
          />
        </div>
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span /> THE ART OF A GOOD CRAVING</p>
          <h1 id="hero-title" className="hero-title" aria-label="Crave it. Taste it. Love it.">
            <span className="title-line" style={{ "--line-index": 0 } as CSSProperties}>CRAVE IT.</span>
            <span className="title-line" style={{ "--line-index": 1 } as CSSProperties}>TASTE IT.</span>
            <span className="title-line title-accent" style={{ "--line-index": 2 } as CSSProperties}>LOVE IT.</span>
          </h1>
          <p className="hero-description">
            Bold comfort food, big golden moments, and a reason to gather around the table.
          </p>
          <Link className="primary-button" href="/menu">Explore menu <ArrowIcon /></Link>
          <div className="hero-signoff"><span /> RICH CALORIES <span className="signoff-dot">·</span> PRESENTATION DEMO</div>
        </div>
        <div className="hero-side-label" aria-hidden="true">MADE FOR THE MOMENT</div>
        <a className="scroll-cue" href="#featured"><span className="scroll-line" /> SCROLL TO SAVOR</a>
        <span className="hero-index" aria-hidden="true">01 <i /> 04</span>
      </section>

      <section id="featured" className="featured-section" aria-labelledby="featured-title">
        <ScrollReveal className="section-intro">
          <p className="eyebrow"><span /> FROM THE KITCHEN, WITH FEELING</p>
          <div className="intro-row">
            <h2 id="featured-title">The good stuff<br />speaks <em>for itself.</em></h2>
            <p>Big flavor deserves a little room to shine. Take a look at a few of the cravings on the menu.</p>
          </div>
        </ScrollReveal>

        <div className="food-gallery">
          {featuredFood.map((food, index) => (
            <ScrollReveal key={food.name} className={`food-card ${food.size}`} delay={index * 100}>
              <Link className="food-card-link" href="/menu" aria-label={`Explore ${food.name}`}>
                <Image
                  src={food.image}
                  alt={food.alt}
                  fill
                  unoptimized
                  sizes={index === 0 ? "(max-width: 700px) 100vw, 54vw" : "(max-width: 700px) 100vw, 32vw"}
                  className="food-card-image"
                />
                <span className="food-card-shade" aria-hidden="true" />
                <span className="food-card-content">
                  <span className="food-card-note">{food.note}</span>
                  <span className="food-card-name">{food.name}<ArrowIcon /></span>
                </span>
                <span className="food-card-number" aria-hidden="true">0{index + 1}</span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section id="menu" className="menu-section" aria-labelledby="menu-title">
        <ScrollReveal className="menu-heading">
          <div>
            <p className="eyebrow"><span /> FOLLOW YOUR APPETITE</p>
            <h2 id="menu-title">Find your <em>favorite.</em></h2>
          </div>
          <p>One craving at a time.</p>
        </ScrollReveal>
        <div className="category-grid">
          {menuCategories.map((category, index) => (
            <ScrollReveal key={category.id} delay={index * 45}>
              <Link className="category-link" href={`/menu?category=${category.id}#category-${category.id}`}>
                <span className="category-index">0{index + 1}</span>
                <span className="category-name">{category.name}</span>
                <span className="category-marker" aria-hidden="true">✳</span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
        <p className="menu-note">Presentation demo · Dish listings and prices are not shown.</p>
      </section>

      <section id="deals" className="deals-section" aria-labelledby="deals-title">
        <div className="deals-image" role="img" aria-label="Pizza prepared for sharing">
          <Image
            src="https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=1500&q=88"
            alt=""
            fill
            unoptimized
            sizes="(max-width: 700px) 100vw, 55vw"
            className="deals-photo"
          />
        </div>
        <div className="deals-content">
          <p className="eyebrow"><span /> THE DEALS EDITION</p>
          <p className="deals-overline">GOOD THINGS COME TOGETHER</p>
          <h2 id="deals-title">More to share.<br /><em>More to love.</em></h2>
          <p className="deals-copy">A little something for the table, the group chat, or your very well-deserved night in.</p>
          <a className="outline-button" href="#menu">Explore categories <ArrowIcon /></a>
          <span className="deal-disclaimer">Demo concept · No offer or price is being advertised.</span>
        </div>
        <span className="deals-watermark" aria-hidden="true">GOOD<br />TIMES</span>
      </section>

      <section id="about" className="about-section" aria-labelledby="about-title">
        <ScrollReveal className="about-inner">
          <p className="eyebrow"><span /> A TABLE FULL OF POSSIBILITY</p>
          <h2 id="about-title">Come hungry.<br /><em>Leave happier.</em></h2>
          <p>RICH CALORIES is a food shop presentation demo built around a simple idea: the best moments often start with something delicious in the middle of the table.</p>
          <a className="text-link" href="#menu">Find your next craving <ArrowIcon /></a>
        </ScrollReveal>
        <div className="about-mark" aria-hidden="true">RC<span>®</span></div>
      </section>

      <SiteFooter />
    </main>
  );
}
