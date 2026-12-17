import { useEffect, useState, type CSSProperties, type FC, type ReactNode } from 'react';
import { Link } from 'wouter';
import { BlogReturnLink, useBlogOrigin, withBlogOrigin } from '../components/blog-return-link';
import { LandingPanel } from '../components/landing-panel';
import { workAssetUrl } from '../lib/works';
import { works, workTitleParts, type Work } from '../lib/works-list';
import { PALETTES, getPaletteLinkColor, getSavedPaletteIndex, savePaletteIndex } from '../palette';
import ovalSignal from '../assets/oval-signal-transparent.png';
import patternWave from '../assets/patterns/wave.webp';
import patternSpiral from '../assets/patterns/spiral.webp';
import patternBurst from '../assets/patterns/burst.webp';
import patternSphere from '../assets/patterns/sphere.webp';
import '../styles/editorial.css';
import '../styles/home-motion.css';
import '../styles/works-index.css';

/* The works page as the landing page's twin. The same box, curve and glass panel (drawn by the
   same code); where the landing page says "welcome." this page says "works.", the projects sit
   on the rail at the right like the landing page's menu, and the white side shows a glimpse of
   the project you point at. Positions are in the landing page's own units (--u). */

// The same dot figure per colour theme as on the landing page.
const SIGNAL_BY_PALETTE: Record<string, string> = {
  blue: ovalSignal,
  green: patternWave,
  violet: patternSpiral,
  rose: patternBurst,
  lime: patternSphere,
};

// A few names are shortened on the rail so every label fits next to the text; the full name shows in the panel.
const RAIL_NAME: Record<string, string> = {
  '/works/vacature-agent': 'job-search agent',
  '/works/allergen-menu-checker': 'allergen checker',
  '/works/desktop-portfolio': 'desktop portfolio',
};

// The rail runs between the top and bottom ends of the landing page's bracket.
const RAIL_TOP = 150.71;
const RAIL_BOTTOM = 421.79;
const railY = (index: number) => RAIL_TOP + (index * (RAIL_BOTTOM - RAIL_TOP)) / (works.length - 1);

// The list runs from the newest work down, so the newest carries the highest number.
const number = (index: number) => String(works.length - index).padStart(4, '0');

const railName = (work: Work) => RAIL_NAME[work.href ?? ''] ?? workTitleParts(work.title).name.toLowerCase();
const previewOf = (work: Work) => workAssetUrl(work.preview ?? work.cover.file);

/** A paragraph with the same thin brace as the landing page's text, stretched to any height. */
const Braced: FC<{ children: ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`wi-braced ${className}`.trim()}>
    <svg aria-hidden="true" className="wi-brace" viewBox="0 0 8 100" preserveAspectRatio="none" fill="none">
      <path
        d="M7 3 Q3 3 3 7 V46 Q3 50 1 50 Q3 50 3 54 V93 Q3 97 7 97"
        stroke="#b8cfde"
        strokeWidth=".65"
        strokeOpacity=".65"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
    {children}
  </div>
);

