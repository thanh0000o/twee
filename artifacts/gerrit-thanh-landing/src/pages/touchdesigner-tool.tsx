import { useEffect, type FC } from 'react';
import { Link } from 'wouter';
import { useBlogOrigin, withBlogOrigin } from '../components/blog-return-link';
import { WorkReturnNavigation } from '../components/work-return-navigation';
import { EditorialFigure } from '../components/editorial-figure';
import { useSavedPalette } from '../hooks/use-saved-palette';
import { workAssetUrl } from '../lib/works';
import '../styles/editorial.css';
import './touchdesigner-tool.css';

const TITLE = 'TouchDesigner Tool | Thành Lambeets';

// The hash opens the piece in the artwork viewer.
const pieces = [
  {
    hash: 'arbo',
    name: 'ARBO',
    file: 'touchdesigner-tool/arbo.webp',
    alt: 'ARBO: a forest path made of points, lit in red, orange and green against black',
  },
  {
    hash: 'red-flower',
    name: 'Red flower',
    file: 'touchdesigner-tool/red-flower.webp',
    alt: 'A glossy dark red flower on a black background',
  },
];

const screenshots = [
  {
    file: 'touchdesigner-tool/network.webp',
    previewFile: 'touchdesigner-tool/network-small.webp',
    caption: 'Everything behind it',
    alt: 'The full TouchDesigner network: hundreds of nodes sorted into coloured frames in five columns',
  },
  {
    file: 'touchdesigner-tool/simple-tab.webp',
    caption: 'The Simple tab',
    alt: 'The Simple tab of the control panel, with sliders and switches for look, 3D, walk, sun and music',
  },
  {
    file: 'touchdesigner-tool/dancing-lights-nodes.webp',
    previewFile: 'touchdesigner-tool/dancing-lights-nodes-small.webp',
    caption: 'One frame up close',
    alt: 'Close-up of the frame called Dancing lights, with its nodes in tidy rows',
  },
];

export const TouchDesignerTool: FC = () => {
  const palette = useSavedPalette();
  const fromBlog = useBlogOrigin();
  const pieceHref = (hash: string) => `${withBlogOrigin('/artwork', fromBlog)}#${hash}`;

  useEffect(() => {
    const previousTitle = document.title;
    const description = 'A control panel for TouchDesigner that turns a photo into a moving 3D scene, made for people who find TouchDesigner hard to get into. Work in progress.';
    const tags = [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', TITLE],
      ['meta[property="og:description"]', description],
      ['meta[name="twitter:title"]', TITLE],
      ['meta[name="twitter:description"]', description],
    ].map(([selector, content]) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      const previousContent = element?.content;
      if (element) element.content = content;
      return { element, previousContent };
    });
    document.title = TITLE;
    return () => {
      document.title = previousTitle;
      tags.forEach(({ element, previousContent }) => {
        if (element && previousContent !== undefined) element.content = previousContent;
      });
    };
  }, []);

  return (
    <main className="ed ed-td-tool" data-palette={palette.name} lang="en">
      <header className="subpage-header ed-top">
        <WorkReturnNavigation filter={palette.filter} />
        <h1>{'{TouchDesigner Tool}'}</h1>
      </header>

      <div className="ed-cols">
        <article className="ed-col">
          <h2>The idea</h2>
          <p>
            TouchDesigner is hard to get into. You see beautiful visuals in tutorials and reels,
            open the program and end up staring at an empty grid. With my tool you load a photo,
            move a few sliders and something happens right away. You play first, and learn how it
            works along the way.
          </p>
        </article>

        <section className="ed-col" aria-label="Where it's going">
          <h3>Where it's going</h3>
          <p>
            I want you to be able to make the visuals for a whole DJ mix. You upload your own
            videos, turn them into visuals and keep tweaking until it looks the way you want.
            Later on it might become a web tool, so beginners can start without having to open
            TouchDesigner.
          </p>
        </section>

        <section className="ed-col" aria-label="Where it stands">
          <h3>Where it stands</h3>
          <p>
            It's still messy. There are a lot of parameters and there is plenty of work left, but
            I know where I want to take it. I already made{' '}
            <Link className="ed-resume-link" href={pieceHref('arbo')}>ARBO</Link> and the{' '}
            <Link className="ed-resume-link" href={pieceHref('red-flower')}>red flower</Link> with it.
          </p>
        </section>
      </div>

      <div className="td-rows">
        <section aria-labelledby="td-made">
          <h3 id="td-made">Made with it</h3>
          <div className="ed-gallery td-row">
            {pieces.map((piece) => (
              <figure className="ed-fig" key={piece.hash}>
                <div className="ed-stage">
                  <Link className="works-cover-button" href={pieceHref(piece.hash)} aria-label={`Watch ${piece.name} on the artwork page`}>
                    <img src={workAssetUrl(piece.file)} alt={piece.alt} decoding="async" />
                  </Link>
                </div>
                <figcaption>
                  <Link className="ed-resume-link" href={pieceHref(piece.hash)}>{piece.name}</Link>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section aria-labelledby="td-inside">
          <h3 id="td-inside">Inside the tool</h3>
          <div className="ed-gallery td-row">
            {screenshots.map((image) => (
              <EditorialFigure key={image.file} {...image} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
