import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound: React.FC = () => (
  <div className="page min-h-[70vh] pb-28 pt-16 md:pt-24">
    <h1 className="type-display">This page went off the line</h1>
    <p className="mt-6 max-w-[34rem] text-xl text-muted">The address may be wrong, or the page has moved.</p>
    <p className="mt-9">
      <Link to="/" className="btn">Go to the home page</Link>
    </p>
  </div>
);
