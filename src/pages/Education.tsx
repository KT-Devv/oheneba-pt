import React from 'react';
import { education, experience, otherInterests } from '../data/portfolio';

// Most recent first.
const entries = [
  ...experience.map((e) => ({ year: e.year, title: e.role, place: e.organization, note: e.description })),
  ...[...education].reverse().map((e) => ({
    year: e.year,
    title: e.degree,
    place: e.institution,
    note: e.degree.includes(e.course) ? e.status : `${e.course}. ${e.status}.`,
  })),
];

export const Education: React.FC = () => (
  <div className="page pb-28 pt-16 md:pt-24">
    <h1 className="type-display">Education and experience</h1>
    <ol className="mt-16 border-t-[10px] border-ink">
      {entries.map((entry) => (
        <li key={entry.title + entry.place} className="grid gap-x-12 gap-y-2 border-b border-rule py-9 md:grid-cols-[1fr_2.4fr]">
          <p className="font-semibold text-accent">{entry.year}</p>
          <div>
            <h2 className="type-heading">{entry.title}</h2>
            <p className="mt-1 text-lg">{entry.place}</p>
            <p className="mt-1 text-muted">{entry.note}</p>
          </div>
        </li>
      ))}
    </ol>
    <section className="mt-20 grid gap-x-12 gap-y-5 md:grid-cols-[1fr_2.4fr]">
      <h2 className="type-title">Interests</h2>
      <p className="max-w-[40rem] text-lg leading-loose">{otherInterests.join(', ')}</p>
    </section>
  </div>
);
