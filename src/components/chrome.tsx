import Link from "next/link";
import { site } from "@/content/site";

export function Header() {
  return (
    <header className="top wrap">
      <Link href="/" className="brand">{site.name}</Link>
      <nav aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/#services">Services</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot wrap">
      <p lang="ur" dir="rtl" className="urdu">{site.nameUrdu}</p>
      <p>{site.name}, Lahore, Pakistan</p>
      <nav aria-label="Profiles">
        <a href={site.github}>GitHub</a>
        <a href={site.linkedin}>LinkedIn</a>
        <a href={site.upwork}>Upwork</a>
      </nav>
    </footer>
  );
}
