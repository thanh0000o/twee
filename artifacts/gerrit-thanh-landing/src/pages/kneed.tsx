import { useEffect, type FC } from 'react';
import { WorkReturnNavigation } from '../components/work-return-navigation';
import { EditorialFigure } from '../components/editorial-figure';
import { useSavedPalette } from '../hooks/use-saved-palette';
import '../styles/editorial.css';
import './kneed.css';

const TITLE = 'Kneed | Thành Lambeets';

const pictures = [
  {
    file: 'kneed/editor.webp',
    previewFile: 'kneed/editor-small.webp',
    caption: 'The editor',
    alt: 'The Kneed editor with its own logo: a K with clouds, a knitted N, a furry E, an E of building blocks and a gold balloon D',
  },
  {
    file: 'kneed/trumpets.webp',
    previewFile: 'kneed/trumpets-small.webp',
    caption: 'Gold teeth',
    alt: 'A blue round creature with eight trumpets around its body and gold teeth, on a grainy yellow background',
  },
  {
    file: 'kneed/airbrush.webp',
    previewFile: 'kneed/airbrush-small.webp',
    caption: 'Airbrush in 2D',
    alt: 'A flat red mask with angry eyes and white airbrushed lines, with a soft purple glow',
  },
  {
    file: 'kneed/outline.webp',
    caption: 'Outline and glow',
    alt: 'A blue monster with big feet and red eyes, with a white outline and glow on a red background',
  },
  {
    file: 'kneed/slurp.webp',
    previewFile: 'kneed/slurp-small.webp',
    caption: 'Noodle bar',
    alt: 'The word SLURP written in noodles, with an egg, fish cake and red chopsticks lifting the last strands',
  },
  {
    file: 'kneed/bloom.webp',
    previewFile: 'kneed/bloom-small.webp',
    caption: 'Plant shop',
    alt: 'The word BLOOM made of a bush, a cactus, two flowers and a caterpillar',
  },
  {
    file: 'kneed/yolk.webp',
    previewFile: 'kneed/yolk-small.webp',
    caption: 'Breakfast place',
    alt: 'The word YOLK made of bacon, a fried egg, a sausage with mustard and buttered toast',
  },
  {
    file: 'kneed/fang.webp',
    previewFile: 'kneed/fang-small.webp',
    caption: 'Band',
    alt: 'The word FANG in sharp liquid chrome, with an eye in the A and a G that bites and sticks its tongue out',
  },
  {
    file: 'kneed/tribal.webp',
    previewFile: 'kneed/tribal-small.webp',
    caption: 'Tribal, 2D and 3D',
    alt: 'A tribal ornament: the left half is flat black ink, the right half the same lines in 3D chrome',
  },
  {
    file: 'kneed/monster.webp',
    previewFile: 'kneed/monster-small.webp',
    caption: 'Monster',
    alt: 'A green monster with three eyes, ram horns, tusks, a pierced split tongue and a beard of purple tentacles',
  },
  {
    file: 'kneed/island.webp',
    previewFile: 'kneed/island-small.webp',
    caption: 'Scene',
    alt: 'A floating island with a small house, trees and a pond, and a UFO taking a sheep',
  },
  {
    file: 'kneed/sour.webp',
    previewFile: 'kneed/sour-small.webp',
    caption: 'Text tool',
    alt: 'The text tool in Kneed, with the word SOUR in steel covered in pink slime',
  },
  {
    file: 'kneed/sculpt.webp',
    previewFile: 'kneed/sculpt-small.webp',
    caption: 'Sculpting',
    alt: 'The sculpt tools in Kneed, with a clay hand that has an eye in its palm',
  },
];

export const Kneed: FC = () => {
  const palette = useSavedPalette();

  useEffect(() => {
    const previousTitle = document.title;
    const description = 'A drawing tool in your browser, for 2D and 3D. For logos, characters, tribal and whole scenes, even if you have never done this.';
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
    <main className="ed ed-fit" data-palette={palette.name} lang="en">
      <header className="subpage-header ed-top">
        <WorkReturnNavigation filter={palette.filter} />
        <h1>{'{Kneed}'}</h1>
      </header>

      <div className="ed-cols">
        <article className="ed-col">
          <h2>What it is</h2>
          <p>
            Kneed is a drawing tool in your browser, for 2D and 3D. Draw a line and it's a real shape
            right away, in fur, clay, chrome or whatever you feel like.
          </p>
          <div className="ed-links">
            <a href="https://thanh0000o.github.io/drawtool/dist/kneed.html" target="_blank" rel="noopener noreferrer">{'{open Kneed}'}</a>
            <a href="https://github.com/thanh0000o/drawtool" target="_blank" rel="noopener noreferrer">{'{view on GitHub}'}</a>
          </div>
        </article>

        <section className="ed-col" aria-label="The philosophy">
          <h3>The philosophy</h3>
          <p>
            You shouldn't need three programs to finish an idea. Here you draw like in a simple
            Illustrator, and the brushes and light do what you'd normally open Photoshop and Blender
            for. It should look good from the first line, even if you've never done this.
          </p>
        </section>

        <section className="ed-col" aria-label="What you can make">
          <h3>What you can make</h3>
          <p>
            Cute monsters and logos are just where I started. You can also draw tribal, write with
            slime, sculpt a hand, build a monster with three eyes and a beard of tentacles, or make a
            whole scene. Save it as an image, or take it to Blender or a 3D printer.
          </p>
        </section>

        <section className="ed-col" aria-label="Where it stands">
          <h3>Where it stands</h3>
          <p>
            This is the first part and I keep adding to it. You can already use it on a computer. I come
            up with it and test it, Claude helps me build it. The brands here are made up.
          </p>
        </section>
      </div>

      <div className="ed-fit-zone">
        <section className="ed-gallery kneed-shots" aria-label="Pictures of Kneed">
          {pictures.map((picture, index) => (
            <EditorialFigure key={picture.file} {...picture} primary={index === 0} eager={index === 0} />
          ))}
        </section>
      </div>
    </main>
  );
};
