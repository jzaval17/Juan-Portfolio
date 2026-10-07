import Link from "next/link";
export default function ResumePage() {
  return (
    <section className="section resume">
      <p className="eyebrow">JUAN ZAVALA / RÉSUMÉ</p>
      <h1>
        Experience on <em>paper.</em>
      </h1>
      <div className="actions">
        <a className="button" href="/juan-resume.pdf" download>
          Download résumé ↓
        </a>
        <Link href="/">← Back to portfolio</Link>
      </div>
      <iframe
        title="Juan Zavala résumé"
        src="/juan-resume.pdf"
        width="100%"
        height="850"
      />
      <p className="about-text">
        If the preview isn’t available,{" "}
        <a href="/juan-resume.pdf" target="_blank" rel="noopener noreferrer">
          open the PDF directly ↗
        </a>
        .
      </p>
    </section>
  );
}
