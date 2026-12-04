'use client';

import { useEffect, useState } from 'react';
import { assetUrl, navLinks, navMenuCards, site } from '@/data/site';
import {
  ArrowUpRight,
  FacebookIcon,
  InstagramIcon,
  PinIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from './Icons';

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#showcase');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const y = window.scrollY + window.innerHeight * 0.32;
      let current = navLinks[0].href as string;
      for (const item of navLinks) {
        const id = item.href.slice(1);
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= y) current = item.href;
        }
      }
      setActiveHref(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Top Utility Row */}
      <div className="header-utility">
        <div className="container header-utility__inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <a className="header-brand" href="#top">
              <span className="brand-mark" aria-hidden="true">{site.monogram}</span>
              <span className="brand-name">{site.brandFull}</span>
            </a>
            <a
              className="header-location"
              href={site.areaMapHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <PinIcon />
              <span>{site.areaShort}</span>
            </a>
          </div>

          <div className="header-actions">
            <a className="btn btn--xs btn--dark" href="#booking">
              Request a date
              <ArrowUpRight size={11} />
            </a>
            <a className="header-phone" href={site.phoneHref}>
              {site.phoneDisplay}
            </a>
            <div className="icon-circle-row">
              <a
                className="icon-circle"
                href={site.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                className="icon-circle"
                href={site.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                className="icon-circle"
                href={site.youtubeHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </a>
              <a
                className="icon-circle"
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          {/* Mobile Compact Controls */}
          <div className="header-mobile-controls">
            <a className="btn btn--xs btn--primary" href="#booking">
              Book
              <ArrowUpRight size={11} />
            </a>
            <button
              type="button"
              className="burger-btn"
              aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Nav Row (Desktop) */}
      <nav className="header-nav-row" aria-label="Primary navigation">
        <div className="container header-nav__inner">
          <ul className="header-nav__list">
            {navLinks.map((item) => (
              <li key={item.href} className="header-nav__item">
                <a
                  className="header-nav__link"
                  href={item.href}
                  aria-current={activeHref === item.href ? 'page' : undefined}
                >
                  {item.label}
                </a>
                {'hasMenu' in item && item.hasMenu ? (
                  <div className="header-dropdown">
                    <div className="header-dropdown__list">
                      {navMenuCards.map((card) => (
                        <a key={card.title} className="header-dropdown__card" href={card.href}>
                          <img
                            className="header-dropdown__thumb"
                            src={assetUrl(card.image)}
                            alt={card.alt}
                            width={72}
                            height={52}
                            loading="lazy"
                          />
                          <span>
                            <span className="header-dropdown__title">{card.title}</span>
                            <span className="header-dropdown__desc">{card.description}</span>
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Full-Height Drawer */}
      {drawerOpen ? (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <ul className="mobile-drawer__links">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  className="mobile-drawer__link"
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={18} />
                </a>
              </li>
            ))}
          </ul>

          <div style={{ display: 'grid', gap: '14px' }}>
            <a
              className="btn btn--lg btn--primary"
              href="#booking"
              onClick={() => setDrawerOpen(false)}
            >
              Request a date
              <ArrowUpRight />
            </a>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <a className="header-phone" href={site.phoneHref}>
                {site.phoneDisplay}
              </a>
              <div className="icon-circle-row">
                <a
                  className="icon-circle"
                  href={site.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  className="icon-circle"
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
