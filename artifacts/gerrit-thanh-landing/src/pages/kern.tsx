import { useEffect, type FC } from 'react';
import { WorkReturnNavigation } from '../components/work-return-navigation';
import { WorkImagePreview } from '../components/work-image-preview';
import { WorkVideo } from '../components/work-video';
import { useSavedPalette } from '../hooks/use-saved-palette';
import { workAssetUrl } from '../lib/works';
import '../styles/editorial.css';
import './kern.css';

const colors = [
  { name: 'Green', hex: '#12372A', use: 'text, buttons and the logo' },
  { name: 'Coral', hex: '#F4705F', use: 'accent only, never text on white' },
  { name: 'White', hex: '#FFFFFF', use: 'space' },
  { name: 'Sand', hex: '#F5F3EF', use: 'surfaces and your own messages' },
  { name: 'Soft coral', hex: '#FDEDEA', use: 'labels and notices' },
  { name: 'Line', hex: '#E6E9E4', use: 'borders and dividers' },
  { name: 'Grey', hex: '#5E6E66', use: 'captions' },
  { name: 'Dark', hex: '#121212', use: 'background in dark mode' },
];

const combinations = [
  { file: 'kern/brand/kern-logo-groen.svg', bg: '#FFFFFF', caption: 'Green on white, the main version', alt: 'Green Kern logo with a coral dot on white' },
  { file: 'kern/brand/kern-logo-wit.svg', bg: '#12372A', caption: 'White on green', alt: 'White Kern logo with a coral dot on deep green' },
  { file: 'kern/brand/kern-logo-groen.svg', bg: '#F5F3EF', caption: 'Green on sand', alt: 'Green Kern logo with a coral dot on sand' },
  { file: 'kern/brand/kern-logo-wit.svg', bg: '#121212', caption: 'White on dark, for dark mode', alt: 'White Kern logo with a coral dot on near black' },
  { file: 'kern/brand/kern-logo-groen-eenkleur.svg', bg: '#FFFFFF', caption: 'One colour, green', alt: 'Kern logo entirely in green on white' },
  { file: 'kern/brand/kern-logo-wit-eenkleur.svg', bg: '#12372A', caption: 'One colour, white on green', alt: 'Kern logo entirely in white on deep green' },
  { file: 'kern/brand/kern-logo-zwart.svg', bg: '#FFFFFF', caption: 'Black, for print in one colour', alt: 'Kern logo entirely in black on white' },
  { file: 'kern/brand/kern-mark-groen.svg', bg: '#FFFFFF', caption: 'Symbol alone, green', alt: 'Kern K symbol in green with a coral dot', mark: true },
  { file: 'kern/brand/kern-mark-wit.svg', bg: '#12372A', caption: 'Symbol alone, white on green', alt: 'Kern K symbol in white with a coral dot on green', mark: true },
  { file: 'kern/brand/kern-icoon-groen.svg', bg: '#FFFFFF', caption: 'App icon, green', alt: 'Green rounded app icon with a white K and a coral dot', mark: true },
  { file: 'kern/brand/kern-icoon-koraal.svg', bg: '#FFFFFF', caption: 'App icon, coral', alt: 'Coral rounded app icon with a white K and a green dot', mark: true },
  { file: 'kern/brand/kern-icoon-creme.svg', bg: '#FFFFFF', caption: 'App icon, sand', alt: 'Sand rounded app icon with a green K and a coral dot', mark: true },
];

const demos = [
  {
    file: 'kern-chat-en-feiten',
    ratio: '2320 / 880',
    caption: 'The demo chat and the facts, as they play on the start page',
    label: 'Demo film: the Kern start page shows a short chat with the coach on the left and facts about looking for work on the right',
    main: true,
  },
  {
    file: 'kern-aankomst',
    ratio: '1600 / 1000',
    caption: 'Arriving on the start page',
    label: 'Demo film: the Kern start page opens with the title, the button to the test version and a crayon drawing of green hills with a coral sun',
  },
  {
    file: 'kern-overgang',
    ratio: '1600 / 1000',
    caption: 'To the test version: the sun rises and the hills sink',
    label: 'Demo film: after a click on the button the coral sun rises to the top, the hills sink and the coach of the test version appears in front',
  },
];

