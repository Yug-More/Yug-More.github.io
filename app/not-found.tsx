import Link from "next/link";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Nav current="/404/" />
      <main className="wrap case" id="content">
        <header className="case-header">
          <p className="eyebrow">404 / Page not found</p>
          <h1>Let’s find your way.</h1>
          <p className="lede">
            This page may have moved during the portfolio redesign. Explore selected projects or return to the homepage.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.5rem" }}>
            <Link className="btn btn-primary" href="/">
              Return home
            </Link>
            <Link className="btn btn-secondary" href="/#projects">
              Explore selected projects
            </Link>
          </div>
        </header>
      </main>
      <Footer />
    </>
  );
}
