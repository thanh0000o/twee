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
    how: 'ARBO is a small path in the Arboretum in Tervuren. I filmed it, turned the video into a 3D scan made of points and added lights that flash on the beat.',
  },
  {
    hash: 'red-flower',
    name: 'Red flower',
    file: 'touchdesigner-tool/red-flower.webp',
    alt: 'A glossy dark red flower on a black background',
    how: 'The red flower started as a photo of a white orchid. The tool turned it into thousands of glossy red points that slowly grow out of the dark.',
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
    const description = 'A TouchDesigner tool that makes it easy to create videos that move to music, for people who find TouchDesigner hard to get into. Work in progress.';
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
            open the program and find an empty grid. I want to make it easy to create videos that
            move to music. You load a photo, add a track and play with the sliders until you like
            what you see. You learn how it works along the way.
          </p>
        </article>

        <section className="ed-col" aria-label="Where it's going">
          <h3>Where it's going</h3>
          <p>
            The goal is to create visuals for an entire DJ mix. You upload your own videos, turn
            them into visuals and adjust every detail to your taste. Later, it may become a web
            tool, so beginners can start without opening TouchDesigner.
          </p>
        </section>

        <section className="ed-col" aria-label="Where it stands">
          <h3>Where it stands</h3>
          <p>
            The tool is still in development. It has a lot of parameters, the structure is messy
            and there is plenty of work left. I used it to make{' '}
            <Link className="ed-resume-link" href={pieceHref('arbo')}>ARBO</Link> and the{' '}
            <Link className="ed-resume-link" href={pieceHref('red-flower')}>red flower</Link>.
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
          <div className="td-how">
            {pieces.map((piece) => <p key={piece.hash}>{piece.how}</p>)}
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
