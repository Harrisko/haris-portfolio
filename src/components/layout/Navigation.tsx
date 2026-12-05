"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          className="site-logo"
          href="#home"
          aria-label="Haris Vila, home"
          onClick={() => setIsMenuOpen(false)}
        >
          <Image
            className="site-logo__portrait"
            src="/images/potrait/haris-vila.webp"
            alt=""
            width={36}
            height={36}
            sizes="36px"
          />
          <span>HARIS VILA</span>
        </a>

        <nav className="desktop-navigation" aria-label="Main navigation">
          {navigationLinks.map(({ label, href }) => (
            <a className="navigation-link" href={href} key={label}>
              {label}
            </a>
          ))}
        </nav>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <nav
        className={`mobile-navigation${isMenuOpen ? " mobile-navigation--open" : ""}`}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        {navigationLinks.map(({ label, href }, index) => (
          <a
            className="mobile-navigation__link"
            href={href}
            key={label}
            onClick={() => setIsMenuOpen(false)}
            tabIndex={isMenuOpen ? 0 : -1}
            style={{ "--link-index": index } as CSSProperties}
          >
            <span className="mobile-navigation__index">0{index + 1}</span>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
