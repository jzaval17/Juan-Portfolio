import Link from "next/link";
export default function Header() {
  return (
    <header className="header">
      <Link className="brand" href="/" aria-label="Juan Zavala home">
        <b>
          <em>&lt;</em>jz<em>/&gt;</em>
        </b>
        <span>JUAN ZAVALA</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#experience">Experience</Link>
        <Link href="/#projects">Projects</Link>
        <Link className="nav-about" href="/#about">About</Link>
        <Link href="/resume">Résumé</Link>
        <Link className="nav-contact" href="/#contact">
          Let’s talk ↗
        </Link>
      </nav>
    </header>
  );
}
