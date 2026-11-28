"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function ExperienceItem({ job, initiallyOpen }) {
  const item = useRef(null);
  const transition = useRef(null);
  const contentTransition = useRef(null);
  const expanded = useRef(initiallyOpen);

  function settle() {
    transition.current?.cancel();
    contentTransition.current?.cancel();
    transition.current = null;
    contentTransition.current = null;
    if (item.current) {
      item.current.open = expanded.current;
      item.current.dataset.expanded = String(expanded.current);
    }
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    preference.addEventListener("change", settle);
    window.addEventListener("resize", settle);
    return () => {
      settle();
      preference.removeEventListener("change", settle);
      window.removeEventListener("resize", settle);
    };
  }, []);

  function toggle(event) {
    event.preventDefault();
    const element = item.current;
    const startHeight = element.getBoundingClientRect().height;
    expanded.current = !expanded.current;
    transition.current?.cancel();
    contentTransition.current?.cancel();
    element.dataset.expanded = String(expanded.current);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      settle();
      return;
    }

    // Keep the native disclosure open until its closing animation finishes.
    element.open = true;
    const summary = element.querySelector("summary");
    const content = element.querySelector(".detail");
    const endHeight = expanded.current
      ? element.getBoundingClientRect().height
      : summary.getBoundingClientRect().height + 1;
    const animation = element.animate(
      [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
      { duration: 360, easing: "cubic-bezier(.22, 1, .36, 1)" },
    );
    transition.current = animation;
    contentTransition.current = content.animate(
      expanded.current
        ? [{ opacity: .35, transform: "translateY(4px)" }, { opacity: 1, transform: "translateY(0)" }]
        : [{ opacity: 1 }, { opacity: 0 }],
      { duration: expanded.current ? 300 : 180, easing: "ease-out", fill: "backwards" },
    );
    animation.finished.then(() => {
      if (transition.current === animation) settle();
    }, () => {});
  }

  return (
    <details ref={item} className="experience-item" open={initiallyOpen} data-expanded={String(initiallyOpen)}>
      <summary onClick={toggle}>
        <span className={`company-logo ${job.logoStyle || ""}`} aria-hidden="true">
          <Image src={job.logo} alt="" width={44} height={44} unoptimized />
        </span>
        <span className="experience-title">
          <strong>{job.role}</strong>
          <small>{job.company}</small>
        </span>
        <span className="experience-controls" aria-hidden="true">
          {job.current && <span className="current-badge">CURRENT</span>}
          <span className="experience-plus">+</span>
        </span>
      </summary>
      <div className="detail">
        <p className="date">{job.dates} · {job.location}</p>
        <ul>{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
      </div>
    </details>
  );
}
