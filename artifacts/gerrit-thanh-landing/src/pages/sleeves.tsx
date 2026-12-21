import { useEffect, type FC } from 'react';
import { WorkReturnNavigation } from '../components/work-return-navigation';
import { EditorialFigure } from '../components/editorial-figure';
import { useSavedPalette } from '../hooks/use-saved-palette';
import '../styles/editorial.css';
import './sleeves.css';

const screenshots = [
  {
    file: 'sleeves/this-page.webp',
    caption: 'This page',
    alt: 'Sleeves window on a Vinted closet, with a search field, coloured filters and records that match a Discogs wantlist',
  },
  {
    file: 'sleeves/wantlist.webp',
    caption: 'Wantlist',
    alt: 'Sleeves wantlist tab with a big search button, a progress bar and lists of artists, labels and styles',
  },
  {
    file: 'sleeves/sellers.webp',
    caption: 'Sellers',
    alt: 'Sleeves sellers tab ranking two made-up sellers by how many liked records they have, with a Make bundle button',
  },
];

export const Sleeves: FC = () => {
  const palette = useSavedPalette();

  useEffect(() => {
    const previousTitle = document.title;
    const description = 'Sleeves: a small tool on top of Vinted that uses my Discogs to find the records I want and the sellers who have most of them.';
    const tags = [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', 'Sleeves | Thành Lambeets'],
      ['meta[property="og:description"]', description],
      ['meta[name="twitter:title"]', 'Sleeves | Thành Lambeets'],
      ['meta[name="twitter:description"]', description],
    ].map(([selector, content]) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      const previousContent = element?.content;
      if (element) element.content = content;
      return { element, previousContent };
    });
    document.title = 'Sleeves | Thành Lambeets';
    return () => {
      document.title = previousTitle;
      tags.forEach(({ element, previousContent }) => {
        if (element && previousContent !== undefined) element.content = previousContent;
      });
    };
  }, []);

  return (
    <main className="ed" data-palette={palette.name} lang="en">
      <header className="subpage-header ed-top">
        <WorkReturnNavigation filter={palette.filter} />
        <h1>{'{Sleeves}'}</h1>
      </header>

      <div className="ed-cols">
        <article className="ed-col">
          <h2>Why I made it</h2>
          <p>
            I look for records on Vinted, and some sellers there have around 2,000 items.
            Vinted has no way to search inside one closet. I wanted something
            like Ctrl+F for a seller's page, linked to my Discogs, so it knows what I like and
            points out records I would otherwise scroll past.
          </p>
          <div className="ed-links">
            <a href="https://github.com/thanh0000o/sleeves" target="_blank" rel="noopener noreferrer">{'{view on GitHub}'}</a>
          </div>
        </article>

        <section className="ed-col" aria-label="What it does">
          <h3>What it does</h3>
          <p>
            Sleeves adds a small window to Vinted. It compares the records on the page with my
            wantlist, collection and styles, and colours each tip by why it fits. It can also work
            through my wantlist one search at a time, and rank the sellers I came across by how
            many records they have for me or how many of my likes they sell, so I can order them
            in one bundle.
          </p>
        </section>

        <section className="ed-col" aria-label="How I made it">
          <h3>How I made it</h3>
          <p>
            I designed and tested it with Claude, step by step, from a search field to the
            seller ranking. I made it for myself and a friend, so it speaks English, Dutch,
            German and French, and new users start with one simple screen. It runs as a userscript
            in Tampermonkey.
          </p>
        </section>

        <section className="ed-col" aria-label="Where it stands">
          <h3>Where it stands</h3>
          <p>
            I am testing it now. Some early tips were wrong because an artist's name also
            appeared in other titles, so Discogs now has to confirm who made a record.
            Sleeves only reads pages I open myself, but Vinted's terms forbid tools it has not
            approved, so using it is at your own risk.
          </p>
        </section>
      </div>

      <section className="ed-gallery ed-gallery--free sleeves-shots" aria-label="Sleeves screenshots, with made-up sellers">
        {screenshots.map((image, index) => (
          <EditorialFigure key={image.file} file={image.file} alt={image.alt} caption={image.caption} eager={index === 0} />
        ))}
      </section>
    </main>
  );
};
