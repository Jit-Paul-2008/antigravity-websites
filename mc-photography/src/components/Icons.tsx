export function ArrowUpRight({ className = 'btn__arrow', size = 12 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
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
  );
}

export function PinIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6C3.5 9.375 8 14.5 8 14.5C8 14.5 12.5 9.375 12.5 6C12.5 3.515 10.485 1.5 8 1.5ZM8 7.75C7.034 7.75 6.25 6.966 6.25 6C6.25 5.034 7.034 4.25 8 4.25C8.966 4.25 9.75 5.034 9.75 6C9.75 6.966 8.966 7.75 8 7.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function StarRow({ size = 15 }: { size?: number }) {
  return (
    <span className="rating-stars" role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((idx) => (
        <svg key={idx} width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M8 1.2l2.06 4.17 4.6.67-3.33 3.24.79 4.58L8 11.7l-4.12 2.16.79-4.58L1.34 6.04l4.6-.67L8 1.2z" />
        </svg>
      ))}
    </span>
  );
}

export function ZoomIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10 2h4v4M6 14H2v-4M14 2l-4.5 4.5M2 14l4.5-4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.5 8H17V4h-2.5C11.9 4 10.5 5.6 10.5 8v2H8v4h2.5v6h4v-6H17l.5-4h-3V8.5c0-.3.2-.5.5-.5z"
        fill="currentColor"
      />
    </svg>
  );
}

export function YouTubeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" stroke="currentColor" strokeWidth="2" />
      <path d="M10 9.5l5.5 2.5-5.5 2.5v-5z" fill="currentColor" />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 11.6a8 8 0 01-11.8 7l-4.2 1.2 1.2-4a8 8 0 1114.8-4.2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.4.5c.6 1 1.4 1.8 2.4 2.4l.5-.4c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.6.3-1.7.5-3.4-.3-1.8-.8-3.4-2.4-4.2-4.2-.8-1.7-.6-2.8-.3-3.4z"
        fill="currentColor"
      />
    </svg>
  );
}
