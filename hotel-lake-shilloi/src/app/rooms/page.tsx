import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { HOTEL_INFO, ROOMS } from "@/data/site";
import { SplitHeadline } from "@/components/SplitHeadline";

export const metadata: Metadata = {
  title: `Rooms & Suites | ${HOTEL_INFO.name}`,
  description:
    "Explore Deluxe Double or Twin Rooms, Upgraded Suites, and Family Rooms at Hotel Lake Shilloi in central Dimapur, Nagaland.",
};

export default function RoomsPage() {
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
            Accommodations · Check-in {HOTEL_INFO.checkIn} / Check-out{" "}
            {HOTEL_INFO.checkOut}
          </p>
          <SplitHeadline
            text="Warm rooms built for quiet rest in Dimapur."
            className="h1-hero"
          />
        </div>
      </section>

      <section style={{ paddingBlock: "clamp(3.5rem, 6vw, 5.5rem)" }}>
        <div
          className="container"
          style={{ display: "flex", flexDirection: "column", gap: "4rem" }}
        >
          {ROOMS.map((room, index) => (
            <article
              key={room.id}
              data-reveal
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "clamp(2rem, 4vw, 3.5rem)",
                alignItems: "center",
                paddingBottom: index < ROOMS.length - 1 ? "4rem" : 0,
                borderBottom:
                  index < ROOMS.length - 1 ? "1px solid var(--line)" : "none",
              }}
            >
              <div
                className="photo-frame"
                style={{
                  aspectRatio: "4 / 3",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <img src={room.image} alt={room.imageAlt} />
              </div>

              <div>
                <p className="kicker" style={{ marginBottom: "0.65rem" }}>
                  {room.rateNote} · {room.bedding}
                </p>
                <h2 className="h2-editorial" style={{ marginBottom: "0.75rem" }}>
                  {room.name}
                </h2>
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: "1rem",
                    lineHeight: 1.68,
                    marginBottom: "1.5rem",
                  }}
                >
                  {room.description}
                </p>

                <ul
                  style={{
                    listStyle: "none",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "0.75rem",
                    marginBottom: "2rem",
                  }}
                >
                  {room.highlights.map((h) => (
                    <li
                      key={h}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.55rem",
                        fontSize: "0.9rem",
                      }}
                    >
                      <Check
                        size={15}
                        style={{ color: "var(--accent)", flexShrink: 0 }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={HOTEL_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Check Availability on Stayflexi
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
