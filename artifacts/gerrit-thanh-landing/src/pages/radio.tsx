import { useEffect, type FC } from 'react';
import { WorkReturnNavigation } from '../components/work-return-navigation';
import { EditorialFigure } from '../components/editorial-figure';
import { useSavedPalette } from '../hooks/use-saved-palette';
import '../styles/editorial.css';
import './radio.css';

const TITLE = 'Radio Thanh | Thành Lambeets';

const screenshots = [
  {
    file: 'radio/site.webp',
    previewFile: 'radio/site-small.webp',
    caption: 'The radio',
    alt: 'The radio site: a 3D stereo with two speakers on a black background, coming soon in green on its displays, and two old computer windows with an announcement and a chat',
  },
  {
    file: 'radio/turntable.webp',
    caption: 'The turntable',
    alt: 'Close-up of the 3D turntable with its lid closed, above the tuner with radio thanh on the display',
  },
  {
    file: 'radio/cassette-deck.webp',
    caption: 'The cassette deck',
    alt: 'Close-up of the 3D double cassette deck with two tapes and coming soon on the small display',
  },
];

export const Radio: FC = () => {
  const palette = useSavedPalette();

  useEffect(() => {
    const previousTitle = document.title;
    const description = 'Radio Thanh: an online radio with the music Linky and I collect, played on a 3D remake of the stereo my dad gave me. Coming soon.';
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
    <main className="ed ed-compact-work ed-compact-brand" data-palette={palette.name} lang="en">
      <header className="subpage-header ed-top">
        <WorkReturnNavigation filter={palette.filter} />
        <h1>{'{Radio Thanh}'}</h1>
      </header>

      <div className="ed-cols">
        <article className="ed-col">
          <h2>The idea</h2>
          <p>
            I want a radio of my own, with the music Linky and I collect. A music station for
            anyone who wants to hear our music.
          </p>
          <div className="ed-links">
            <a href="https://thanhlambeets.com/" target="_blank" rel="noopener noreferrer">{'{open the radio}'}</a>
          </div>
        </article>

        <section className="ed-col" aria-label="The stereo">
          <h3>The stereo</h3>
          <p>
            The player is my own sound system, a Sony LBT-D305 my dad gave me, remade in 3D. You
            can drag to look around, zoom in, press the buttons and open the lid. I made it step
            by step with Claude.
          </p>
        </section>

        <section className="ed-col" aria-label="Where it stands">
          <h3>Where it stands</h3>
          <p>
            The site is online, but you can't listen yet. You can already leave us a message in
            the chat. It started as a solo project and is now a collaboration with Linky. We're
            still brainstorming, and a new name is coming.
          </p>
        </section>
      </div>

      <section className="ed-gallery radio-shots" aria-label="Pictures of the radio">
        {screenshots.map((image, index) => (
          <EditorialFigure key={image.file} {...image} primary={index === 0} eager={index === 0} />
        ))}
      </section>
    </main>
  );
};
