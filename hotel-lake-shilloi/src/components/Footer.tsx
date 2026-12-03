import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Clock } from "lucide-react";
import { HOTEL_INFO } from "@/data/site";

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--dark-ground)",
        color: "var(--dark-ink)",
        borderTop: "1px solid var(--dark-line)",
        paddingTop: "clamp(3.5rem, 6vw, 5.5rem)",
        paddingBottom: "2.5rem",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "2.5rem",
            paddingBottom: "3.5rem",
            borderBottom: "1px solid var(--dark-line)",
          }}
        >
          <div>
            <p className="kicker" style={{ color: "var(--dark-muted)", marginBottom: "0.85rem" }}>
              {HOTEL_INFO.category}
            </p>
            <h2
              className="font-display"
              style={{ fontSize: "2rem", fontWeight: 500, marginBottom: "0.75rem" }}
            >
              {HOTEL_INFO.name}
            </h2>
            <p style={{ color: "var(--dark-muted)", fontSize: "0.92rem", maxWidth: "34ch" }}>
              {HOTEL_INFO.tagline}
            </p>
          </div>

          <div>
            <p className="kicker" style={{ color: "var(--dark-muted)", marginBottom: "1rem" }}>
              Address & Arrival
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem", fontSize: "0.9rem" }}>
              <p style={{ display: "flex", gap: "0.55rem", color: "var(--dark-muted)" }}>
                <MapPin size={16} style={{ flexShrink: 0, marginTop: "3px" }} />
                <span>
                  {HOTEL_INFO.address.street}, {HOTEL_INFO.address.district},{" "}
                  {HOTEL_INFO.address.state} {HOTEL_INFO.address.postalCode}
                </span>
              </p>
              <p style={{ display: "flex", gap: "0.55rem", color: "var(--dark-muted)" }}>
                <Phone size={16} style={{ flexShrink: 0, marginTop: "3px" }} />
                <a href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, "")}`} className="link-draw">
                  {HOTEL_INFO.phone}
                </a>
              </p>
              <p style={{ display: "flex", gap: "0.55rem", color: "var(--dark-muted)" }}>
                <Clock size={16} style={{ flexShrink: 0, marginTop: "3px" }} />
                <span>
                  Check-in {HOTEL_INFO.checkIn} · Check-out {HOTEL_INFO.checkOut}
                </span>
              </p>
            </div>
          </div>

          <div>
            <p className="kicker" style={{ color: "var(--dark-muted)", marginBottom: "1rem" }}>
              Explore
            </p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.65rem", fontSize: "0.9rem" }}>
              <li>
                <Link href="/rooms" className="link-draw">
                  Rooms & Suites
                </Link>
              </li>
              <li>
                <Link href="/dining-spa" className="link-draw">
                  Wild Orchid, Rooftop Pool & Aram Spa
                </Link>
              </li>
              <li>
                <Link href="/contact" className="link-draw">
                  Location, Landmarks & Policies
                </Link>
              </li>
              <li>
                <a
                  href={HOTEL_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-draw"
                >
                  Official Stayflexi Booking <ArrowUpRight size={14} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: "1.75rem",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            fontSize: "0.8rem",
            color: "var(--dark-muted)",
          }}
        >
          <p>
            © {new Date().getFullYear()} {HOTEL_INFO.name} · Dimapur, Nagaland · Instagram{" "}
            {HOTEL_INFO.instagramHandle}
          </p>
          <p>
            Smoke-free property · English & Hindi spoken · Credit, debit & cash accepted
          </p>
        </div>
      </div>
    </footer>
  );
}
