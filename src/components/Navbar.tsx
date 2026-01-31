"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#science", label: "The Science" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

// SVG Logo component for navbar (charcoal on light background)
function LogoLight() {
  return (
    <svg viewBox="0 0 180 80" className="h-12 w-auto" aria-label="The Dog Formula">
      {/* THE */}
      <text
        x="90"
        y="18"
        textAnchor="middle"
        className="fill-charcoal"
        style={{
          fontFamily: 'var(--font-satoshi)',
          fontSize: '12px',
          fontWeight: 500,
          letterSpacing: '0.15em',
        }}
      >
        THE
      </text>

      {/* D */}
      <text
        x="32"
        y="52"
        textAnchor="middle"
        className="fill-charcoal"
        style={{
          fontFamily: 'var(--font-satoshi)',
          fontSize: '38px',
          fontWeight: 900,
        }}
      >
        D
      </text>

      {/* O (circle with dachshund) */}
      <circle cx="90" cy="40" r="20" className="fill-charcoal" />
      <g transform="translate(90, 40)">
        {/* Dachshund silhouette - cream colored inside the O */}
        <ellipse cx="-12" cy="-2" rx="3" ry="4" className="fill-cream" />
        <path
          d="M-10 0 Q-8 -2 -4 -2 L12 -2 Q16 -2 18 0 Q20 2 18 4 Q16 5 14 4 L12 2 Q10 2 8 3 L6 4 Q4 4 4 2 L-4 2 Q-6 2 -6 4 L-6 6 Q-8 6 -10 4 Q-12 2 -10 0 Z"
          className="fill-cream"
        />
      </g>

      {/* G */}
      <text
        x="148"
        y="52"
        textAnchor="middle"
        className="fill-charcoal"
        style={{
          fontFamily: 'var(--font-satoshi)',
          fontSize: '38px',
          fontWeight: 900,
        }}
      >
        G
      </text>

      {/* FORMULA */}
      <text
        x="90"
        y="72"
        textAnchor="middle"
        className="fill-charcoal"
        style={{
          fontFamily: 'var(--font-satoshi)',
          fontSize: '16px',
          fontWeight: 700,
          letterSpacing: '0.02em',
        }}
      >
        FORMULA
      </text>
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-charcoal-100/50"
        : "bg-white/70 backdrop-blur-md"
        }`}
    >
      <div className="container-width section-padding">
        <div className="flex h-20 items-center justify-between">
          <Link
            href="/"
            className="hover:opacity-80 transition-opacity"
            aria-label="The Dog Formula - Home"
          >
            <LogoLight />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex md:items-center md:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-medium text-charcoal-600 hover:text-charcoal transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#waitlist"
              onClick={(e) => scrollToSection(e, "#waitlist")}
              className="btn-primary"
            >
              Join Waitlist
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-charcoal"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile nav */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-80 pb-6" : "max-h-0"
            }`}
        >
          <div className="flex flex-col gap-4 pt-4 border-t border-charcoal-100">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-base font-medium text-charcoal-600 hover:text-charcoal transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#waitlist"
              onClick={(e) => scrollToSection(e, "#waitlist")}
              className="btn-primary w-fit mt-2"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export { LogoLight };
