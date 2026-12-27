import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { contact, projects } from '../data/portfolio';
import { CompetitionList } from '@/components/site/CompetitionList';
import { LineTrack } from '@/components/site/LineTrack';
import { ProjectImage } from '@/components/site/ProjectImage';

const featured = ['The Talking Drum Renaissance', 'WRO 2025 RoboMission robots', 'SiteTrack'].flatMap(
  (title) => projects.find((p) => p.title === title) ?? [],
);

export const Home: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [lead, ...others] = featured;

  return (
    <div ref={trackRef} className="relative overflow-x-clip">
      <LineTrack container={trackRef} />

      <section className="wrap relative grid items-center gap-12 pb-24 pt-12 md:pb-32 md:pt-20 lg:grid-cols-[1fr_340px] lg:gap-20">
        {/* Start area: the robot waits here until the visitor scrolls. */}
        <div
          data-track="start"
          aria-hidden="true"
          className="absolute left-0 top-12 h-12 w-9 bg-zone md:left-0 md:top-20 md:h-[92px] md:w-[76px]"
        />
        <div>
          <h1 className="type-display">Oheneba Ntim builds software and competition robots.</h1>
          <p className="mt-7 max-w-[34rem] text-xl leading-relaxed text-muted">
            I'm a computer scientist in Accra, Ghana, working on research and robotics projects at CSIR-INSTI for my
            national service.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to="/contact" className="btn">Contact me</Link>
            <Link to="/projects" className="link">See my projects</Link>
          </div>
        </div>
        <figure className="max-w-[340px]">
          <img
            src="/images/csir-insti-crop.webp"
            width={326}
            height={436}
            alt="Robots and wooden models on a competition mat with a printed black line to follow"
            className="w-full"
            {...{ fetchpriority: 'high' }}
          />
          <figcaption className="mt-3 text-base text-muted">A robotics mat with its robots and wooden models</figcaption>
        </figure>
      </section>

      <section data-track="cross" className="wrap py-24 md:py-32">
        <h2 className="type-title">Recent work</h2>
        {lead && (
          <article className="mt-12 grid items-center gap-x-14 gap-y-7 md:grid-cols-[1.15fr_1fr]">
            <div className="aspect-square">
              <ProjectImage src={lead.image} alt="Team Sankofa Tech at their booth, behind a mat with robots, drums and model houses. Faces are blurred." />
            </div>
            <div>
              <h3 className="type-title">{lead.title}</h3>
              <p className="mt-4 max-w-[34rem] text-lg text-muted">{lead.description}</p>
            </div>
          </article>
        )}
        <div className="mt-16 grid gap-x-12 gap-y-14 md:grid-cols-[1.35fr_1fr]">
          {others.map((project) => (
            <article key={project.title}>
              <div className="h-56 md:h-72">
                <ProjectImage src={project.wideImage ?? project.image} alt={project.title} className={project.imagePosition} />
              </div>
              <h3 className="type-heading mt-6">{project.title}</h3>
              <p className="mt-2 max-w-[34rem] text-muted">{project.description}</p>
            </article>
          ))}
        </div>
        <p className="mt-14">
          <Link to="/projects" className="link">See all {projects.length} projects</Link>
        </p>
      </section>

      <section data-track="cross" className="wrap py-24 md:py-32">
        <h2 className="type-title mb-12">Robotics competitions</h2>
        <figure className="mb-14">
          <img
            src="/images/wro-2026-team-ghana.webp"
            width={1430}
            height={720}
            loading="lazy"
            alt="The Ghanaian delegation holding two Ghana flags outside the convention centre in San Juan"
            className="h-auto w-full"
          />
          <figcaption className="mt-3 text-base text-muted">
            Ghana's delegation at the World Robot Olympiad 2026 international final, San Juan, Puerto Rico
          </figcaption>
        </figure>
        <CompetitionList />
      </section>

      <section data-track="cross" className="wrap pb-20 pt-24 md:pb-28 md:pt-32">
        {/* Finish area: the line ends inside this block. */}
        <div data-track="finish" className="on-zone -mx-11 bg-zone text-ink py-14 pl-14 pr-12 md:-mx-[76px] md:px-[76px] md:py-20">
          <h2 className="type-title max-w-[40rem]">Have a project, a job or a robotics team in mind?</h2>
          <p className="mt-5 max-w-[34rem] text-lg">
            Tell me what you need. You can also email me at{' '}
            <a href={`mailto:${contact.email}`} className="break-words font-semibold underline underline-offset-4">
              {contact.email}
            </a>
            .
          </p>
          <Link to="/contact" className="btn mt-8">Contact me</Link>
        </div>
      </section>
    </div>
  );
};
