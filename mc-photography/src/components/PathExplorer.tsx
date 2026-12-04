'use client';

import { useState } from 'react';
import { assetUrl, chaptersData, peekServices, venuesData } from '@/data/site';
import { ArrowUpRight } from './Icons';

type ExplorerTab = 'chapters' | 'production' | 'venues';

export function PathExplorer() {
  const [tab, setTab] = useState<ExplorerTab>('chapters');

  return (
    <section id="explorer" className="explorer-band">
      <div className="container">
        <div className="band-header-split">
          <div className="band-header-stack">
            <span className="eyebrow">IN-HOUSE PRODUCTION · ONE STUDIO</span>
            <h2 className="heading-h2">EXPLORE CELEBRATIONS &amp; PRODUCTION</h2>
            <p className="section-intro" style={{ maxWidth: '58ch' }}>
              Switch between celebration chapters, full-day production suites, and the eighteen
              New York banquet halls we service regularly.
            </p>
          </div>

          <div className="segmented-tabs-wrap">
            <div className="segmented-tabs" role="tablist" aria-label="Production explorer">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'chapters'}
                className={`segmented-tabs__btn${tab === 'chapters' ? ' is-active' : ''}`}
                onClick={() => setTab('chapters')}
              >
                Event Chapters
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'production'}
                className={`segmented-tabs__btn${tab === 'production' ? ' is-active' : ''}`}
                onClick={() => setTab('production')}
              >
                Production Suites
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'venues'}
                className={`segmented-tabs__btn${tab === 'venues' ? ' is-active' : ''}`}
                onClick={() => setTab('venues')}
              >
                18 NY Venues
              </button>
            </div>
          </div>
        </div>

        {tab === 'chapters' ? (
          <div className="feature-grid" role="tabpanel" aria-label="Event Chapters">
            {chaptersData.items.map((item) => (
              <a key={item.number} className="feature-card" href="#booking">
                <img
                  className="feature-card__img"
                  src={assetUrl(item.image)}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                />
                <span className="feature-card__scrim" />
                <div className="feature-card__top">
                  <span className="feature-card__tag">{item.tag}</span>
                </div>
                <div className="feature-card__bottom">
                  <div className="feature-card__copy">
                    <h3 className="feature-card__title">{item.shortTitle}</h3>
                    <p className="feature-card__desc">{item.description}</p>
                  </div>
                  <span className="feature-card__circle" aria-hidden="true">
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : null}

        {tab === 'production' ? (
          <div className="feature-grid" role="tabpanel" aria-label="Production Suites">
            {peekServices.map((service) => (
              <a key={service.key} className="feature-card" href="#booking">
                <img
                  className="feature-card__img"
                  src={assetUrl(service.image)}
                  alt={service.alt}
                  width={service.width}
                  height={service.height}
                  loading="lazy"
                />
                <span className="feature-card__scrim" />
                <div className="feature-card__top">
                  <span className="feature-card__tag">{service.tag}</span>
                </div>
                <div className="feature-card__bottom">
                  <div className="feature-card__copy">
                    <h3 className="feature-card__title">{service.name}</h3>
                    <p className="feature-card__desc">{service.summary}</p>
                  </div>
                  <span className="feature-card__circle" aria-hidden="true">
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : null}

        {tab === 'venues' ? (
          <div className="venues-panel" role="tabpanel" aria-label="18 New York Venues">
            <ul className="venues-panel__grid">
              {venuesData.map((venue) => (
                <li key={venue.name} className="venues-panel__item">
                  <span className="venues-panel__name">{venue.name}</span>
                  <span className="venues-panel__area">{venue.area}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
