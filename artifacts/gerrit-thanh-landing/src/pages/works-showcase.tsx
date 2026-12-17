import { useEffect, useMemo, useRef, useState, type CSSProperties, type FC, type KeyboardEvent } from 'react';
import { Link, useLocation } from 'wouter';
import { BlogReturnLink, useBlogOrigin, withBlogOrigin } from '../components/blog-return-link';
import { useSavedPalette } from '../hooks/use-saved-palette';
import { workAssetUrl } from '../lib/works';
import { getRememberedWorkSelection, rememberWorkIndex, works, workTitleParts, type Work } from '../lib/works-list';
import { showcase } from '../lib/works-showcase';
import '../styles/works-showcase.css';

/* The works overview as a mid-2000s portfolio: a list of glossy buttons, round photo lenses
   and a stack of thumbnails. The twist is the curved line from the landing page: every project
   hangs on it like a bead, and the lenses ride its upper sweep.
   Everything is placed in one 1100 x 700 drawing, so it scales as a whole. */

type Point = { x: number; y: number };
type Segment = [Point, Point, Point, Point];

// The same kind of sweep as the landing page: almost upright at the bottom, bending to the top right.
const SEGMENTS: Segment[] = [
  [{ x: 262, y: 694 }, { x: 264, y: 580 }, { x: 276, y: 420 }, { x: 318, y: 344 }],
  [{ x: 318, y: 344 }, { x: 372, y: 248 }, { x: 470, y: 164 }, { x: 600, y: 106 }],
  [{ x: 600, y: 106 }, { x: 700, y: 62 }, { x: 800, y: 34 }, { x: 900, y: 14 }],
];
const CURVE_PATH = SEGMENTS.map(([a, b, c, d], index) =>
  `${index === 0 ? `M${a.x},${a.y}` : ''}C${b.x},${b.y} ${c.x},${c.y} ${d.x},${d.y}`).join('');

const pointAt = ([a, b, c, d]: Segment, t: number): Point => {
  const u = 1 - t;
  const mix = (p: 'x' | 'y') => u * u * u * a[p] + 3 * u * u * t * b[p] + 3 * u * t * t * c[p] + t * t * t * d[p];
  return { x: mix('x'), y: mix('y') };
};
const SAMPLES: Point[] = SEGMENTS.flatMap((segment) => Array.from({ length: 80 }, (_, i) => pointAt(segment, i / 79)));
/** Where the curve is at a given height. */
const curveX = (y: number) => {
  for (let i = 1; i < SAMPLES.length; i += 1) {
    const from = SAMPLES[i - 1];
    const to = SAMPLES[i];
    if (y <= from.y && y >= to.y) {
      const span = from.y - to.y || 1;
      return from.x + ((from.y - y) / span) * (to.x - from.x);
    }
  }
  return SAMPLES[0].x;
};

// The three lenses sit on the upper sweep, shrinking towards the top right.
const LENS_SIZE = 152;
const LENS_SLOTS = [
  { ...pointAt(SEGMENTS[1], 0.86), size: 152 },
  { ...pointAt(SEGMENTS[2], 0.32), size: 92 },
  { ...pointAt(SEGMENTS[2], 0.7), size: 56 },
];
// On a phone the lenses are laid out in a simple row, measured in vw.
const LENS_SLOTS_MOBILE = [
  { x: 23, y: 23, size: 44 },
  { x: 60, y: 17, size: 27 },
  { x: 84, y: 11, size: 16 },
];

const PILL_TOP = 214;
const PILL_STEP = 26;
const THUMB_TOP = 328;
const THUMB_STEP = 68;
const THUMB_SIZE = 56;

const KINDS = ['all', 'Web', 'AI', 'Research', 'Visual'] as const;
type Kind = (typeof KINDS)[number];

const pad = (value: number) => String(value).padStart(2, '0');
const years = works.map((work) => Number(work.year)).filter(Boolean);
const YEAR_RANGE = `${Math.min(...years)}–${Math.max(...years)}`;

