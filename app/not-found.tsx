import Link from "next/link";

export default function NotFound() {
  return (
    <main className="case">
      <h1>This page is not here.</h1>
      <p>
        <Link href="/">Return home</Link>
      </p>
    </main>
  );
}
