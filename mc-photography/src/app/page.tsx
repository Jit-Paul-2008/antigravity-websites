import { BookingForm } from '@/components/BookingForm';
import {
  ArrowUpRight,
  FacebookIcon,
  InstagramIcon,
  StarRow,
  WhatsAppIcon,
  YouTubeIcon,
} from '@/components/Icons';
import { PathExplorer } from '@/components/PathExplorer';
import { ShowcaseGallery } from '@/components/ShowcaseGallery';
import { SiteHeader } from '@/components/SiteHeader';
import {
  assetUrl,
  heroData,
  heroMarqueeColA,
  heroMarqueeColB,
  posterCategories,
  processSteps,
  reviewsData,
  site,
  studioData,
  tickerItems,
  venuesData,
} from '@/data/site';

export default function HomePage() {
  const heroColADoubled = [...heroMarqueeColA, ...heroMarqueeColA];
  const heroColBDoubled = [...heroMarqueeColB, ...heroMarqueeColB];
  const tickerDoubled = [...tickerItems, ...tickerItems];

  return (
    <>
      <SiteHeader />

      <main id="main">
        {/* Band 1: Hero Split + Dual-Column Counter-Scrolling Media Marquee */}
        <section id="top" className="hero-band">
          <div className="container">
            <div className="hero-grid">
              <div className="hero-copy">
                <span className="eyebrow">{heroData.eyebrow}</span>
                <h1 className="heading-h1">{heroData.title}</h1>
                <p className="hero-lead">{heroData.lead}</p>

                <div className="hero-cta-row">
                  <a className="btn btn--lg btn--primary" href="#booking">
                    {heroData.primaryCta}
                    <ArrowUpRight />
                  </a>
                  <a className="btn btn--lg btn--outline" href="#departments">
                    {heroData.secondaryCta}
                    <ArrowUpRight />
                  </a>
                </div>

                <div className="hero-meta-strip">
                  <span className="rating-pill">
                    <span>{site.ratingScore}</span>
                    <StarRow size={11} />
                  </span>
                  <span className="eyebrow">
                    {site.ratingCount} VERIFIED GOOGLE REVIEWS · {site.areaLabel}
                  </span>
                </div>
              </div>

              <div className="hero-marquee" aria-label="Wedding and quinceañera gallery stream">
                <div className="hero-marquee__col hero-marquee__col--up">
                  {heroColADoubled.map((item, idx) => (
                    <div key={`col-a-${idx}`} className="hero-marquee__tile">
                      <img
                        src={assetUrl(item.src)}
                        alt={idx < heroMarqueeColA.length ? item.alt : ''}
                        width={item.width}
                        height={item.height}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        fetchPriority={idx === 0 ? 'high' : undefined}
                      />
                    </div>
                  ))}
                </div>

                <div className="hero-marquee__col hero-marquee__col--down">
                  {heroColBDoubled.map((item, idx) => (
                    <div key={`col-b-${idx}`} className="hero-marquee__tile">
                      <img
                        src={assetUrl(item.src)}
                        alt={idx < heroMarqueeColB.length ? item.alt : ''}
                        width={item.width}
                        height={item.height}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 2: Hairline Social Proof / Google Reviews */}
        <section id="reviews" className="reviews-band">
          <div className="container">
            <div className="band-header-split">
              <div className="band-header-stack">
                <div className="reviews-meta-bar">
                  <span className="eyebrow">GOOGLE REVIEWS</span>
                  <span className="rating-pill">
                    <span>{site.ratingScore}</span>
                    <StarRow size={11} />
                  </span>
                  <span className="eyebrow">{site.ratingCount} REVIEWS</span>
                </div>
                <h2 className="heading-h2">TRUSTED ACROSS 512 NEW YORK CELEBRATIONS</h2>
              </div>

              <a
                className="btn btn--sm btn--outline"
                href={site.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow @mcphotographyny
                <ArrowUpRight size={11} />
              </a>
            </div>

            <div className="reviews-grid">
              {reviewsData.map((rev) => (
                <article key={rev.author} className="review-card">
                  <div className="review-card__head">
                    <span className="review-card__author">{rev.author}</span>
                    <span className="review-card__meta">
                      {rev.occasion} · {rev.venue}
                    </span>
                  </div>
                  <StarRow size={17} />
                  <blockquote className="review-card__quote">“{rev.quote}”</blockquote>
                  <a className="action-link" href="#booking">
                    Book your date
                    <ArrowUpRight size={11} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Band 3: Dense 5-Column Production Poster Grid */}
        <section id="departments" className="poster-band">
          <div className="container">
            <div className="band-header-split">
              <div className="band-header-stack">
                <span className="eyebrow">FULL-DAY COVERAGE · NO OUTSOURCED CREWS</span>
                <h2 className="heading-h2">ALL PRODUCTION DEPARTMENTS</h2>
              </div>
              <p className="section-intro" style={{ maxWidth: '42ch' }}>
                Photography, 4K cinema, bilingual DJs, cold sparklers, clouds, 360 booths, and
                stretch limousines under one Queens roof.
              </p>
            </div>

            <div className="poster-grid">
              {posterCategories.map((cat) => (
                <a key={cat.title} className="poster-card" href={cat.href}>
                  <img
                    className="poster-card__img"
                    src={assetUrl(cat.image)}
                    alt={cat.alt}
                    width={cat.width}
                    height={cat.height}
                    loading="lazy"
                  />
                  <span className="poster-card__scrim" />
                  <span className="poster-card__badge">{cat.tag}</span>
                  <div className="poster-card__foot">
                    <h3 className="poster-card__title">{cat.title}</h3>
                    <ArrowUpRight className="poster-card__arrow" size={14} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Band 4: Rounded Dark Showcase + Horizontal Marquee Strip */}
        <ShowcaseGallery />

        {/* Band 5: Tucked Warm Stone Explorer + Segmented Pill Switcher */}
        <PathExplorer />

        {/* Band 6: Numbered Step Timeline (01-04) */}
        <section id="process" className="timeline-band">
          <div className="container">
            <div className="timeline-grid">
              <div className="timeline-intro">
                <span className="eyebrow">HOW IT WORKS · SYNCHRONIZED EXECUTION</span>
                <h2 className="heading-h2">ONE QUEENS TEAM FROM INQUIRY TO FINAL CUT</h2>
                <p className="section-intro">
                  Every portrait stop, bilingual emcee cue, cold sparkler trigger, and limousine
                  departure follows one master timeline led by {site.founder}.
                </p>

                <figure className="timeline-photo">
                  <img
                    src={assetUrl('images/client/wedding-06.webp')}
                    alt="Newlyweds walking beside a tiered stone garden fountain"
                    width={1024}
                    height={731}
                    loading="lazy"
                  />
                </figure>

                <a className="btn btn--sm btn--primary" href="#booking">
                  Start your timeline
                  <ArrowUpRight size={11} />
                </a>
              </div>

              <ol className="timeline-list">
                {processSteps.map((step) => (
                  <li key={step.step} className="timeline-step">
                    <span className="timeline-badge">{step.step}</span>
                    <div>
                      <h3 className="timeline-step__title">{step.title}</h3>
                      <p className="timeline-step__desc">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Band 7: Editorial Studio & 18 New York Venues Split (#d8d5d1) */}
        <section id="studio" className="story-band">
          <div className="container">
            <div className="story-grid">
              <figure className="story-media">
                <img
                  src={assetUrl(studioData.image)}
                  alt={studioData.alt}
                  width={studioData.width}
                  height={studioData.height}
                  loading="lazy"
                />
                <figcaption className="story-media__caption">
                  {site.areaLabel} · EST. {site.foundedYear}
                </figcaption>
              </figure>

              <div className="story-content" id="venues">
                <span className="eyebrow">{studioData.eyebrow}</span>
                <h2 className="heading-h2">{studioData.title}</h2>
                <p className="section-intro">{studioData.body}</p>
                <p className="eyebrow" style={{ marginTop: '4px' }}>
                  18 FREQUENTLY SERVICED NYC, LONG ISLAND &amp; WESTCHESTER VENUES
                </p>

                <ul className="venue-compact-grid">
                  {venuesData.map((venue) => (
                    <li key={venue.name}>
                      <span className="venue-compact-name">{venue.name}</span>
                      <span className="venue-compact-area">{venue.area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Band 8: Conversion / Booking Split (#fbf4eb + #ffffff form card) */}
        <section id="booking" className="booking-band">
          <div className="container">
            <div className="booking-grid">
              <div className="booking-visual-card">
                <img
                  src={assetUrl('images/client/quince-01.webp')}
                  alt="Champagne floral ballgown portrait lit beneath crystal chandeliers"
                  width={1024}
                  height={731}
                  loading="lazy"
                />
                <span className="booking-visual-card__scrim" />

                <div className="booking-studio-box">
                  <span className="eyebrow eyebrow--dark">QUEENS PRODUCTION DESK</span>
                  <h2 className="heading-h2 heading-h2--on-dark" style={{ fontSize: '36px' }}>
                    {site.legalName}
                  </h2>

                  <div className="studio-facts">
                    <div>
                      <span className="studio-fact-label">Studio Area</span>
                      <a
                        className="studio-fact-value"
                        href={site.areaMapHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {site.areaLabel}
                      </a>
                    </div>
                    <div>
                      <span className="studio-fact-label">Desk Hours (NY)</span>
                      <span className="studio-fact-value">
                        Mon–Sat 11:00–20:00 · Sun by appt
                      </span>
                    </div>
                    <div>
                      <span className="studio-fact-label">WhatsApp &amp; Phone</span>
                      <a
                        className="studio-fact-value"
                        href={site.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {site.phoneDisplay}
                      </a>
                    </div>
                    <div>
                      <span className="studio-fact-label">Original Audio</span>
                      <span className="studio-fact-value">M.C. Music Records · EN / ES</span>
                    </div>
                  </div>
                </div>
              </div>

              <BookingForm />
            </div>
          </div>
        </section>

        {/* Band 9: Pre-Footer Service / Keyword Ticker (#7c7976) */}
        <div className="ticker-band" aria-label="Studio services and coverage areas">
          <div className="ticker-track">
            {tickerDoubled.map((item, idx) => (
              <span key={`${item}-${idx}`} className="ticker-item">
                <span>{item}</span>
                <span aria-hidden="true">/</span>
              </span>
            ))}
          </div>
        </div>
      </main>

      {/* Band 10: Architectural Footer (#191919) */}
      <footer id="contact" className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
                <span className="brand-mark" style={{ borderColor: 'var(--accent-primary)' }} aria-hidden="true">
                  {site.monogram}
                </span>
                <span className="brand-name" style={{ color: 'var(--ink-on-dark)' }}>
                  {site.brandFull}
                </span>
              </div>
              <p className="footer-brand__desc">
                Weddings, quinceañeras, 4K cinema, bilingual DJs, cold sparklers, 360 booths, and
                stretch limousines out of Queens since {site.foundedYear}.
              </p>
              <a className="btn btn--sm btn--primary" href="#booking">
                {heroData.primaryCta}
                <ArrowUpRight size={11} />
              </a>
            </div>

            <div>
              <h3 className="footer-col__title">Celebrations</h3>
              <ul className="footer-col__list">
                <li>
                  <a className="footer-col__link" href="#explorer">
                    Wedding Vows &amp; Portraits
                  </a>
                </li>
                <li>
                  <a className="footer-col__link" href="#explorer">
                    Quinceañera Courts
                  </a>
                </li>
                <li>
                  <a className="footer-col__link" href="#showcase">
                    Ballroom Archive
                  </a>
                </li>
                <li>
                  <a className="footer-col__link" href="#reviews">
                    512 Client Reviews
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer-col__title">Production</h3>
              <ul className="footer-col__list">
                <li>
                  <a className="footer-col__link" href="#departments">
                    Photo &amp; 4K Cinema
                  </a>
                </li>
                <li>
                  <a className="footer-col__link" href="#departments">
                    Bilingual EN / ES DJ
                  </a>
                </li>
                <li>
                  <a className="footer-col__link" href="#departments">
                    Clouds &amp; Cold Sparklers
                  </a>
                </li>
                <li>
                  <a className="footer-col__link" href="#departments">
                    360 Booths &amp; Limousines
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer-col__title">Queens Studio</h3>
              <ul className="footer-col__list">
                <li>
                  <a className="footer-col__link" href={site.phoneHref}>
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    className="footer-col__link"
                    href={site.areaMapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Flushing &amp; College Point
                  </a>
                </li>
                <li>
                  <a className="footer-col__link" href="#venues">
                    18 New York Venues
                  </a>
                </li>
                <li>
                  <a className="footer-col__link" href="#booking">
                    EN &amp; ES Consultations
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-legal">
              © {site.foundedYear}–2026 {site.legalName}. All rights reserved.
            </p>
            <div className="footer-socials">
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
        </div>
      </footer>
    </>
  );
}
