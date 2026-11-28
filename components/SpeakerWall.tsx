import Image from 'next/image';
import { SPEAKERS, SPEAKER_PHOTOS_2026 } from '../content/speakers2026';
import { Weave } from './Weave';

const complete = (value: string) => value && !value.trim().endsWith('…');
const SORTED = [...SPEAKERS].sort((a, b) => a.name.localeCompare(b.name));

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

export default function SpeakerWall() {
  return (
    <div className="wall">
      <ul className="wall__list">
        {SORTED.map((speaker, index) => {
          const photo = SPEAKER_PHOTOS_2026[speaker.name];

          return (
            <li className="wall-card" key={speaker.name} data-reveal>
              <div className={`wall-card__print wall-card__print--${index % 3}`}>
                <div className={`wall-card__portrait${photo ? '' : ' wall-card__portrait--placeholder'}`}>
                  {photo ? (
                    <Image
                      className="wall-card__photo"
                      src={photo}
                      alt={`Photo of ${speaker.name}`}
                      fill
                      sizes="(min-width: 1060px) 30vw, (min-width: 620px) 46vw, calc(100vw - 40px)"
                    />
                  ) : (
                    <span className="wall-card__monogram" aria-hidden="true">
                      {initials(speaker.name)}
                    </span>
                  )}
                  <div className="wall-card__portrait-brand" aria-hidden="true">
                    <span className="wall-card__edition">PyCon Cameroon · 2026</span>
                    <Weave accent className="wall-card__weave" />
                  </div>
                </div>
              </div>
              <div className="wall-card__text">
                <h3 className="wall-card__name h3">{speaker.name}</h3>
                {complete(speaker.role) && <p className="wall-card__role muted">{speaker.role}</p>}
                {complete(speaker.talk) && <p className="wall-card__talk serif">“{speaker.talk}”</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