export const WorksShowcase: FC = () => {
  const palette = useSavedPalette();
  const fromBlog = useBlogOrigin();
  const [, navigate] = useLocation();
  const [kind, setKind] = useState<Kind>('all');
  const [active, setActive] = useState(() => getRememberedWorkSelection() ?? 0);
  const [view, setView] = useState(0);
  // Which lens sits in which slot: lensOrder[slot] = lens index. The first slot is the big one.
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

  const visible = useMemo(
    () => works.map((work, index) => ({ work, index })).filter(({ work }) => kind === 'all' || work.kind === kind),
    [kind],
  );

  const select = (index: number) => {
    if (index === active) return;
    setActive(index);
    setView(0);
    setLensOrder([0, 1, 2]);
    rememberWorkIndex(index);
  };
  const chooseKind = (next: Kind) => {
    setKind(next);
    const first = works.findIndex((work) => next === 'all' || work.kind === next);
    if (next !== 'all' && works[active].kind !== next && first !== -1) select(first);
  };
  const step = (direction: 1 | -1) => {
    const position = visible.findIndex(({ index }) => index === active);
    const next = visible[(position + direction + visible.length) % visible.length];
    if (next) select(next.index);
  };

  const work: Work = works[active];
  const href = work.href ?? '/works';
  const entry = showcase[href];
  const projectHref = withBlogOrigin(href, fromBlog);
  const { name, note } = workTitleParts(work.title);
  const currentView = entry.views[Math.min(view, entry.views.length - 1)];
  const position = visible.findIndex(({ index }) => index === active);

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
  const pillHandlers = (index: number) => ({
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
      if (event.key === 'ArrowDown') { event.preventDefault(); step(1); }
      if (event.key === 'ArrowUp') { event.preventDefault(); step(-1); }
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
        {/* The curve, drawn once on arrival, with two soft echoes behind it. */}
        <svg className="ws-curve" viewBox="0 0 1100 700" aria-hidden="true">
          <defs>
            <linearGradient id="ws-ink" x1="0" y1="700" x2="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#000" stopOpacity="0" />
              <stop offset=".05" stopColor="#000" stopOpacity="1" />
              <stop offset=".86" stopColor="#000" stopOpacity="1" />
              <stop offset="1" stopColor="#000" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="ws-curve-echo" d={CURVE_PATH} transform="translate(-10 6)" />
          <path className="ws-curve-echo ws-curve-echo--far" d={CURVE_PATH} transform="translate(-20 12)" />
          <path className="ws-curve-ink" d={CURVE_PATH} pathLength={1} stroke="url(#ws-ink)" />
        </svg>

        <nav className="ws-kinds" aria-label="Filter projects by kind">
          {KINDS.map((item) => {
            const count = item === 'all' ? works.length : works.filter((entryWork) => entryWork.kind === item).length;
            return (
              <button
                key={item}
                type="button"
                className="ws-kind"
                aria-pressed={kind === item}
                onClick={() => chooseKind(item)}
              >
                <span className="ws-kind-slashes" aria-hidden="true">//</span>
                {item === 'all' ? 'all work' : item.toLowerCase()}
                <span className="ws-kind-count">{pad(count)}</span>
              </button>
            );
          })}
        </nav>

        <ol className="ws-pills" key={kind} aria-label="Projects">
          {visible.map(({ work: item, index }, row) => {
            const y = PILL_TOP + row * PILL_STEP;
            return (
              <li
                key={item.cover.file}
                className="ws-pill-row"
                style={{ '--x': curveX(y), '--y': y, '--i': row, '--dot': item.accent } as CSSProperties}
              >
                <button
                  type="button"
                  className="ws-pill"
                  aria-current={index === active ? 'true' : undefined}
                  aria-label={`${workTitleParts(item.title).name}${index === active ? ', open project' : ''}`}
                  {...pillHandlers(index)}
                >
                  <span className="ws-pill-label">{workTitleParts(item.title).name}</span>
                  <span className="ws-bead">
                    <img src={workAssetUrl(showcase[item.href ?? ''].icon)} alt="" width={80} height={80} />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* A small sphere circles the big lens, like the beads on the landing page. */}
        <span className="ws-orbit" aria-hidden="true" style={{ '--x': LENS_SLOTS[0].x, '--y': LENS_SLOTS[0].y } as CSSProperties}>
          <span className="ws-sphere" />
        </span>

        {/* Three lenses with details of the project. Click a small one to bring it forward. */}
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
                data-slot={slot}
                aria-label={`${lens.alt}. Show this part of the project.`}
                onClick={() => pickLens(index)}
                style={{
                  '--x': place.x, '--y': place.y, '--s': place.size / LENS_SIZE,
                  '--mx': mobile.x, '--my': mobile.y, '--ms': mobile.size / 44,
                  '--i': index,
                } as CSSProperties}
              >
                <span className="ws-lens-float">
                  <span className="ws-lens-glass">
                    <img src={workAssetUrl(lens.file)} alt="" width={440} height={440} />
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* The thumbnails step along the curve, like the stack of squares on the old sites. */}
        <ol className="ws-thumbs" key={`thumbs-${active}`} aria-label="Images of this project">
          {entry.views.map((item, index) => {
            const y = THUMB_TOP + index * THUMB_STEP;
            return (
              <li key={item.file} style={{ '--x': curveX(y + THUMB_SIZE / 2) + 42, '--y': y, '--i': index } as CSSProperties}>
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
          <p className="ws-caption" key={`caption-${currentView.file}`}>
            {`{fig. ${pad(view + 1)}/${pad(entry.views.length)}}`} {currentView.caption}
          </p>
        </div>

        <div className="ws-under">
          <div className="ws-steps">
            <button type="button" className="ws-step" onClick={() => step(-1)} aria-label="Previous project">
              <span className="ws-sphere" aria-hidden="true" />{'{previous}'}
            </button>
            <span className="ws-count" aria-live="polite">{`${pad(position + 1)} / ${pad(visible.length)}`}</span>
            <button type="button" className="ws-step" onClick={() => step(1)} aria-label="Next project">
              {'{next}'}<span className="ws-sphere" aria-hidden="true" />
            </button>
          </div>
        </div>

        <section className="ws-info" key={`info-${active}`} aria-live="polite">
          <p className="ws-number">{`{no. ${pad(active + 1)}}`}</p>
          <h2>{name}</h2>
          {note && <p className="ws-note">{note}</p>}
          <p className="ws-blurb">{entry.blurb}</p>
          <dl className="ws-meta">
            <div><dt>Year</dt><dd>{work.year ?? '–'}</dd></div>
            <div><dt>Kind</dt><dd>{work.kind}</dd></div>
            <div><dt>Context</dt><dd>{work.context}</dd></div>
          </dl>
          <Link href={projectHref} className="ws-open">
            <span className="ws-sphere" aria-hidden="true" />{'{open project}'}
          </Link>
        </section>

        <p className="ws-sign" aria-hidden="true">
          <span className="ws-sign-name">thành lambeets</span>
          <span>{`{selected work, ${YEAR_RANGE}}`}</span>
        </p>
      </div>
    </main>
  );
};
