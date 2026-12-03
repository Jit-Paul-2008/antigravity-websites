import type { Metadata } from "next";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { HOTEL_INFO, LANDMARKS } from "@/data/site";
import { SplitHeadline } from "@/components/SplitHeadline";

export const metadata: Metadata = {
  title: `Location & Contact | ${HOTEL_INFO.name}`,
  description:
    "Find Hotel Lake Shilloi in Churches Colony, Notun Bosti, Dimapur, Nagaland — 2 minutes from City Tower and 1 km from Dimapur Railway Station.",
};

export default function ContactPage() {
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
            Location · Directions · Policies
          </p>
          <SplitHeadline
            text="Two minutes on foot from City Tower."
            className="h1-hero"
          />
        </div>
      </section>

      <section style={{ paddingBlock: "clamp(3.5rem, 6vw, 5.5rem)" }}>
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "clamp(2.5rem, 5vw, 4.5rem)",
          }}
        >
          <div data-reveal style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div>
              <p className="kicker" style={{ marginBottom: "0.75rem" }}>
                Address
              </p>
              <p
                className="font-display"
                style={{ fontSize: "1.6rem", lineHeight: 1.3, marginBottom: "0.75rem" }}
              >
                {HOTEL_INFO.address.street}, {HOTEL_INFO.address.district},{" "}
                {HOTEL_INFO.address.state} {HOTEL_INFO.address.postalCode}
              </p>
              <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
                Located along {HOTEL_INFO.address.landmark}, flanked by central
                Dimapur shops with free guest and valet parking on-site.
              </p>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.85rem",
                paddingTop: "1.5rem",
                borderTop: "1px solid var(--line)",
              }}
            >
              <p style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                <Phone size={17} style={{ color: "var(--accent)" }} />
                <a href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, "")}`} className="link-draw">
                  {HOTEL_INFO.phone}
                </a>
              </p>
              <p style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                <Clock size={17} style={{ color: "var(--accent)" }} />
                <span>
                  Check-in {HOTEL_INFO.checkIn} · Check-out {HOTEL_INFO.checkOut}
                </span>
              </p>
              <p style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                <MapPin size={17} style={{ color: "var(--accent)" }} />
                <span>Airport shuttle available (additional charge)</span>
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
              <a
                href={HOTEL_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Book Direct on Stayflexi
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div data-reveal style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div
              style={{
                padding: "1.75rem",
                backgroundColor: "var(--surface)",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--line)",
              }}
            >
              <p className="kicker" style={{ marginBottom: "1rem" }}>
                Nearby Landmarks & Transit
              </p>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.9rem",
                }}
              >
                {LANDMARKS.map((lm) => (
                  <li
                    key={lm.name}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      gap: "1rem",
                      paddingBottom: "0.75rem",
                      borderBottom: "1px solid var(--line)",
                    }}
                  >
                    <span style={{ fontWeight: 500 }}>{lm.name}</span>
                    <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                      {lm.distance} ({lm.mode})
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                padding: "1.75rem",
                backgroundColor: "var(--surface-elevated)",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--line)",
              }}
            >
              <p className="kicker" style={{ marginBottom: "0.85rem" }}>
                Property Policies
              </p>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.55rem",
                  fontSize: "0.92rem",
                  color: "var(--muted)",
                }}
              >
                <li>— Smoke-free property</li>
                <li>— 24-hour front desk, concierge & baggage storage</li>
                <li>— Languages spoken: English, Hindi</li>
                <li>— Accepts credit cards, debit cards & cash</li>
                <li>— Pets are not permitted</li>
                <li>— Note: property is not wheelchair accessible</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
