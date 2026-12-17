import { useEffect, useState, type CSSProperties, type FC } from 'react';
import { Link } from 'wouter';
import { BlogReturnLink, useBlogOrigin, withBlogOrigin } from '../components/blog-return-link';
import { LandingPanel } from '../components/landing-panel';
import { useSavedPalette } from '../hooks/use-saved-palette';
import { works, workTitleParts } from '../lib/works-list';
import ovalSignal from '../assets/oval-signal-transparent.png';
import patternWave from '../assets/patterns/wave.webp';
import patternSpiral from '../assets/patterns/spiral.webp';
import patternBurst from '../assets/patterns/burst.webp';
import patternSphere from '../assets/patterns/sphere.webp';
import '../styles/editorial.css';
import '../styles/home-motion.css';
import '../styles/works-index.css';

// The same dot figure per colour theme as on the landing page.
const SIGNAL_BY_PALETTE: Record<string, string> = {
  blue: ovalSignal,
  green: patternWave,
  violet: patternSpiral,
  rose: patternBurst,
  lime: patternSphere,
};

// The list runs from the newest work down to the oldest, so the newest carries the highest number.
const number = (index: number) => String(works.length - index).padStart(4, '0');

/** The works inside the landing page's own box: same frame, same curve, same glass panel.
 *  Where the landing page says welcome, this page lists the projects. */
export const WorksIndex: FC = () => {
  const palette = useSavedPalette();
  const fromBlog = useBlogOrigin();
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = 'works — Thành Lambeets';
    if (description) description.content = 'Selected works by Thành Lambeets.';
    return () => {
      document.title = previousTitle;
      if (description && previousDescription) description.content = previousDescription;
    };
  }, []);

  const rows = (compact: boolean) => works.map((work, index) => (
    <li key={work.cover.file}>
      <Link
        href={withBlogOrigin(work.href ?? '/works', fromBlog)}
        className="wi-row wi-link"
        style={{ '--dot': work.accent } as CSSProperties}
        onPointerEnter={compact ? undefined : () => setActive(index)}
        onPointerLeave={compact ? undefined : () => setActive((current) => (current === index ? null : current))}
        onFocus={compact ? undefined : () => setActive(index)}
        onBlur={compact ? undefined : () => setActive((current) => (current === index ? null : current))}
      >
        <span className="wi-number">{number(index)}</span>
        <span className="wi-name"><span className="wi-title">{workTitleParts(work.title).name}</span></span>
        <span className="wi-year">{work.year ?? '–'}</span>
        <span className="wi-kind">{work.kind}</span>
        <span className="wi-sphere" aria-hidden="true" />
      </Link>
    </li>
  ));

  const head = (
    <div className="wi-row wi-head" aria-hidden="true">
      <span>{'{no.}'}</span>
      <span>{'{project}'}</span>
      <span>{'{year}'}</span>
      <span>{'{kind}'}</span>
      <span />
    </div>
  );

  return (
    <main
      className="ed works-text-index"
      data-palette={palette.name}
      style={{ '--wi-glow': palette.highlight } as CSSProperties}
    >
      <header className="subpage-header ed-top">
        <nav className="subpage-return-links" aria-label="Return navigation">
          <Link href="/" className="subpage-return" style={{ filter: palette.filter }} data-testid="link-return-home">
            {'{return home}'}
          </Link>
          <BlogReturnLink />
        </nav>
        <h1>{'{works}'}</h1>
      </header>

      {/* Large screens: the landing page's box, drawn by the same code. */}
      <section className="wi-scene home-page" data-palette={palette.name} data-opening="false" aria-labelledby="wi-table-title">
        <h2 id="wi-table-title" className="visually-hidden">Projects</h2>
        <div className="wi-canvas">
          {/* Only the drawing takes the theme's colour shift; the text and the spheres keep their own colours. */}
          <div className="wi-layer" style={{ filter: palette.filter }} aria-hidden="true">
            <LandingPanel signalImage={SIGNAL_BY_PALETTE[palette.name] ?? ovalSignal} />
          </div>
          <div className="wi-layer wi-layer--text">
            <p className="wi-header wi-header--left">{'{selected work by thành lambeets}'}</p>
            <p className="wi-header wi-header--right">{`{${works.length} projects}`}</p>
            <div className="wi-grid">
              {head}
              <ol className="wi-rows">{rows(false)}</ol>
            </div>
            {/* The context of the project you point at, in the white part of the box. */}
            <p className="wi-context" aria-live="polite">
              {active !== null && works[active].context && (
                <span key={active}>
                  <span className="wi-context-label">{'{context}'}</span>
                  {works[active].context}
                </span>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Small screens: the box would shrink until nothing is readable, so the list gets a plain glass panel. */}
      <section className="wi-compact" aria-label="Projects">
        <div className="wi-intro">
          <p>{'{selected work by thành lambeets}'}</p>
          <p>{`{${works.length} projects}`}</p>
        </div>
        <div className="wi-panel">
          <div className="wi-glass" style={{ filter: palette.filter }} aria-hidden="true" />
          {head}
          <ol className="wi-rows">{rows(true)}</ol>
        </div>
      </section>
    </main>
  );
};
