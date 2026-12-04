import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found | M.C. Photography & Video',
  description: 'Return to the M.C. Photography & Video studio page.',
};

export default function NotFound() {
  return (
    <main className="hero-band" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div className="hero-copy">
          <span className="eyebrow">404 · ARCHIVE ENTRY NOT FOUND</span>
          <h1 className="heading-h1">THAT PAGE IS NOT IN THIS ARCHIVE.</h1>
          <p className="hero-lead">
            Return to the M.C. Photography &amp; Video Queens studio page to inspect wedding and
            quinceañera coverage, reception production, and New York venue work.
          </p>
          <div className="hero-cta-row">
            <Link href="/" className="btn btn--lg btn--primary">
              Back to studio home
              <svg
                className="btn__arrow"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
