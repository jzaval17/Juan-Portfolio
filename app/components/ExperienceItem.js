"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function ExperienceItem({ job, initiallyOpen }) {
  const item = useRef(null);
  const transitions = useRef([]);
  const expanded = useRef(initiallyOpen);

  function settle() {
    transitions.current.forEach((animation) => animation.cancel());
    transitions.current = [];
    if (item.current) {
      item.current.open = expanded.current;
      item.current.dataset.expanded = String(expanded.current);
    }
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = window.innerWidth;
    function handleResize() {
      // Mobile browser chrome can change the viewport height mid-transition.
      if (width !== window.innerWidth && transitions.current.length) settle();
      width = window.innerWidth;
    }
    preference.addEventListener("change", settle);
    window.addEventListener("resize", handleResize);
    return () => {
      settle();
      preference.removeEventListener("change", settle);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  function toggle(event) {
    event.preventDefault();
    const element = item.current;
    expanded.current = !expanded.current;
    element.dataset.expanded = String(expanded.current);

    if (!element.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      settle();
      return;
    }

    // Reverse from the displayed frame, including the text's current opacity.
    if (transitions.current.length) {
      // Calling reverse() at time zero would seek to the opposite end first.
      if (transitions.current[0].currentTime === 0) {
        settle();
        return;
      }
      transitions.current.forEach((animation) => animation.reverse());
      return;
    }

    // Keep the native disclosure open until its closing animation finishes.
    element.open = true;
    const content = element.querySelector(".detail");
    const openHeight = element.getBoundingClientRect().height;
    const closedHeight = openHeight - content.getBoundingClientRect().height;
    const timing = {
      duration: expanded.current ? 380 : 310,
      easing: getComputedStyle(element).getPropertyValue("--ease-in-out").trim(),
      fill: "both",
    };
    const frames = (closed, open) => expanded.current ? [closed, open] : [open, closed];
    const panel = element.animate({ height: frames(`${closedHeight}px`, `${openHeight}px`) }, timing);
    const text = content.animate(
      { opacity: frames(0, 1), transform: frames("translateY(-5px)", "translateY(0)") },
      timing,
    );
    transitions.current = [panel, text];
    panel.onfinish = () => {
      if (transitions.current[0] === panel) settle();
    };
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
