import Link from "next/link";
import { site } from "@/content/site";

/** Home sets the name in its h1, so its header shows the city instead. */
export function Header({ home = false }: { home?: boolean }) {
  const item = "inline-flex min-h-11 min-w-11 items-center justify-center hover:text-magenta";
  return (
    <header className="page flex items-center justify-between py-3">
      {home ? <p>Chicago, IL</p> : <Link href="/" className={`${item} font-semibold`}>{site.name}</Link>}
      <nav aria-label="Main" className="flex gap-6">
        <Link href="/work" className={item}>Work</Link>
        <Link href="/#about" className={item}>About</Link>
        <a href={`mailto:${site.email}`} className={item}>Email</a>
      </nav>
    </header>
  );
}

export function Footer() {
  const item = "link inline-flex min-h-11 items-center";
  return (
    <footer className="page mt-32 pb-12 md:mt-48">
      <h2 className="head-size">Write to me</h2>
      <a
        href={`mailto:${site.email}`}
        className="mt-3 inline-block py-3 text-[clamp(1.25rem,3.6vw,3.25rem)] leading-tight underline decoration-2 underline-offset-[0.2em] hover:text-magenta"
      >
        {site.email}
      </a>
      <ul className="mt-12 flex flex-wrap gap-x-8">
        <li><a href={site.github} className={item}>GitHub</a></li>
        <li><a href={site.music} className={item}>Music by Dame</a></li>
        <li><Link href="/work" className={item}>All work</Link></li>
      </ul>
    </footer>
  );
}
