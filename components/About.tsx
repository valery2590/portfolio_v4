import type { Dict } from "@/lib/i18n";
import Image from "next/image";
import SectionHead from "./SectionHead";
import { GITHUB_USER, GITHUB_YEARS } from "@/lib/github";

const LINKEDIN = "https://www.linkedin.com/in/valeryfigueroahuaman/";

export default function About({ t }: { t: Dict["about"] }) {
  return (
    <section className="block" id="sobre-mi">
      <div className="wrap about">
        <figure className="about-photo">
          <Image src="/about/valery-sonrisa.jpg" alt={t.photoAlt} width={620} height={928} sizes="(min-width: 900px) 420px, 100vw" />
          <Image className="about-photo-alt" src="/about/valery.jpg" alt="" aria-hidden width={620} height={928} sizes="(min-width: 900px) 420px, 100vw" />
        </figure>
        <div className="about-timeline">
          <span className="step-label">{t.timelineLabel}</span>
          <ol>
            {t.timeline.map((e) => (
              <li key={e.y}>
                <time>{e.y}</time>
                <span>{e.r}</span>
              </li>
            ))}
          </ol>
          <div className="about-actions">
            <a className="btn-cv" href={t.cvHref} download>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {t.cvCta}
            </a>
            <a className="about-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              {t.linkedinCta}
            </a>
          </div>
        </div>
        <div className="about-body">
          <SectionHead eyebrow={t.eyebrow} title={t.title} />
          {t.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="about-facts">
            {t.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <GithubGrowth t={t.github} />
        </div>
      </div>
    </section>
  );
}

function GithubGrowth({ t }: { t: Dict["about"]["github"] }) {
  const fmt = (n: number) => n.toLocaleString(t.locale, { useGrouping: "always" } as Intl.NumberFormatOptions);
  const first = GITHUB_YEARS[0];
  const last = GITHUB_YEARS[GITHUB_YEARS.length - 1];
  const max = Math.max(...GITHUB_YEARS.map((y) => y.count));
  return (
    <div className="gh-growth">
      <span className="step-label">{t.label}</span>
      <p className="gh-headline">
        {t.from} {fmt(first.count)} {t.to} <strong>{fmt(last.count)}</strong> <span>{t.unit}</span>
      </p>
      <ol className="gh-chart" aria-label={t.chartLabel}>
        {GITHUB_YEARS.map((y) => (
          <li key={y.year} className={y === last ? "is-last" : undefined}>
            <span className="gh-value">{fmt(y.count)}{y.partial ? "*" : ""}</span>
            <span className="gh-bar" aria-hidden>
              <i style={{ height: `${Math.max((y.count / max) * 100, 3)}%` }} />
            </span>
            <span className="gh-year">{y.year}</span>
          </li>
        ))}
      </ol>
      <div className="gh-foot">
        <span>{t.first}</span>
        <span>{t.partial}</span>
      </div>
      <a className="about-link" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">
        {t.cta}
      </a>
    </div>
  );
}