export const WorksIndex: FC = () => {
  const fromBlog = useBlogOrigin();
  const [paletteIndex, setPaletteIndex] = useState(getSavedPaletteIndex);
  const activePaletteIndex = PALETTES[paletteIndex] ? paletteIndex : 0;
  const palette = PALETTES[activePaletteIndex];
  const nextPalette = PALETTES[(activePaletteIndex + 1) % PALETTES.length];
  const accent = activePaletteIndex === 0 ? undefined : getPaletteLinkColor(palette.name);
  const [swapping, setSwapping] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = 'works — Thành Lambeets';
    if (description) description.content = 'Selected works by Thành Lambeets.';
    // Fetch every glimpse once the page is quiet, so pointing at a project never waits.
    const timer = window.setTimeout(() => works.forEach((work) => { new Image().src = previewOf(work); }), 800);
    return () => {
      document.title = previousTitle;
      if (description && previousDescription) description.content = previousDescription;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!swapping) return undefined;
    const timer = window.setTimeout(() => setSwapping(false), 1100);
    return () => window.clearTimeout(timer);
  }, [swapping, paletteIndex]);

  const cyclePalette = () => {
    const next = (activePaletteIndex + 1) % PALETTES.length;
    setSwapping(true);
    setPaletteIndex(next);
    savePaletteIndex(next);
  };

  const work = works[active];
  const { name, note } = workTitleParts(work.title);
  const href = (item: Work) => withBlogOrigin(item.href ?? '/works', fromBlog);
  // Text and drawing take the theme's colour shift, exactly as on the landing page; the project spheres and the glimpse do not.
  const themed = { filter: palette.filter, transition: 'filter 900ms ease-in-out' } as CSSProperties;

  return (
    <main className="ed works-text-index" data-palette={palette.name}>
      <header className="subpage-header ed-top">
        <nav className="subpage-return-links" aria-label="Return navigation">
          <Link href="/" className="subpage-return" style={{ filter: palette.filter }} data-testid="link-return-home">
            {'{return home}'}
          </Link>
          <BlogReturnLink />
        </nav>
        <h1>{'{works}'}</h1>
      </header>

      {/* ---- Large screens: the landing page's box ---- */}
      <section
        className="wi-scene home-page"
        data-palette={palette.name}
        data-opening="false"
        data-swapping={swapping || undefined}
        aria-label="Projects"
      >
        <div className="wi-canvas">
          <div className="wi-layer" style={themed} aria-hidden="true">
            <LandingPanel signalImage={SIGNAL_BY_PALETTE[palette.name] ?? ovalSignal} />
          </div>

          <div className="wi-layer wi-layer--ui" style={{ '--home-nav-accent': accent ?? 'var(--color-accent-red)' } as CSSProperties}>
            {/* The two labels on the ruled line above the box. */}
            <p className="wi-header wi-header--left" style={themed}>{'{thành lambeets}'}</p>
            <p className="wi-header wi-header--right" style={themed}>{`{selected work, ${works.length} projects}`}</p>

            {/* Where the landing page says welcome. */}
            <div className="wi-copy center-copy" style={{ ...themed, ...(accent ? { '--color-accent-red': accent } : {}) } as CSSProperties}>
              <div className="wi-title-row">
                <div className="welcome-motion wi-word">
                  <span className="welcome-trail" aria-hidden="true">works.</span>
                  <span className="welcome-face">works.</span>
                </div>
                <div className="wi-title-rule" aria-hidden="true" />
              </div>
              <div className="home-copy-body wi-body" aria-live="polite">
                <Braced key={`a-${active}`} className="wi-fade">
                  <p><span className="wi-accent">{`{${number(active)}}`}</span> {name.toLowerCase()}</p>
                  {note && <p>{note.toLowerCase()}</p>}
                  <p>{[work.year, work.kind.toLowerCase()].filter(Boolean).join(', ')}</p>
                </Braced>
                {work.context && (
                  <Braced key={`b-${active}`} className="wi-fade wi-fade--late">
                    <p>{work.context.toLowerCase()}</p>
                  </Braced>
                )}
                <Link href={href(work)} className="wi-open home-nav-link home-nav-link-works">
                  <span className="home-nav-title">{'{open project}'}</span>
                </Link>
              </div>
            </div>

            {/* The projects on the rail, like the landing page's menu. */}
            <ol className="wi-rail">
              {works.map((item, index) => {
                const y = railY(index);
                return (
                  <li key={item.cover.file}>
                    <Link
                      href={href(item)}
                      className="home-nav-link home-nav-link-works wi-rail-link"
                      data-active={index === active ? 'true' : undefined}
                      aria-label={workTitleParts(item.title).name}
                      onPointerEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                    >
                      <span className="wi-rail-label" style={{ ...themed, '--y': y } as CSSProperties}>
                        <span className="home-nav-title">{`{${railName(item)}}`}</span>
                      </span>
                      <span
                        className="home-nav-sphere wi-rail-sphere"
                        aria-hidden="true"
                        style={{
                          '--y': y,
                          '--sphere-light': `color-mix(in srgb, ${item.accent} 45%, #fff)`,
                          '--sphere-color': item.accent,
                          '--sphere-shade': `color-mix(in srgb, ${item.accent} 58%, #000)`,
                        } as CSSProperties}
                      />
                    </Link>
                  </li>
                );
              })}
            </ol>

            {/* The colour button on the curve, in the same spot as on the landing page. */}
            <button
              type="button"
              onClick={cyclePalette}
              className="home-nav-link home-nav-link-colors wi-colors"
              style={{ '--home-nav-glow': palette.highlight } as CSSProperties}
              aria-label={`Change colors. Now ${palette.name}, next ${nextPalette.name}.`}
            >
              {/* A filter on the button itself would move its children, so each part carries it. */}
              <span className="wi-colors-label" style={themed}><span className="home-nav-title" aria-live="polite">{`{${palette.name}}`}</span></span>
              <span className="home-nav-sphere home-nav-sphere-blue wi-colors-sphere" style={themed} aria-hidden="true" />
            </button>

            {/* A glimpse of the project you point at, in the white side of the box. */}
            <Link href={href(work)} className="wi-glimpse" tabIndex={-1} aria-hidden="true">
              <img key={previewOf(work)} src={previewOf(work)} alt="" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---- Small screens: the box would shrink until nothing is readable, so the list gets its own glass panel ---- */}
      <section className="wi-compact" aria-label="Projects">
        <div className="wi-intro">
          <p>{'{thành lambeets}'}</p>
          <p>{`{${works.length} projects}`}</p>
        </div>
        <div className="wi-panel">
          <div className="wi-glass" style={{ filter: palette.filter }} aria-hidden="true" />
          <p className="wi-compact-word" style={{ filter: palette.filter, ...(accent ? { '--color-accent-red': accent } : {}) } as CSSProperties}>works.</p>
          <ol className="wi-rows">
            {works.map((item, index) => (
              <li key={item.cover.file}>
                <Link href={href(item)} className="wi-row" style={{ '--dot': item.accent } as CSSProperties}>
                  <span className="wi-number">{number(index)}</span>
                  <span className="wi-name">{workTitleParts(item.title).name}</span>
                  <span className="wi-year">{item.year ?? '–'}</span>
                  <span className="wi-dot" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
};
