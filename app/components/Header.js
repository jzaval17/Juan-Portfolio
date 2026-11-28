"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [active, setActive] = useState("");

  useEffect(() => {
    setActive("");
    if (pathname !== "/") return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-15% 0px -45% 0px", threshold: 0 });
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div className="header-shell">
    <header className="header">
      <Link className="brand" href="/" aria-label="Juan Zavala home">
        <b>
          <em>&lt;</em>jz<em>/&gt;</em>
        </b>
        <span>JUAN ZAVALA</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#experience" aria-current={active === "experience" ? "location" : undefined}>Experience</Link>
        <Link href="/#projects" aria-current={active === "projects" ? "location" : undefined}>Projects</Link>
        <Link className="nav-about" href="/#about" aria-current={active === "about" ? "location" : undefined}>About</Link>
        <Link href="/resume" aria-current={pathname === "/resume" ? "page" : undefined}>Résumé</Link>
        <Link className="nav-contact" href="/#contact" aria-current={active === "contact" ? "location" : undefined}>
          Let’s talk ↗
        </Link>
      </nav>
    </header>
    </div>
  );
}
