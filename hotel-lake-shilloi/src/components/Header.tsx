"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { HOTEL_INFO } from "@/data/site";

const NAV_LINKS = [
  { href: "/rooms", label: "Rooms & Suites" },
  { href: "/dining-spa", label: "Dining & Spa" },
  { href: "/contact", label: "Location & Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "rgba(247, 244, 238, 0.92)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "74px",
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "2px",
          }}
        >
          <span
            className="font-display"
            style={{
              fontSize: "1.35rem",
              fontWeight: 600,
              letterSpacing: "-0.01em",
              lineHeight: 1,
            }}
          >
            {HOTEL_INFO.name}
          </span>
          <span
            style={{
              fontSize: "0.68rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--muted)",
            }}
          >
            Dimapur · Nagaland
          </span>
        </Link>

        <nav
          aria-label="Primary"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem",
          }}
          className="desktop-nav"
        >
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="link-draw"
                style={{
                  fontSize: "0.875rem",
                  fontWeight: active ? 600 : 400,
                  color: active ? "var(--ink)" : "var(--muted)",
                }}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={HOTEL_INFO.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: "0.65rem 1.25rem", fontSize: "0.825rem" }}
          >
            Book Direct
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          style={{
            padding: "0.5rem",
            color: "var(--ink)",
          }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          className="mobile-drawer"
          style={{
            borderTop: "1px solid var(--line)",
            backgroundColor: "var(--ground)",
            padding: "1.5rem var(--edge) 2rem",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.1rem",
            }}
          >
            <Link
              href="/"
              onClick={() => setOpen(false)}
              style={{ fontSize: "1.1rem", fontWeight: 500 }}
            >
              Overview
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ fontSize: "1.1rem", fontWeight: 500 }}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={HOTEL_INFO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ marginTop: "0.5rem", width: "100%" }}
            >
              Book Direct on Stayflexi
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}

      <style jsx>{`
        .mobile-menu-btn {
          display: none;
        }
        @media (max-width: 820px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: inline-flex !important;
          }
        }
      `}</style>
    </header>
  );
}