export const Kern: FC = () => {
  const palette = useSavedPalette();

  useEffect(() => {
    const previousTitle = document.title;
    const description = 'Kern: the very beginning of a platform for job seekers in Belgium. The coach is being tested; design version 1 with logo, colours and colour combinations.';
    const tags = [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', 'Kern | Thành Lambeets'],
      ['meta[property="og:description"]', description],
      ['meta[name="twitter:title"]', 'Kern | Thành Lambeets'],
      ['meta[name="twitter:description"]', description],
    ].map(([selector, content]) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      const previousContent = element?.content;
      if (element) element.content = content;
      return { element, previousContent };
    });
    document.title = 'Kern | Thành Lambeets';
    return () => {
      document.title = previousTitle;
      tags.forEach(({ element, previousContent }) => {
        if (element && previousContent !== undefined) element.content = previousContent;
      });
    };
  }, []);

  return (
    <main className="ed ed-kern" data-palette={palette.name} lang="en">
      <header className="subpage-header ed-top">
        <WorkReturnNavigation filter={palette.filter} />
        <h1>{'{kern}'}</h1>
      </header>

      <div className="ed-cols">
        <article className="ed-col">
          <h2>Kern, a platform for job seekers</h2>
          <p>
            Kern starts from one thought: you can only show an employer who you are
            once you know it yourself. Many people write what they think a company
            wants to hear, and so they all end up sounding the same. I want to make
            a place that helps you find your own story first, and that stays with you
            from your last exam to your first job and after.
          </p>
          <section aria-label="Role">
            <h3>Role &amp; tools</h3>
            <p>
              Idea, design and project lead. The logo and design were made in Adobe
              Illustrator, part of the Adobe Creative Suite. Planned in Jira and
              Confluence, built with Claude Code.
            </p>
          </section>
        </article>

        <section className="ed-col" aria-label="Where it stands">
          <h3>Where it stands</h3>
          <p>
            This is the very beginning. Right now I am testing the coach myself,
            one conversation at a time, to see where it helps and where it falls
            short. Soon it opens to the first public testers and to people I know.
          </p>
          <p>
            I still have a lot of work ahead. What you see on this page is what
            already exists: a test version with a start page and a coach, a logo,
            a colour system and a first design brief.
          </p>
          <section aria-label="Design version 1">
            <h3>Design version 1</h3>
            <p>
              The design is a first version too, and I am not there yet. It will
              change once other people start using Kern. The first design brief,
              eleven pages in Dutch, is{' '}
              <a className="ed-resume-link" href={workAssetUrl('kern/kern-design-brief.pdf')} target="_blank" rel="noreferrer">
                available as a PDF
              </a>
              .
            </p>
          </section>
        </section>

        <section className="ed-col" aria-label="Kern logo">
          <div className="ed-logo">
            <div className="ed-stage">
              <WorkImagePreview src={workAssetUrl('kern/brand/kern-logo-groen.svg')} alt="Kern logo: a K made of a straight stem and an open arrow, with a coral dot in the opening" label="Open the Kern logo at full size">
                <img src={workAssetUrl('kern/brand/kern-logo-groen.svg')} alt="Kern logo: a K made of a straight stem and an open arrow, with a coral dot in the opening" />
              </WorkImagePreview>
            </div>
          </div>
          <p>
            The coral dot in the K is the core: the point where you start.
          </p>
        </section>

        <section className="ed-col" aria-label="Colours">
          <h3>Colours</h3>
          <ul className="ed-list">
            {colors.map((c) => (
              <li key={c.hex}>
                <span className="ed-swatch" style={{ background: c.hex }} aria-hidden="true" />
                <span>
                  {c.name} <code>{c.hex}</code>
                  <span className="kern-use">{c.use}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="ed-note kern-ratio">About 75% white, 20% green and 5% coral.</p>
        </section>
      </div>

      <div className="ed-cols kern-heading">
        <section className="ed-col" aria-label="About the demo">
          <h3>The test version, in motion</h3>
          <p>
            Recorded from the test version in December 2026. The start page shows
            Kern through a short demo chat, next to facts about looking for work.
            One button leads to the coach: the sun rises, the hills sink and the
            app comes up in front.
          </p>
        </section>
      </div>
      <section className="ed-gallery kern-demo" aria-label="Kern demo films">
        {demos.map((d) => (
          <figure key={d.file} className={`ed-fig${d.main ? ' kern-demo-main' : ''}`}>
            <div className="ed-stage">
              <WorkVideo
                src={workAssetUrl(`kern/demo/${d.file}.mp4`)}
                poster={workAssetUrl(`kern/demo/${d.file}-poster.webp`)}
                label={d.label}
                ratio={d.ratio}
              />
            </div>
            <figcaption>{d.caption}</figcaption>
          </figure>
        ))}
      </section>

      <div className="ed-cols kern-heading">
        <section className="ed-col" aria-label="About the colour combinations">
          <h3>Colour combinations</h3>
          <p>Every version of the logo, the symbol and the app icon that the brief allows.</p>
        </section>
      </div>
      <section className="kern-combos" aria-label="Kern colour combinations">
        {combinations.map((c, i) => (
          <figure key={c.caption} className="kern-combo">
            <div className={`kern-tile${c.mark ? ' kern-tile--mark' : ''}`} style={{ background: c.bg }}>
              <img src={workAssetUrl(c.file)} alt={c.alt} loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <span className="kern-num">{String(i + 1).padStart(2, '0')}</span>
              {c.caption}
            </figcaption>
          </figure>
        ))}
      </section>

      <div className="ed-cols kern-heading">
        <section className="ed-col" aria-label="About all logo colours">
          <h3>All colours I tried</h3>
          <p>
            Before choosing green and coral, I tried 32 combinations. Each one shows
            the logo on white and the symbol on the dark colour and on the accent.
            Number 1 is the current choice.{' '}
            <a className="ed-resume-link" href={workAssetUrl('kern/kern-logo-kleuren.pdf')} target="_blank" rel="noreferrer">
              Open the overview as a PDF
            </a>
            .
          </p>
        </section>
      </div>
      <section className="kern-overview" aria-label="Overview of 32 logo colour combinations">
        <figure className="ed-fig kern-overview-fig">
          <div className="ed-stage">
            <WorkImagePreview src={workAssetUrl('kern/logo-kleuren.webp')} alt="Overview of 32 colour combinations for the Kern logo, each with the logo on white, two app icons and two colour codes; number 1, deep green and coral, is marked as the choice" label="Open the overview of all logo colours at full size">
              <img src={workAssetUrl('kern/logo-kleuren-small.webp')} alt="Overview of 32 colour combinations for the Kern logo, each with the logo on white, two app icons and two colour codes; number 1, deep green and coral, is marked as the choice" loading="lazy" decoding="async" />
            </WorkImagePreview>
          </div>
        </figure>
      </section>
    </main>
  );
};
