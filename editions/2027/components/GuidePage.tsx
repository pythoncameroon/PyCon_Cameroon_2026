import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import type { Photo } from '../content/edition2026';
import { Icon, type IconName } from './GuideIcons';
import { Arrow } from './Mark';
import { PageScope } from './ui';
import { T, type L } from './T';
import '../app/[lang]/pages.css';
import '../app/[lang]/attend/attend.css';
import '../app/[lang]/guide.css';

/*
 * The layout shared by the Tickets, Financial aid and Code of conduct pages. It reuses the Attend
 * page's travel-dossier parts (navy cover, index, sticky chapter headings), so the three pages read
 * as chapters of the same guide. Page-specific bits live in app/guide.css, scoped to 'guide'.
 */

/** `icon` is the chapter's badge, beside its heading and in the index. `aside` sits under the heading,
 * in its left column on wide screens. */
export type Chapter = { id: string; icon: IconName; title: L; note: ReactNode; body: ReactNode; aside?: ReactNode };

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
  visual,
  chapters,
}: {
  name: string;
  title: L;
  highlight: L;
  lede: L;
  action: { href: string; label: L };
  /** The cover picture: a printed photo, or `visual` in its place (the Tickets page's ticket stack). */
  photo?: Photo & { position?: string };
  visual?: ReactNode;
  chapters: Chapter[];
}) {
  // The longest line of the title, in either language: the cover sizes the type so it never wraps.
  const chars = Math.max(title.en.length, title.fr.length, highlight.en.length, highlight.fr.length);
  // Without a photo or a visual, the cover is type only: the title on one side, the lede and action on the other.
  const plain = !visual && !photo;
  const caption = typeof photo?.caption === 'string' ? photo.caption : photo?.caption && <T v={photo.caption} />;

  return (
    <PageScope name={`inner attend guide ${name}`}>
      <section className={`attend-cover deep${plain ? ' guide-cover--plain' : ''}`} aria-labelledby={`${name}-title`}>
        <div className="wrap attend-cover__in">
          <div className="attend-cover__intro">
            <div className="guide-cover__head">
              <h1
                className="attend-cover__title guide-title"
                id={`${name}-title`}
                data-hero
                style={{ '--title-chars': chars } as CSSProperties}
              >
                <bdi className="guide-title__line"><Bi v={title} /></bdi> <span><Bi v={highlight} /></span>
              </h1>
            </div>
            <div className="guide-cover__side">
              <p className="attend-cover__lede" data-hero>
                <T v={lede} />
              </p>
              <a className="btn btn--taxi attend-cover__action" href={action.href} data-hero>
                <T v={action.label} /> <Arrow />
              </a>
            </div>
          </div>

          {!plain && <div className="attend-cover__stage" data-hero>
            {visual ?? (photo && (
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
            ))}
          </div>}
        </div>
      </section>

      <nav className="attend-index wrap" aria-label="On this page" style={{ '--guide-cols': chapters.length } as CSSProperties}>
        <p className="attend-index__title"><T en="On this page" fr="Sur cette page" /></p>
        <ol data-stagger>
          {chapters.map((chapter) => (
            <li key={chapter.id}>
              <a href={`#${chapter.id}`}>
                <Icon name={chapter.icon} className="guide-index__icon" />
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
            <div className="attend-chapter__heading" data-stagger>
              <span className="guide-badge" data-pop><Icon name={chapter.icon} /></span>
              <h2 className="attend-chapter__title" id={`${chapter.id}-title`}><T v={chapter.title} /></h2>
              <p className="attend-chapter__note">{chapter.note}</p>
              {chapter.aside}
            </div>
            <div className="attend-chapter__body" data-stagger>{chapter.body}</div>
          </section>
        ))}
      </div>
    </PageScope>
  );
}

export type GuideItem = { icon: IconName; title?: L; text: L };

/** Tiles with an icon, an optional title and a line: what a ticket or a grant covers, who can apply. */
export function GuideCards({ items }: { items: GuideItem[] }) {
  return (
    <ul className="guide-cards" data-stagger style={{ '--cols': items.length % 3 === 0 ? 3 : 2 } as CSSProperties}>
      {items.map((item) => (
        <li key={item.text.en} className="guide-card">
          <span className="guide-card__icon"><Icon name={item.icon} /></span>
          {item.title && <p className="guide-card__title"><T v={item.title} /></p>}
          <p className="guide-card__text"><T v={item.text} /></p>
        </li>
      ))}
    </ul>
  );
}

/** Short facts, each with its icon: dates, city, venue, currency. */
export function GuideFacts({ items }: { items: { icon: IconName; label: L; value: ReactNode }[] }) {
  return (
    <dl className="guide-facts" data-stagger style={{ '--cols': items.length % 3 === 0 ? 3 : 2 } as CSSProperties}>
      {items.map((item, index) => (
        <div key={`${item.label.en}-${index}`}>
          <span className="guide-facts__icon"><Icon name={item.icon} /></span>
          <dt><T v={item.label} /></dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Steps in order, on a line: each one has its icon, and the line shows the way through. */
export function GuideTimeline({ steps }: { steps: GuideItem[] }) {
  return (
    <ol className="guide-timeline" data-stagger>
      {steps.map((step) => (
        <li key={step.text.en}>
          <span className="guide-timeline__icon"><Icon name={step.icon} /></span>
          <div>
            {step.title && <p className="guide-timeline__title"><T v={step.title} /></p>}
            <p><T v={step.text} /></p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** What to do (ticks) or what is not allowed (crosses). */
export function GuideChecks({ items, tone }: { items: L[]; tone: 'do' | 'dont' }) {
  return (
    <ul className={`guide-checks guide-checks--${tone}`} data-stagger>
      {items.map((item) => (
        <li key={item.en}>
          <span className="guide-checks__mark"><Icon name={tone === 'do' ? 'check' : 'cross'} /></span>
          <span><T v={item} /></span>
        </li>
      ))}
    </ul>
  );
}

/** A note set apart in a tinted panel, with its icon. `tone="warn"` for rules, `"sun"` for good news. */
export function GuideCallout({ icon, tone = 'river', children }: { icon: IconName; tone?: 'river' | 'sun' | 'warn'; children: ReactNode }) {
  return (
    <div className={`guide-callout guide-callout--${tone}`}>
      <span className="guide-callout__icon"><Icon name={icon} /></span>
      <div className="guide-callout__body">{children}</div>
    </div>
  );
}
