import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import type { Photo } from '../content/edition2026';
import { Arrow } from './Mark';
import { PageScope } from './ui';
import { T, type L } from './T';
import '../app/pages.css';
import '../app/attend/attend.css';
import '../app/guide.css';

/*
 * The layout shared by the Tickets, Financial aid and Code of conduct pages. It reuses the Attend
 * page's travel-dossier parts (navy cover, index, sticky chapter headings), so the three pages read
 * as chapters of the same guide. Page-specific bits live in app/guide.css, scoped to 'guide'.
 */

export type Chapter = { id: string; title: L; note: ReactNode; body: ReactNode };

/** Like T, but with <bdi> wrappers: attend.css colours every direct <span> of the cover title. */
function Bi({ v }: { v: L }) {
  return (
    <>
      <bdi data-l="en" lang="en">{v.en}</bdi>
      <bdi data-l="fr" lang="fr">{v.fr}</bdi>
    </>
  );
}

export function GuidePage({
  name,
  title,
  highlight,
  lede,
  action,
  photo,
  chapters,
}: {
  name: string;
  title: L;
  highlight: L;
  lede: L;
  action: { href: string; label: L };
  photo: Photo & { position?: string };
  chapters: Chapter[];
}) {
  // The longest line of the title, in either language: the cover sizes the type so it never wraps.
  const chars = Math.max(title.en.length, title.fr.length, highlight.en.length, highlight.fr.length);
  const caption = typeof photo.caption === 'string' ? photo.caption : photo.caption && <T v={photo.caption} />;

  return (
    <PageScope name={`inner attend guide ${name}`}>
      <section className="attend-cover deep" aria-labelledby={`${name}-title`}>
        <div className="wrap attend-cover__in">
          <div className="attend-cover__intro">
            <h1
              className="attend-cover__title guide-title"
              id={`${name}-title`}
              data-hero
              style={{ '--title-chars': chars } as CSSProperties}
            >
              <bdi className="guide-title__line"><Bi v={title} /></bdi> <span><Bi v={highlight} /></span>
            </h1>
            <p className="attend-cover__lede" data-hero>
              <T v={lede} />
            </p>
            <a className="btn btn--taxi attend-cover__action" href={action.href} data-hero>
              <T v={action.label} /> <Arrow />
            </a>
          </div>

          <div className="attend-cover__stage" data-hero>
            <figure className="attend-cover__photo">
              <div className="attend-cover__frame">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority
                  sizes="(min-width: 960px) 40vw, 100vw"
                  style={photo.position ? { objectPosition: photo.position } : undefined}
                />
              </div>
              {caption && <figcaption>{caption}</figcaption>}
            </figure>
          </div>
        </div>
      </section>

      <nav className="attend-index wrap" aria-label="On this page" style={{ '--guide-cols': chapters.length } as CSSProperties}>
        <p className="attend-index__title"><T en="On this page" fr="Sur cette page" /></p>
        <ol>
          {chapters.map((chapter) => (
            <li key={chapter.id}>
              <a href={`#${chapter.id}`}>
                <span><T v={chapter.title} /></span>
                <Arrow />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="wrap attend-guide">
        {chapters.map((chapter) => (
          <section key={chapter.id} id={chapter.id} aria-labelledby={`${chapter.id}-title`} className="attend-chapter">
            <div className="attend-chapter__heading">
              <h2 className="attend-chapter__title" id={`${chapter.id}-title`}><T v={chapter.title} /></h2>
              <p className="attend-chapter__note">{chapter.note}</p>
            </div>
            <div className="attend-chapter__body">{chapter.body}</div>
          </section>
        ))}
      </div>
    </PageScope>
  );
}

/** A list where every item exists in both languages. `ordered` for steps that happen in sequence. */
export function GuideList({ items, ordered = false }: { items: L[]; ordered?: boolean }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className={ordered ? 'guide-steps' : 'guide-list'}>
      {items.map((item) => (
        <li key={item.en}><T v={item} /></li>
      ))}
    </Tag>
  );
}
