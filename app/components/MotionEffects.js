"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

// Progressive enhancement: the server-rendered page is always fully readable.
export default function MotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer;
    let frame;
    const animations = new Set();

    function reveal(element, delay = 0, distance = 24) {
      const animation = element.animate(
        [{ opacity: 0, transform: `translateY(${distance}px)` },
          { opacity: 1, transform: "translateY(0)" }],
        { duration: 800, delay, easing: ease, fill: "backwards" },
      );
      animations.add(animation);
      animation.finished.then(() => animations.delete(animation), () => {});
    }

    function stop() {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    }

    function start() {
      stop();
      if (preference.matches) return;
      frame = requestAnimationFrame(() => {
        document.querySelectorAll(".hero > div:first-child > *").forEach((element, index) => {
          reveal(element, index * 85, 20);
        });
        const visual = document.querySelector(".system-visual");
        if (visual) reveal(visual, 180, 30);

        observer = new IntersectionObserver((entries) => {
          const entering = entries.filter((entry) => entry.isIntersecting);
          entering.forEach((entry, index) => {
            // Never replay reveals when scrolling back or revisiting an anchor.
            observer.unobserve(entry.target);
            reveal(entry.target, Math.min(index * 70, 210));
          });
        }, { threshold: 0, rootMargin: "0px 0px -36px 0px" });

        document.querySelectorAll(
          ".impact-strip > *, .stack, .section-heading, .experience > details, .capability, .project, .side-project, .secondary-heading, .about > div, .contact > *",
        ).forEach((element) => observer.observe(element));
      });
    }

    start();
    preference.addEventListener("change", start);
    return () => {
      stop();
      preference.removeEventListener("change", start);
    };
  }, [pathname]);

  return <div className="reading-progress" aria-hidden="true" />;
}
