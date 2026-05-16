import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>AI Chat Exercise</h1>
      <p>Build a streaming chat interface using the Vercel AI SDK.</p>
      <Link href="/chat" style={{ color: "blue", textDecoration: "underline" }}>
        Go to Chat →
      </Link>
    </main>
  );
}
