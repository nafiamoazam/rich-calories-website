import Link from "next/link";

type SiteHeaderProps = {
  currentPage: "home" | "menu" | "about" | "contact" | "subpage";
};

const links = [
  { label: "Home", href: "/#home", page: "home" },
  { label: "Menu", href: "/menu", page: "menu" },
  { label: "About", href: "/about", page: "about" },
  { label: "Contact", href: "/contact", page: "contact" },
];

export function SiteHeader({ currentPage }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <Link className="brand" href="/#home" aria-label="RICH CALORIES home">
        <span className="brand-monogram" aria-hidden="true">RC</span>
        <span className="brand-wordmark">RICH <span>CALORIES</span></span>
      </Link>

      <nav className="main-nav" aria-label="Main navigation">
        {links.map((link) => {
          const isActive = link.page === currentPage;

          return (
            <Link
              key={link.label}
              className={isActive ? "nav-link active" : "nav-link"}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <Link className="header-cta" href={currentPage === "home" ? "/menu" : currentPage === "menu" ? "#menu-content" : "/menu#menu-content"}>
        Explore menu <span className="arrow-icon" aria-hidden="true">↗</span>
      </Link>
    </header>
  );
}
