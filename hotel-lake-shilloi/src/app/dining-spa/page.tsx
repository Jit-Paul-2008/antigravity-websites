import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { HOTEL_INFO, VENUES } from "@/data/site";
import { SplitHeadline } from "@/components/SplitHeadline";

export const metadata: Metadata = {
  title: `Dining, Rooftop Pool & Aram Spa | ${HOTEL_INFO.name}`,
  description:
    "Wild Orchid Restaurant, adult-only rooftop pool & bar, Aram Spa & Beauty, and banquet/conference spaces at Hotel Lake Shilloi, Dimapur.",
};

export default function DiningSpaPage() {
  return (
    <>
      <section
        style={{
          paddingTop: "clamp(3rem, 6vw, 5rem)",
          paddingBottom: "clamp(2.5rem, 4vw, 3.5rem)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="container">
          <p className="kicker" data-enter style={{ marginBottom: "0.85rem" }}>
            Dining · Rooftop · Wellness · Events
          </p>
          <SplitHeadline
            text="Wild Orchid, the rooftop pool, and Aram Spa."
            className="h1-hero"
          />
        </div>
      </section>

      <section style={{ paddingBlock: "clamp(3.5rem, 6vw, 5.5rem)" }}>
        <div
          className="container"
          style={{ display: "flex", flexDirection: "column", gap: "4.5rem" }}
        >
          {VENUES.map((venue, index) => (
            <article
              key={venue.id}
              data-reveal
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "clamp(2rem, 4vw, 3.5rem)",
                alignItems: "center",
                paddingBottom: index < VENUES.length - 1 ? "4.5rem" : 0,
                borderBottom:
                  index < VENUES.length - 1 ? "1px solid var(--line)" : "none",
              }}
            >
              <div
                className="photo-frame"
                style={{
                  aspectRatio: "16 / 10",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <img src={venue.image} alt={venue.imageAlt} />
              </div>

              <div>
                <p className="kicker" style={{ marginBottom: "0.6rem" }}>
                  {venue.kicker}
                </p>
                <h2 className="h2-editorial" style={{ marginBottom: "0.5rem" }}>
                  {venue.title}
                </h2>
                <p
                  style={{
                    color: "var(--accent)",
                    fontSize: "0.92rem",
                    fontWeight: 500,
                    marginBottom: "1rem",
                  }}
                >
                  {venue.subtitle}
                </p>
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: "1rem",
                    lineHeight: 1.68,
                    marginBottom: "1.5rem",
                  }}
                >
                  {venue.description}
                </p>

                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.55rem",
                    marginBottom: "1.75rem",
                  }}
                >
                  {venue.details.map((d) => (
                    <li
                      key={d}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.55rem",
                        fontSize: "0.92rem",
                      }}
                    >
                      <Check
                        size={15}
                        style={{ color: "var(--accent)", flexShrink: 0 }}
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={HOTEL_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-draw"
                  style={{ fontWeight: 600, color: "var(--accent)" }}
                >
                  Reserve Stay & Experiences
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
