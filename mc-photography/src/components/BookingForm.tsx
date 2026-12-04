'use client';

import { FormEvent, useState } from 'react';
import { heroData, site } from '@/data/site';
import { ArrowUpRight } from './Icons';

export function BookingForm() {
  const [status, setStatus] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const occasion = String(data.get('occasion') ?? '').trim();
    const date = String(data.get('date') ?? '').trim();
    const venue = String(data.get('venue') ?? '').trim();
    const notes = String(data.get('notes') ?? '').trim();

    if (!name || !phone) {
      setStatus('Please enter your full name and phone or WhatsApp number.');
      return;
    }

    const summary = [
      `Hello ${site.founder},`,
      `Name: ${name}`,
      `Phone/WhatsApp: ${phone}`,
      `Celebration: ${occasion || 'Event'}`,
      date ? `Date: ${date}` : '',
      venue ? `Venue: ${venue}` : '',
      notes ? `Departments: ${notes}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    const waUrl = `${site.whatsappHref}&text=${encodeURIComponent(summary)}`;
    setStatus('Opening WhatsApp inquiry for Mario Castro. You can also call +1 (646) 403-6906.');
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="booking-form-card">
      <div>
        <span className="eyebrow">QUEENS CONSULTATION · EN / ES</span>
        <h2 className="heading-h2 heading-h2--lg" style={{ marginTop: '10px' }}>
          CONTACT OUR QUEENS STUDIO TO BOOK
        </h2>
        <p className="section-intro" style={{ marginTop: '12px' }}>
          {site.languagesLine} Share your date and venue to check crew availability.
        </p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        <label className="field" htmlFor="f-name">
          <span className="field__label">Full name *</span>
          <input
            className="field__input"
            id="f-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
          />
        </label>

        <label className="field" htmlFor="f-phone">
          <span className="field__label">Phone or WhatsApp *</span>
          <input
            className="field__input"
            id="f-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+1 (646) 000-0000"
          />
        </label>

        <label className="field" htmlFor="f-type">
          <span className="field__label">Celebration</span>
          <select className="field__select" id="f-type" name="occasion" defaultValue="Wedding">
            <option value="Wedding">Wedding</option>
            <option value="Quinceañera">Quinceañera</option>
            <option value="Sweet Sixteen">Sweet Sixteen</option>
            <option value="Full Hall Production">Full Hall Production</option>
          </select>
        </label>

        <label className="field" htmlFor="f-date">
          <span className="field__label">Event date</span>
          <input className="field__input" id="f-date" name="date" type="date" />
        </label>

        <label className="field field--full" htmlFor="f-venue">
          <span className="field__label">Venue &amp; borough</span>
          <input
            className="field__input"
            id="f-venue"
            name="venue"
            type="text"
            placeholder="Terrace on the Park, Crest Hollow, or undecided"
          />
        </label>

        <label className="field field--full" htmlFor="f-notes">
          <span className="field__label">Departments needed</span>
          <textarea
            className="field__textarea"
            id="f-notes"
            name="notes"
            placeholder="Photography, 4K video, bilingual DJ, cold sparklers, clouds, 360 booth, limousine"
          />
        </label>

        <div className="field field--full" style={{ marginTop: '4px' }}>
          <button className="btn btn--lg btn--primary" type="submit" style={{ width: '100%' }}>
            {heroData.primaryCta}
            <ArrowUpRight />
          </button>
        </div>

        {status ? (
          <p className="form-status field--full" role="status">
            {status}
          </p>
        ) : null}
      </form>
    </div>
  );
}
