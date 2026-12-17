import { useEffect, useRef, useState, type CSSProperties, type FC, type KeyboardEvent } from 'react';
import { Link, useLocation } from 'wouter';
import { BlogReturnLink, useBlogOrigin, withBlogOrigin } from '../components/blog-return-link';
import { useSavedPalette } from '../hooks/use-saved-palette';
import { workAssetUrl } from '../lib/works';
import { getRememberedWorkSelection, rememberWorkIndex, works, workTitleParts, type Work } from '../lib/works-list';
import { showcase } from '../lib/works-showcase';
import '../styles/works-showcase.css';

/* The works overview, laid out like a portfolio site from around 2006: a short list on the left,
   three round pictures in a row above the work, a stack of square thumbnails under the list and
   the title at the bottom left. From the landing page it borrows the {labels}, the glossy spheres
   and one thin curved line.
   Everything is placed in one 1100 x 700 drawing, so it scales as a whole. */

// One large circle, of which only the lower left arc is drawn: it runs through the list,
// past the thumbnails and out at the bottom.
const ARC = { cx: 1630, cy: -100, r: 1500 };
const arcX = (y: number) => ARC.cx - Math.sqrt(ARC.r * ARC.r - (y - ARC.cy) * (y - ARC.cy));
const ARC_PATH = `M${arcX(96).toFixed(1)},96A${ARC.r},${ARC.r} 0 0 0 ${arcX(700).toFixed(1)},700`;

const LIST_TOP = 150;
const LIST_STEP = 22;
const THUMB_TOP = 398;
const THUMB_STEP = 50;
const THUMB_SIZE = 44;

// The three round pictures stand in a row, tops level: large, medium, small.
const LENS_SIZE = 136;
const LENS_SLOTS = [
  { x: 480, y: 112, size: 136 },
  { x: 592, y: 90, size: 92 },
  { x: 670, y: 74, size: 60 },
];
// On a phone they are laid out the same way, measured in vw.
const LENS_SLOTS_MOBILE = [
  { x: 23, y: 23, size: 44 },
  { x: 59, y: 15, size: 28 },
  { x: 82, y: 10, size: 18 },
];

