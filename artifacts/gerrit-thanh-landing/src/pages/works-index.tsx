import { useEffect, type CSSProperties, type FC } from 'react';
import { Link } from 'wouter';
import { BlogReturnLink, useBlogOrigin, withBlogOrigin } from '../components/blog-return-link';
import { useSavedPalette } from '../hooks/use-saved-palette';
import { works, workTitleParts } from '../lib/works-list';
import ovalSignal from '../assets/oval-signal-transparent.png';
import patternWave from '../assets/patterns/wave.webp';
import patternSpiral from '../assets/patterns/spiral.webp';
import patternBurst from '../assets/patterns/burst.webp';
import patternSphere from '../assets/patterns/sphere.webp';
import '../styles/editorial.css';
import '../styles/works-index.css';

// The list runs from the newest work down to the oldest, so the newest carries the highest number.
const number = (index: number) => String(works.length - index).padStart(4, '0');

// The same dot figure per colour theme as on the landing page.
const SIGNAL_BY_PALETTE: Record<string, string> = {
  blue: ovalSignal,
  green: patternWave,
  violet: patternSpiral,
  rose: patternBurst,
  lime: patternSphere,
};

/** The works as one quiet table: a ruled header like the landing page, then one line per
 * project inside the landing page's glass panel, which follows the colour theme. */
export const WorksIndex: FC = () => {
  const palette = useSavedPalette();
  const fromBlog = useBlogOrigin();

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

      <section className="wi-sheet" aria-labelledby="wi-table-title">
        <h2 id="wi-table-title" className="visually-hidden">Projects</h2>
        <div className="wi-table">
          <div className="wi-intro">
            <p>{'{selected work by thành lambeets}'}</p>
            <p>{`{${works.length} projects}`}</p>
          </div>
          <div className="wi-panel">
            {/* The glass of the landing page: gradient, gloss, dot figure and scanlines.
                Only this layer takes the theme's colour shift, so the spheres keep their own colours. */}
            <div className="wi-glass" style={{ filter: palette.filter }} aria-hidden="true">
              <img className="wi-signal" src={SIGNAL_BY_PALETTE[palette.name] ?? ovalSignal} alt="" />
              <span className="wi-scan" />
            </div>
          <div className="wi-row wi-head" aria-hidden="true">
            <span>{'{no.}'}</span>
            <span>{'{project}'}</span>
            <span>{'{year}'}</span>
            <span>{'{context}'}</span>
            <span>{'{kind}'}</span>
          </div>
          <ol className="wi-rows">
            {works.map((work, index) => (
              <li key={work.cover.file}>
                <Link
                  href={withBlogOrigin(work.href ?? '/works', fromBlog)}
                  className="wi-row wi-link"
                  style={{ '--dot': work.accent } as CSSProperties}
                >
                  <span className="wi-number">{number(index)}</span>
                  <span className="wi-name">
                    <span className="wi-sphere" aria-hidden="true" />
                    <span className="wi-title">{workTitleParts(work.title).name}</span>
                  </span>
                  <span className="wi-year">{work.year ?? '–'}</span>
                  <span className="wi-context">{work.context}</span>
                  <span className="wi-kind">{work.kind}</span>
                </Link>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>
    </main>
  );
};
