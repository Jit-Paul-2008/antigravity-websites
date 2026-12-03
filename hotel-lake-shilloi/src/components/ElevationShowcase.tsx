"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { VENUES } from "@/data/site";

export function ElevationShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = VENUES[activeIndex];

  return (
    <section
      className="dark-section"
      style={{
        backgroundColor: "var(--dark-ground)",
        color: "var(--dark-ink)",
        paddingBlock: "clamp(4.5rem, 8vw, 7.5rem)",
      }}
    >
      <div className="container">
        <div
          data-reveal
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1.5rem",
            marginBottom: "clamp(2.5rem, 4vw, 3.5rem)",
            paddingBottom: "2rem",
            borderBottom: "1px solid var(--dark-line)",
          }}
        >
          <div>
            <p className="kicker" style={{ marginBottom: "0.75rem" }}>
              Life Inside the Hotel
            </p>
            <h2 className="h2-editorial" style={{ maxWidth: "18ch" }}>
              From Wild Orchid dining to twilight above City Tower.
            </h2>
          </div>

          <Link
            href="/dining-spa"
            className="btn-secondary"
            style={{ flexShrink: 0 }}
          >
            Full Dining & Spa Guide
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="elevation-grid">
          <div
            role="tablist"
            aria-label="Hotel venues and experiences"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            {VENUES.map((venue, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={venue.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    textAlign: "left",
                    padding: "1.25rem 1.35rem",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid",
                    borderColor: isSelected
                      ? "rgba(244, 239, 230, 0.35)"
                      : "var(--dark-line)",
                    backgroundColor: isSelected
                      ? "var(--dark-surface)"
                      : "transparent",
                    transition:
                      "background-color var(--dur-fast) ease, border-color var(--dur-fast) ease, transform var(--dur-fast) var(--ease-out)",
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      fontSize: "0.72rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--dark-muted)",
                      marginBottom: "0.35rem",
                    }}
                  >
                    {venue.kicker}
                  </span>
                  <span
                    className="font-display"
                    style={{
                      display: "block",
                      fontSize: "1.55rem",
                      fontWeight: 500,
                      lineHeight: 1.15,
                      color: isSelected ? "var(--dark-ink)" : "var(--dark-muted)",
                    }}
                  >
                    {venue.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            key={active.id}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "2rem",
              animation: "panelSettle 420ms var(--ease-out) both",
            }}
          >
            <div
              className="photo-frame"
              style={{
                aspectRatio: "16 / 10",
                borderRadius: "var(--radius-sm)",
                backgroundColor: "var(--dark-surface)",
              }}
            >
              <img src={active.image} alt={active.imageAlt} />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "1.75rem",
                alignItems: "start",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--dark-muted)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {active.subtitle}
                </p>
                <p
                  style={{
                    fontSize: "1rem",
                    lineHeight: 1.65,
                    color: "var(--dark-ink)",
                  }}
                >
                  {active.description}
                </p>
              </div>

              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.65rem",
                }}
              >
                {active.details.map((detail) => (
                  <li
                    key={detail}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.6rem",
                      fontSize: "0.9rem",
                      color: "var(--dark-muted)",
                    }}
                  >
                    <Check
                      size={15}
                      style={{ color: "#d68a6a", flexShrink: 0 }}
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .elevation-grid {
          display: grid;
          grid-template-columns: minmax(260px, 340px) 1fr;
          gap: clamp(2rem, 4vw, 3.5rem);
          align-items: start;
        }
        @media (max-width: 900px) {
          .elevation-grid {
            grid-template-columns: 1fr;
          }
        }
        @keyframes panelSettle {
          from {
            opacity: 0;
            transform: translateY(8px) scale(0.99);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes panelSettle {
            from {
              opacity: 1;
              transform: none;
            }
            to {
              opacity: 1;
              transform: none;
            }
          }
        }
      `}</style>
    </section>
  );
}