export const WorksShowcase: FC = () => {
  const palette = useSavedPalette();
  const fromBlog = useBlogOrigin();
  const [, navigate] = useLocation();
  const [active, setActive] = useState(() => getRememberedWorkSelection() ?? 0);
  const [view, setView] = useState(0);
  // Which picture sits in which place: lensOrder[place] = picture. The first place is the large one.
  const [lensOrder, setLensOrder] = useState([0, 1, 2]);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = 'works — Thành Lambeets';
    if (description) description.content = 'Selected works by Thành Lambeets.';
    return () => {
      document.title = previousTitle;
      if (description && previousDescription) description.content = previousDescription;
      window.clearTimeout(hoverTimer.current);
    };
  }, []);

  // On a large screen, fetch the first image of every project once the page is quiet,
  // so moving over the list never shows an empty frame.
  useEffect(() => {
    if (!window.matchMedia('(min-width: 1001px) and (hover: hover)').matches) return undefined;
    const timer = window.setTimeout(() => {
      works.forEach((item) => {
        const first = showcase[item.href ?? '']?.views[0];
        if (first) new Image().src = workAssetUrl(first.file);
      });
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  const select = (index: number) => {
    if (index === active) return;
    setActive(index);
    setView(0);
    setLensOrder([0, 1, 2]);
    rememberWorkIndex(index);
  };

  const work: Work = works[active];
  const href = work.href ?? '/works';
  const entry = showcase[href];
  const projectHref = withBlogOrigin(href, fromBlog);
  const { name, note } = workTitleParts(work.title);
  const currentView = entry.views[Math.min(view, entry.views.length - 1)];

  // The other images of the project that is showing.
  useEffect(() => {
    entry.views.forEach((item) => { new Image().src = workAssetUrl(item.file); });
  }, [entry]);

  // The outgoing image stays under the new one for a moment, so one fades into the other.
  const [layers, setLayers] = useState([currentView]);
  useEffect(() => {
    setLayers((current) => (current[current.length - 1].file === currentView.file ? current : [current[current.length - 1], currentView]));
  }, [currentView]);

  // Hovering shows a project (after a short pause, so sweeping over the list stays calm);
  // clicking the project that is already showing opens it.
  const itemHandlers = (index: number) => ({
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = window.setTimeout(() => select(index), 110);
    },
    onPointerLeave: () => window.clearTimeout(hoverTimer.current),
    onClick: () => {
      window.clearTimeout(hoverTimer.current);
      if (index === active) navigate(withBlogOrigin(works[index].href ?? '/works', fromBlog));
      else select(index);
    },
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') { event.preventDefault(); select((active + 1) % works.length); }
      if (event.key === 'ArrowUp') { event.preventDefault(); select((active - 1 + works.length) % works.length); }
    },
  });

  const pickLens = (lens: number) => {
    setView(entry.lenses[lens].view);
    setLensOrder((order) => {
      if (order[0] === lens) return order;
      const next = [...order];
      const slot = next.indexOf(lens);
      [next[0], next[slot]] = [next[slot], next[0]];
      return next;
    });
  };

  return (
    <main className="ws-page" data-palette={palette.name} style={{ '--ws-accent': work.accent } as CSSProperties}>
      <header className="subpage-header">
        <nav className="subpage-return-links" aria-label="Return navigation">
          <Link href="/" className="subpage-return" style={{ filter: palette.filter }} data-testid="link-return-home">
            {'{return home}'}
          </Link>
          <BlogReturnLink />
        </nav>
        <h1>{'{works}'}</h1>
      </header>

      <div className="ws-stage">
        <svg className="ws-curve" viewBox="0 0 1100 700" aria-hidden="true">
          <defs>
            <linearGradient id="ws-ink" x1="0" y1="96" x2="0" y2="700" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#000" stopOpacity="0" />
              <stop offset=".08" stopColor="#000" stopOpacity="1" />
              <stop offset=".82" stopColor="#000" stopOpacity="1" />
              <stop offset="1" stopColor="#000" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="ws-curve-ink" d={ARC_PATH} pathLength={1} stroke="url(#ws-ink)" />
        </svg>

        <ol className="ws-list" aria-label="Projects">
          {works.map((item, index) => {
            const y = LIST_TOP + index * LIST_STEP;
            return (
              <li key={item.cover.file} style={{ '--x': arcX(y), '--y': y, '--i': index, '--dot': item.accent } as CSSProperties}>
                <button
                  type="button"
                  className="ws-item"
                  aria-current={index === active ? 'true' : undefined}
                  aria-label={`${workTitleParts(item.title).name}${index === active ? ', open project' : ''}`}
                  {...itemHandlers(index)}
                >
                  <span className="ws-sphere ws-dot" aria-hidden="true" />
                  <span className="ws-label">{`{${workTitleParts(item.title).name.toLowerCase()}}`}</span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Three round pictures with details of the project. Click a small one to bring it forward. */}
        <div className="ws-lenses" key={`lenses-${active}`}>
          {entry.lenses.map((lens, index) => {
            const slot = lensOrder.indexOf(index);
            const place = LENS_SLOTS[slot];
            const mobile = LENS_SLOTS_MOBILE[slot];
            return (
              <button
                key={lens.file}
                type="button"
                className="ws-lens"
                aria-label={`${lens.alt}. Show this part of the project.`}
                onClick={() => pickLens(index)}
                style={{
                  '--x': place.x, '--y': place.y, '--s': place.size / LENS_SIZE,
                  '--mx': mobile.x, '--my': mobile.y, '--ms': mobile.size / 44,
                  '--i': index,
                } as CSSProperties}
              >
                <span className="ws-lens-glass">
                  <img src={workAssetUrl(lens.file)} alt="" width={440} height={440} />
                </span>
              </button>
            );
          })}
        </div>

        {/* Square thumbnails step down along the line, like the stack on the old sites. */}
        <ol className="ws-thumbs" key={`thumbs-${active}`} aria-label="Images of this project">
          {entry.views.map((item, index) => {
            const y = THUMB_TOP + index * THUMB_STEP;
            return (
              <li key={item.file} style={{ '--x': arcX(y + THUMB_SIZE / 2) + 14, '--y': y, '--i': index } as CSSProperties}>
                <button
                  type="button"
                  className="ws-thumb"
                  aria-pressed={index === view}
                  aria-label={`Show image ${index + 1}: ${item.caption}`}
                  onClick={() => setView(index)}
                >
                  <img src={workAssetUrl(item.thumb)} alt="" width={176} height={176} />
                </button>
              </li>
            );
          })}
        </ol>

        <div className="ws-view">
          {layers.map((layer, index) => {
            const leaving = index < layers.length - 1;
            return (
              <Link
                href={projectHref}
                className="ws-view-link"
                key={layer.file}
                data-leaving={leaving ? 'true' : undefined}
                aria-hidden={leaving ? 'true' : undefined}
                tabIndex={leaving ? -1 : undefined}
                aria-label={`Open ${name}`}
                onAnimationEnd={leaving ? () => setLayers((current) => current.filter((item) => item.file !== layer.file)) : undefined}
              >
                <img
                  src={workAssetUrl(layer.file)}
                  alt={leaving ? '' : `${name}: ${layer.caption}`}
                  width={layer.w}
                  height={layer.h}
                  style={{ aspectRatio: `${layer.w} / ${layer.h}` }}
                />
              </Link>
            );
          })}
        </div>

        <section className="ws-info" key={`info-${active}`} aria-live="polite">
          <h2>{name}</h2>
          {note && <p className="ws-note">{note}</p>}
          <p className="ws-note">{[work.year, work.kind].filter(Boolean).join(', ')}</p>
          <Link href={projectHref} className="ws-open">{'{open project}'}</Link>
        </section>
      </div>
    </main>
  );
};
