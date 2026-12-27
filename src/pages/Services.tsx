import React from 'react';
import { Link } from 'react-router-dom';
import { services, technologies } from '../data/portfolio';

export const Services: React.FC = () => (
  <div className="page pb-28 pt-16 md:pt-24">
    <h1 className="type-display">What I can do for you</h1>
    <ul className="mt-16 border-t-[10px] border-ink">
      {services.map((service) => (
        <li key={service.title} className="grid gap-x-12 gap-y-3 border-b border-rule py-9 md:grid-cols-[1fr_1.4fr]">
          <h2 className="type-heading">{service.title}</h2>
          <div>
            <p className="max-w-[36rem] text-lg">{service.description}</p>
            <p className="mt-2 text-base text-muted">{service.skills.join(', ')}</p>
          </div>
        </li>
      ))}
    </ul>
    <section className="mt-20 grid gap-x-12 gap-y-5 md:grid-cols-[1fr_1.4fr]">
      <h2 className="type-title">Tools I use</h2>
      <p className="max-w-[36rem] text-lg leading-loose">{technologies.join(', ')}</p>
    </section>
    <p className="mt-16">
      <Link to="/contact" className="btn">Contact me</Link>
    </p>
  </div>
);
