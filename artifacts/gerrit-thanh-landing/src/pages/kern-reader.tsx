import { useEffect, type FC } from 'react';
import { WorkReturnNavigation } from '../components/work-return-navigation';
import { WorkImagePreview } from '../components/work-image-preview';
import { useSavedPalette } from '../hooks/use-saved-palette';
import { workAssetUrl } from '../lib/works';
import './vacature-agent.css';
import '../styles/editorial.css';
import './kern-reader.css';

const TITLE = 'Kern Reader | Thành Lambeets';
const GITHUB = 'https://github.com/thanh0000o/kern-reader';
const LOGO_ALT = 'Kern Reader logo: a coral sun over green hills, drawn in crayon';

export const KernReader: FC = () => {
  const palette = useSavedPalette();

  useEffect(() => {
    const previousTitle = document.title;
    const description = 'Kern Reader: the part of Kern that finds open vacancies on the career pages of Belgian employers. In development.';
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
    <main className="ed ed-job-agent ed-kern-reader" data-palette={palette.name} lang="en">
      <header className="subpage-header ed-top">
        <WorkReturnNavigation filter={palette.filter} />
        <h1>{'{Kern Reader}'}</h1>
      </header>

      <div className="ed-cols">
        <article className="ed-col">
          <div className="ed-logo">
            <WorkImagePreview src={workAssetUrl('kern-reader/kern-reader-logo.webp')} alt={LOGO_ALT} label="Open the Kern Reader logo at full size">
              <img src={workAssetUrl('kern-reader/kern-reader-logo-small.webp')} alt={LOGO_ALT} width={220} height={220} />
            </WorkImagePreview>
          </div>
          <h2>Kern Reader</h2>
          <p>
            Kern Reader is the part of <a className="ed-resume-link" href="/works/kern">Kern</a> that
            looks for vacancies. It visits the career pages of Belgian employers, keeps
            the jobs that are in Belgium and still open, and puts them in one list that
            Kern can search. I wanted my own tool for this, so Kern does not depend on a
            paid scraping service or pay for every search when more people use it.
          </p>
          <section aria-label="Role and tools">
            <h3>Role &amp; tools</h3>
            <p>
              Idea, direction and testing. Built with Claude, in my own GitHub repository.
            </p>
            <p>
              <a className="ed-resume-link" href={GITHUB} target="_blank" rel="noreferrer">
                View Kern Reader on GitHub
              </a>
            </p>
          </section>
        </article>

        <section className="ed-col" aria-label="How it works">
          <h3>How it works</h3>
          <p>
            It finds Belgian employers in Wikidata, an open database, and looks for the
            jobs link on their website. When a company uses a recruitment system with an
            open job feed, it reads that feed. Otherwise it follows the links on the
            career page, including PDFs and pages that need JavaScript.
          </p>
          <section aria-label="Only open jobs">
            <h3>Only open jobs</h3>
            <p>
              Old postings often stay online for years. Kern Reader leaves out jobs with a
              closing date that has passed, jobs posted more than six months ago and pages
              that say a job is filled. Just before Kern shows a job, it checks on the
              website itself that the job is still there.
            </p>
          </section>
        </section>

        <section className="ed-col" aria-label="Boundaries">
          <h3>Deliberate boundaries</h3>
          <p>
            It follows each website's robots.txt, reads one page at a time and does not
            work around sites that block it. When a site cannot be read, Kern tells the
            job seeker to take a look at that company themselves. It never reads LinkedIn.
          </p>
          <section aria-label="Where it stands">
            <h3>Where it stands</h3>
            <p>
              The first test runs in December 2026 went through 426 employers and kept 469
              open vacancies. Kern Reader is not connected to Kern yet.
            </p>
          </section>
        </section>

        <section className="ed-col" aria-label="What comes next">
          <h3>What comes next</h3>
          <p>
            The coach in Kern gets to know each person: their CV, interests and region.
            With that, Kern should pick the jobs that fit them, so someone who wants to
            work in pharma gets a different list from someone who wants to work in a hotel.
          </p>
          <p>
            Kern Reader will also work together with vacancy APIs, such as the one from
            VDAB. Employers' own websites show jobs that may be missing on the big job
            sites, and the APIs fill in the many smaller employers Kern Reader does not
            know yet.
          </p>
        </section>
      </div>
    </main>
  );
};
