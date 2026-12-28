import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { buildWeddingEnquiryUrl } from '../../lib/whatsapp';
import { SectionHeading } from '../ui/SectionHeading';

export function EnquirySection() {
  const [name, setName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [cityVenue, setCityVenue] = useState('');
  const [collection, setCollection] = useState('Gold — ₹55,000 (Provisional)');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !whatsappNumber.trim() || !weddingDate.trim() || !cityVenue.trim()) {
      setError('Please fill in your name, WhatsApp number, event date, and city/venue.');
      return;
    }
    setError('');
    const url = buildWeddingEnquiryUrl({
      name: name.trim(),
      whatsappNumber: whatsappNumber.trim(),
      weddingDate: weddingDate.trim(),
      cityVenue: cityVenue.trim(),
      collection,
      message,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="enquiry" className="bg-peachLight/45 py-16 sm:py-24">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Check Availability"
          title="Begin Your Wedding Conversation"
          subtitle={`Share your celebration details below. Submitting opens a pre-filled WhatsApp message directly with ${BUSINESS.name} (${BUSINESS.contact.phoneDisplay}).`}
        />

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 rounded-[26px] border border-ink/10 bg-white p-6 shadow-xl sm:p-10"
        >
          {error && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-vermilion/30 bg-vermilion/5 px-4 py-3 text-sm font-medium text-vermilion"
            >
              {error}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="enq-name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-inkMuted">
                Your Name *
              </label>
              <input
                id="enq-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav & Family"
                className="mt-2 w-full rounded-xl border border-ink/15 bg-ivory px-4 py-3 text-sm text-ink focus:border-vermilion focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="enq-phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-inkMuted">
                WhatsApp Number *
              </label>
              <input
                id="enq-phone"
                type="tel"
                required
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="mt-2 w-full rounded-xl border border-ink/15 bg-ivory px-4 py-3 text-sm text-ink focus:border-vermilion focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="enq-date" className="block text-xs font-semibold uppercase tracking-[0.14em] text-inkMuted">
                Wedding / Event Date *
              </label>
              <input
                id="enq-date"
                type="date"
                required
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
                className="mt-2 w-full rounded-xl border border-ink/15 bg-ivory px-4 py-3 text-sm text-ink focus:border-vermilion focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="enq-city" className="block text-xs font-semibold uppercase tracking-[0.14em] text-inkMuted">
                City / Venue *
              </label>
              <input
                id="enq-city"
                type="text"
                required
                value={cityVenue}
                onChange={(e) => setCityVenue(e.target.value)}
                placeholder="Panipat, Karnal, Delhi NCR..."
                className="mt-2 w-full rounded-xl border border-ink/15 bg-ivory px-4 py-3 text-sm text-ink focus:border-vermilion focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="enq-collection" className="block text-xs font-semibold uppercase tracking-[0.14em] text-inkMuted">
                Interested Collection
              </label>
              <select
                id="enq-collection"
                value={collection}
                onChange={(e) => setCollection(e.target.value)}
                className="mt-2 w-full rounded-xl border border-ink/15 bg-ivory px-4 py-3 text-sm text-ink focus:border-vermilion focus:outline-none"
              >
                <option>Silver — ₹35,000 (Provisional)</option>
                <option>Gold — ₹55,000 (Provisional)</option>
                <option>Royal — ₹1,50,000 (Provisional)</option>
                <option>Custom Multi-Day Package</option>
                <option>Pre-Wedding / Outdoor Shoot</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="enq-message" className="block text-xs font-semibold uppercase tracking-[0.14em] text-inkMuted">
                Additional Message
              </label>
              <textarea
                id="enq-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your ceremony days, functions, or any special requests..."
                className="mt-2 w-full rounded-xl border border-ink/15 bg-ivory px-4 py-3 text-sm text-ink focus:border-vermilion focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-7 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-inkMuted">
              Opens WhatsApp directly — no account required.
            </p>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-vermilion px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#950e17] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send Enquiry on WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
