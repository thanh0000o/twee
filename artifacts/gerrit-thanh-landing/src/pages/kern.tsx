import { useEffect, type FC } from 'react';
import { WorkReturnNavigation } from '../components/work-return-navigation';
import { WorkImagePreview } from '../components/work-image-preview';
import { EditorialFigure } from '../components/editorial-figure';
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

const briefPages = [
  'Cover',
  'The idea',
  'Icons',
  'Logo',
  'Symbol',
  'Colours',
  'Type',
  'Interface',
  'Tone of voice',
  'Light and dark',
  'Back cover',
].map((caption, i) => {
  const n = String(i + 1).padStart(2, '0');
  return {
    file: `kern/brief/page-${n}.webp`,
    previewFile: `kern/brief/page-${n}-small.webp`,
    caption,
    alt: `Kern design brief, page ${i + 1}: ${caption.toLowerCase()}`,
  };
});

export const Kern: FC = () => {
  const palette = useSavedPalette();

  useEffect(() => {
    const previousTitle = document.title;
    const description = 'Kern: a platform for job seekers in Belgium, now in a test version. The first design brief, with logo, colours and every colour combination.';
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
            Kern is a platform I am building for job seekers in Belgium, from your
            last exam to your first contract and beyond. Most people figure out
            applying on their own, spread over job sites, CV tools, agencies and rules.
            Kern brings that together around one profile that starts with who you are.
          </p>
          <section aria-label="Role">
            <h3>Role &amp; tools</h3>
            <p>
              Idea, concept, design brief and project lead. I plan the work in sprints
              in Jira and keep my decisions in Confluence. The test version is built
              with Claude Code and runs on Vercel.
            </p>
          </section>
        </article>

        <section className="ed-col" aria-label="Test version">
          <h3>Test version</h3>
          <p>
            Kern is in a test version. The first part is online: an application coach
            that asks questions before it writes anything, so your letter sounds like
            you. It is closed with an access code while I look for five testers who
            tell me honestly what does not work.
          </p>
          <section aria-label="Design version 1">
            <h3>Design version 1</h3>
            <p>
              This is the first version of the design, and I am not there yet. The
              brief sets out the logo, colours, type, icons, interface and tone of
              voice. After the tests I expect to change parts of it.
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
            The K has a straight stem and an open arrow. The coral dot in the opening
            is the core, the point where everything comes together.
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
        <section className="ed-col" aria-label="About the design brief">
          <h3>Design brief, version 1.0</h3>
          <p>
            December 2026, eleven pages, in Dutch.{' '}
            <a className="ed-resume-link" href={workAssetUrl('kern/kern-design-brief.pdf')} target="_blank" rel="noreferrer">
              Open the full brief as a PDF
            </a>
            .
          </p>
        </section>
      </div>
      <section className="ed-gallery kern-brief" aria-label="Kern design brief pages">
        {briefPages.map((p, i) => (
          <EditorialFigure key={p.file} file={p.file} previewFile={p.previewFile} alt={p.alt} caption={p.caption} eager={i < 2} />
        ))}
      </section>
    </main>
  );
};
