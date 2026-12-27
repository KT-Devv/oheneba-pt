import React from 'react';
import { CompetitionList } from '@/components/site/CompetitionList';

export const About: React.FC = () => (
  <div className="page pb-28 pt-16 md:pt-24">
    <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[1fr_380px]">
      <div>
        <h1 className="type-display">About me</h1>
        <div className="mt-9 max-w-[40rem] space-y-6 text-lg">
          <p>
            I've completed my Computer Science degree at Kwame Nkrumah University of Science and Technology (KNUST) and
            graduate in February 2027. I'm now doing my national service at CSIR-INSTI, where I work on research and
            robotics projects.
          </p>
          <p>
            I build websites and mobile apps, and I work with robots, networks and connected devices. My projects range
            from an app that recognises songs to robots built for international competitions.
          </p>
          <p>
            I also coach robotics for Mikrobot Academy. In December 2026 I travelled with their team to the World Robot
            Olympiad international final in Puerto Rico. I teach and mentor because I believe technology should be accessible
            and do some good in society.
          </p>
        </div>
        <p className="mt-8">
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="link">View my CV</a>
        </p>
      </div>
      <picture>
        <source srcSet="/images/profile.avif" type="image/avif" />
        <source srcSet="/images/profile-800.webp" type="image/webp" />
        <img src="/images/profile.jpg" width={1254} height={1254} alt="Pencil sketch portrait of Oheneba Ntim" className="h-auto w-full max-w-[380px]" />
      </picture>
    </div>
    <section className="mt-24">
      <h2 className="type-title mb-10">Robotics competitions</h2>
      <CompetitionList />
    </section>
  </div>
);
