"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

function positionMarker(nav) {
  const link = nav.querySelector("a:focus-visible") ||
    (window.matchMedia("(hover: hover)").matches && nav.querySelector("a:hover")) ||
    nav.querySelector("a[aria-current]");
  if (!link?.offsetWidth || link.classList.contains("nav-contact")) {
    nav.removeAttribute("data-marked");
    return;
  }
  nav.style.setProperty("--marker-x", `${link.offsetLeft}px`);
  nav.style.setProperty("--marker-scale", link.offsetWidth / 100);
  nav.setAttribute("data-marked", "");
}

export default function Header() {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  const navigation = useRef(null);

  useEffect(() => {
    setActive("");
    if (pathname !== "/" || !("IntersectionObserver" in window)) return;
    const sections = Array.from(document.querySelectorAll("main section[id]")).reverse();
    let observer;
    function observeSections() {
      observer?.disconnect();
      // IntersectionObserver percentages refer to width. Use the viewport height
      // so the same reading position works in landscape and portrait.
      const bottom = Math.min(Math.round(window.innerHeight * .6), 420);
      const visible = new Set();
      observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target);
          else visible.delete(target);
        }
        setActive(sections.find((section) => visible.has(section))?.id || "");
      }, { rootMargin: `0px 0px -${bottom}px` });
      sections.forEach((section) => observer.observe(section));
    }
    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observeSections);
    };
  }, [pathname]);

  useEffect(() => {
    const nav = navigation.current;
    const resize = new ResizeObserver(() => positionMarker(nav));
    resize.observe(nav);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    positionMarker(navigation.current);
  }, [active, pathname]);

  return (
    <div className="header-shell">
      <header className="header">
        <Link className="brand" href="/" aria-label="Juan Zavala home">
          <b>
            <em>&lt;</em>jz<em>/&gt;</em>
          </b>
          <span>JUAN ZAVALA</span>
        </Link>
        <nav
          ref={navigation}
          aria-label="Main navigation"
          onMouseOver={(event) => {
            if (event.target !== event.currentTarget) positionMarker(event.currentTarget);
          }}
          onMouseLeave={(event) => positionMarker(event.currentTarget)}
          onFocus={(event) => positionMarker(event.currentTarget)}
          onBlur={(event) => positionMarker(event.currentTarget)}
        >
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
