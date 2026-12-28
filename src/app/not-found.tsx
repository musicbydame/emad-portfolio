import Link from "next/link";
import { Header } from "@/components/chrome";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="shell py-24 md:py-32">
        <h1 className="text-4xl font-extrabold tracking-[-0.035em] md:text-6xl">Page not found</h1>
        <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-muted">
          This link is broken or the page has moved. You can find every project on the work page.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center rounded-control bg-accent px-5 font-medium text-surface transition-colors duration-(--dur-fast) hover:bg-accent-hover"
          >
            See all work
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-control border border-line-strong bg-surface px-5 font-medium text-ink transition-colors duration-(--dur-fast) hover:border-accent/60 hover:bg-accent-soft/65 hover:text-accent-ink"
          >
            Go home
          </Link>
        </div>
      </main>
    </>
  );
}
