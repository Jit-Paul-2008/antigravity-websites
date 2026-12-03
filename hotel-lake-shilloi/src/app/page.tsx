import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Star,
  Wifi,
  Car,
  Utensils,
  Sparkles,
  Waves,
  ShieldCheck,
} from "lucide-react";
import {
  HOTEL_INFO,
  ROOMS,
  LANDMARKS,
  GUEST_QUOTES,
  SUSTAINABILITY_PILLARS,
  asset,
} from "@/data/site";
import { SplitHeadline } from "@/components/SplitHeadline";
import { ElevationShowcase } from "@/components/ElevationShowcase";

const QUICK_AMENITIES = [
  { icon: Waves, label: "Rooftop Pool & Bar" },
  { icon: Utensils, label: "Wild Orchid Restaurant" },
  { icon: Sparkles, label: "Aram Spa & Beauty" },
  { icon: Wifi, label: "Free High-Speed Wi-Fi" },
  { icon: Car, label: "Free Valet & Parking" },
  { icon: ShieldCheck, label: "On-Site Power Backup" },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO — One section on the first screen */}
      <section
        style={{
          paddingTop: "clamp(2.5rem, 5vw, 4.5rem)",
          paddingBottom: "clamp(3.5rem, 6vw, 5.5rem)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "clamp(2rem, 4vw, 3.25rem)",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
                gap: "2rem",
                alignItems: "end",
              }}
            >
              <div>
                <p
                  className="kicker"
                  data-enter
                  style={{ marginBottom: "1rem" }}
                >
                  {HOTEL_INFO.category} · {HOTEL_INFO.address.district}
                </p>
                <SplitHeadline
                  text="Stillness above the heart of Dimapur."
                  className="h1-hero"
                />
              </div>

              <div
                data-enter
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.35rem",
                  maxWidth: "46ch",
                  justifySelf: "start",
                }}
              >
                <p
                  style={{
                    fontSize: "1.05rem",
                    lineHeight: 1.6,
                    color: "var(--muted)",
                  }}
                >
                  {HOTEL_INFO.tagline} Two minutes on foot from City Tower and 1
                  km from Dimapur Railway Station.
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.85rem",
                    alignItems: "center",
                  }}
                >
                  <a
                    href={HOTEL_INFO.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Reserve Your Stay
                    <ArrowUpRight size={16} />
                  </a>
                  <Link href="/rooms" className="btn-secondary">
                    Explore Rooms
                  </Link>
                </div>
              </div>
            </div>

            <div
              data-enter
              className="photo-frame"
              style={{
                aspectRatio: "16 / 9",
                maxHeight: "640px",
                width: "100%",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <img
                src={asset("/images/rooftop-pool.jpg")}
                alt="Hotel Lake Shilloi rooftop terrace pool at golden-hour dusk in Dimapur"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARRIVAL & LOCATION — Asymmetric Editorial Band */}
      <section
        style={{
          paddingBlock: "clamp(4rem, 7vw, 6.5rem)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "clamp(2.25rem, 5vw, 4.5rem)",
              alignItems: "center",
            }}
          >
            <div
              data-reveal
              className="photo-frame"
              style={{
                aspectRatio: "4 / 3",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <img
                src={asset("/images/lobby-lounge.jpg")}
                alt="Hotel Lake Shilloi reception and lobby lounge in Dimapur"
              />
            </div>

            <div data-reveal>
              <p className="kicker" style={{ marginBottom: "0.85rem" }}>
                Central Dimapur · Location 4.0 / 5
              </p>
              <h2 className="h2-editorial" style={{ marginBottom: "1.25rem" }}>
                Warm hospitality steps from City Tower.
              </h2>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: "1rem",
                  lineHeight: 1.7,
                  marginBottom: "2rem",
                }}
              >
                {HOTEL_INFO.description}
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "1rem 1.5rem",
                  paddingTop: "1.5rem",
                  borderTop: "1px solid var(--line)",
                }}
              >
                {QUICK_AMENITIES.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.65rem",
                      fontSize: "0.9rem",
                      fontWeight: 500,
                    }}
                  >
                    <Icon
                      size={17}
                      strokeWidth={1.6}
                      style={{ color: "var(--accent)", flexShrink: 0 }}
                    />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ROOMS & SUITES — Clean 3-Column Grid */}
      <section
        style={{
          paddingBlock: "clamp(4rem, 7vw, 6.5rem)",
          backgroundColor: "var(--surface)",
          borderBottom: "1px solid var(--line)",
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
              marginBottom: "clamp(2.25rem, 4vw, 3.25rem)",
            }}
          >
            <div>
              <p className="kicker" style={{ marginBottom: "0.75rem" }}>
                Accommodations
              </p>
              <h2 className="h2-editorial">Rooms & Suites</h2>
            </div>
            <Link href="/rooms" className="link-draw" style={{ fontWeight: 500 }}>
              View all room categories & rates
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "1.75rem",
            }}
          >
            {ROOMS.map((room) => (
              <article
                key={room.id}
                data-reveal
                className="card-lift"
                style={{
                  backgroundColor: "var(--ground)",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-sm)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div className="photo-frame" style={{ aspectRatio: "4 / 3" }}>
                  <img src={room.image} alt={room.imageAlt} />
                </div>

                <div
                  style={{
                    padding: "1.5rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      gap: "0.75rem",
                    }}
                  >
                    <span className="kicker">{room.rateNote}</span>
                  </div>
                  <h3 className="h3-editorial">{room.name}</h3>
                  <p
                    style={{
                      fontSize: "0.92rem",
                      color: "var(--muted)",
                      lineHeight: 1.6,
                    }}
                  >
                    {room.description}
                  </p>
                  <div
                    style={{
                      marginTop: "auto",
                      paddingTop: "1rem",
                      borderTop: "1px solid var(--line)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: "0.85rem",
                    }}
                  >
                    <span style={{ color: "var(--muted)" }}>{room.bedding}</span>
                    <a
                      href={HOTEL_INFO.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-draw"
                      style={{ fontWeight: 600, color: "var(--accent)" }}
                    >
                      Book
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE ELEVATION SHOWCASE (Dark Twilight Band) */}
      <ElevationShowcase />

      {/* 5. GUEST VOICES & PROXIMITY */}
      <section
        style={{
          paddingBlock: "clamp(4rem, 7vw, 6.5rem)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "clamp(2.5rem, 5vw, 4.5rem)",
            }}
          >
            {/* Left: Guest Ratings */}
            <div data-reveal>
              <p className="kicker" style={{ marginBottom: "0.75rem" }}>
                Verified Guest Reviews
              </p>
              <h2 className="h2-editorial" style={{ marginBottom: "1.25rem" }}>
                3.9 / 5 across {HOTEL_INFO.rating.googleCount} Google reviews.
              </h2>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: "0.95rem",
                  marginBottom: "1.75rem",
                }}
              >
                Also rated {HOTEL_INFO.rating.tripadvisorScore} / 5 on
                Tripadvisor ({HOTEL_INFO.rating.tripadvisorCount} reviews).
                Guests consistently highlight our central City Tower location,
                warm reception, breakfast buffet, and Aram Spa.
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.65rem",
                  maxWidth: "380px",
                }}
              >
                {HOTEL_INFO.rating.breakdown.map((row) => (
                  <div
                    key={row.stars}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "52px 1fr 40px",
                      alignItems: "center",
                      gap: "0.75rem",
                      fontSize: "0.85rem",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.25rem",
                        color: "var(--muted)",
                      }}
                    >
                      {row.stars}
                      <Star size={12} fill="currentColor" />
                    </span>
                    <div
                      style={{
                        height: "6px",
                        backgroundColor: "var(--surface)",
                        borderRadius: "999px",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${row.percent}%`,
                          height: "100%",
                          backgroundColor: "var(--accent)",
                        }}
                      />
                    </div>
                    <span style={{ textAlign: "right", color: "var(--muted)" }}>
                      {row.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Quotes & Landmarks */}
            <div
              data-reveal
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
              }}
            >
              {GUEST_QUOTES.map((item) => (
                <blockquote
                  key={item.topic}
                  style={{
                    padding: "1.35rem 1.5rem",
                    backgroundColor: "var(--surface-elevated)",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <p
                    className="font-display"
                    style={{
                      fontSize: "1.28rem",
                      lineHeight: 1.38,
                      marginBottom: "0.6rem",
                    }}
                  >
                    “{item.quote}”
                  </p>
                  <footer className="kicker">{item.topic}</footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Nearby Landmarks Strip */}
          <div
            data-reveal
            style={{
              marginTop: "clamp(3rem, 5vw, 4.5rem)",
              paddingTop: "2.5rem",
              borderTop: "1px solid var(--line)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                flexWrap: "wrap",
                gap: "1rem",
                marginBottom: "1.5rem",
              }}
            >
              <p className="kicker">Around Dimapur</p>
              <Link href="/contact" className="link-draw" style={{ fontSize: "0.88rem" }}>
                Directions & Check-in Details
                <ArrowUpRight size={14} />
              </Link>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1rem",
              }}
            >
              {LANDMARKS.map((lm) => (
                <div
                  key={lm.name}
                  style={{
                    padding: "1.1rem 1.25rem",
                    backgroundColor: "var(--surface)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      color: "var(--accent)",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: "0.3rem",
                    }}
                  >
                    {lm.distance} · {lm.mode}
                  </p>
                  <p style={{ fontSize: "0.95rem", fontWeight: 500 }}>
                    {lm.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SUSTAINABILITY & DIRECT BOOKING CTA */}
      <section
        style={{
          paddingBlock: "clamp(4rem, 7vw, 6.5rem)",
          backgroundColor: "var(--surface)",
        }}
      >
        <div className="container">
          <div
            data-reveal
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "2rem",
              paddingBottom: "3.5rem",
              borderBottom: "1px solid var(--line)",
            }}
          >
            {SUSTAINABILITY_PILLARS.map((pillar) => (
              <div key={pillar.title}>
                <p className="kicker" style={{ marginBottom: "0.85rem" }}>
                  {pillar.title}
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
                  {pillar.items.map((it) => (
                    <li key={it}>— {it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            data-reveal
            style={{
              paddingTop: "3.5rem",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "2rem",
            }}
          >
            <div>
              <p className="kicker" style={{ marginBottom: "0.65rem" }}>
                Direct Reservations
              </p>
              <h2 className="h2-editorial" style={{ maxWidth: "18ch" }}>
                Plan your stay in central Dimapur.
              </h2>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
              <a
                href={HOTEL_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Book Official Rate on Stayflexi
                <ArrowUpRight size={16} />
              </a>
              <a
                href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, "")}`}
                className="btn-secondary"
              >
                <MapPin size={16} />
                Call {HOTEL_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
