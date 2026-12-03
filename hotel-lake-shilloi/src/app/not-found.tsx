import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "65vh",
        display: "flex",
        alignItems: "center",
        paddingBlock: "4rem",
      }}
    >
      <div className="container">
        <p className="kicker" style={{ marginBottom: "0.85rem" }}>
          404 · Page Not Found
        </p>
        <h1 className="h1-hero" style={{ marginBottom: "1.25rem" }}>
          This room isn’t on our floor plan.
        </h1>
        <p
          style={{
            color: "var(--muted)",
            maxWidth: "46ch",
            marginBottom: "2rem",
          }}
        >
          Return to the Hotel Lake Shilloi overview to explore our rooms, Wild
          Orchid dining, Aram Spa, and central Dimapur location.
        </p>
        <Link href="/" className="btn-primary">
          <ArrowLeft size={16} />
          Back to Hotel Overview
        </Link>
      </div>
    </section>
  );
}
