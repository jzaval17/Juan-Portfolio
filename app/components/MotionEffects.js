"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const revealTargets = [
  ".impact-strip", ".stack", ".section-heading", ".experience-item", ".capability",
  ".project", ".side-project", ".secondary-heading", ".about > div", ".contact > *",
].join(", ");

// Progressive enhancement: the server-rendered page is always fully readable.
export default function MotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/" || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const easing = getComputedStyle(document.documentElement).getPropertyValue("--ease-out").trim();
    const animations = new Set();

    function play(element, keyframes, duration, delay) {
      const animation = element.animate(keyframes, { duration, delay, easing, fill: "backwards" });
      animations.add(animation);
      animation.onfinish = animation.oncancel = () => animations.delete(animation);
    }

    // Start just before the fold. Never hide content already visible at hydration,
    // on a restored scroll position, or after a jump to a link or keyboard focus.
    let initial = true;
    const observer = new IntersectionObserver((entries) => {
      let stagger = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        observer.unobserve(element);
        if (initial || preference.matches || entry.boundingClientRect.top < window.innerHeight * .75 ||
            element.matches(":focus-within")) continue;

        // Independent translate/scale leave hover transforms interruptible during entry.
        const delay = Math.min(stagger++ * 55, 110);
        play(element, { opacity: [0, 1], translate: ["0 16px", "0 0"] }, 600, delay);
        const trace = element.querySelector(".monitor-chart path");
        const cover = element.querySelector(".side-project-cover img");
        if (trace) play(trace, { strokeDashoffset: [1, 0] }, 1050, delay + 120);
        if (cover) play(cover, { scale: [1.065, 1] }, 950, delay);
      }
      initial = false;
    }, { rootMargin: "0px 0px 12px" });

    function cancel() {
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    }

    document.querySelectorAll(revealTargets).forEach((element) => observer.observe(element));
    preference.addEventListener("change", cancel);
    return () => {
      observer.disconnect();
      cancel();
      preference.removeEventListener("change", cancel);
    };
  }, [pathname]);

  return <div className="reading-progress" aria-hidden="true" />;
}
