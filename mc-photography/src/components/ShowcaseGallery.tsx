'use client';

import { useEffect, useState } from 'react';
import { assetUrl, showcaseGallery, ShowcaseTile } from '@/data/site';
import { ArrowUpRight, ZoomIcon } from './Icons';

export function ShowcaseGallery() {
  const [selected, setSelected] = useState<ShowcaseTile | null>(null);
  const doubled = [...showcaseGallery, ...showcaseGallery];

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section id="showcase" className="dark-showcase">
      <div className="container">
        <div className="band-header-split" style={{ marginBottom: 0 }}>
          <div className="band-header-stack">
            <span className="eyebrow eyebrow--dark">
              PORTFOLIO STRIP · QUEENS, LONG ISLAND &amp; WESTCHESTER
            </span>
            <h2 className="heading-h2 heading-h2--on-dark">
              MOMENTS FROM NEW YORK BALLROOMS &amp; ESTATES
            </h2>
            <p className="section-intro section-intro--on-dark" style={{ maxWidth: '58ch' }}>
              Estate portraits, marble staircase quinceañera waltzes, mirrored ballroom receptions,
              dry-ice clouds, and cold sparkler finales captured by Mario Castro&apos;s crew.
            </p>
          </div>

          <a className="btn btn--sm btn--outline-dark" href="#booking">
            Reserve coverage
            <ArrowUpRight />
          </a>
        </div>
      </div>

      <div className="showcase-strip-wrap" aria-label="Celebration photography gallery">
        <div className="showcase-track">
          {doubled.map((tile, idx) => (
            <button
              key={`${tile.src}-${idx}`}
              type="button"
              className="showcase-tile"
              onClick={() => setSelected(tile)}
            >
              <img
                src={assetUrl(tile.src)}
                alt={tile.alt}
                width={tile.width}
                height={tile.height}
                loading="lazy"
              />
              <span className="showcase-tile__overlay" />
              <span className="showcase-tile__zoom" aria-hidden="true">
                <ZoomIcon />
              </span>
              <span className="showcase-tile__caption">
                <span className="showcase-tile__cat">{tile.category}</span>
                <span className="showcase-tile__title">{tile.caption}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {selected ? (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.caption}
          onClick={() => setSelected(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <img
              src={assetUrl(selected.src)}
              alt={selected.alt}
              width={selected.width}
              height={selected.height}
            />
            <div className="lightbox-bar">
              <div>
                <div className="showcase-tile__cat">{selected.category}</div>
                <div className="showcase-tile__title">{selected.caption}</div>
              </div>
              <button
                type="button"
                className="lightbox-close"
                aria-label="Close preview"
                onClick={() => setSelected(null)}
              >
                ×
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
