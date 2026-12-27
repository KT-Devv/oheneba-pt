import React from 'react';
import { Link } from 'react-router-dom';
import { projectGroups, projects } from '../data/portfolio';
import { ProjectImage } from '@/components/site/ProjectImage';
import { cn } from '@/lib/utils';

export const Projects: React.FC = () => (
  <div className="page pb-28 pt-16 md:pt-24">
    <h1 className="type-display">Projects</h1>
    {projectGroups.map((group) => {
      const items = projects.filter((project) => project.group === group.id);
      const compact = group.id === 'school' || group.id === 'personal';
      return (
        <section key={group.id} className="mt-20 border-t-[10px] border-ink pt-7 md:mt-24">
          <h2 className="type-title">{group.title}</h2>
          <div className={cn('mt-10', compact ? 'grid gap-x-10 gap-y-14 md:grid-cols-3' : 'space-y-16')}>
            {items.map((project) => (
              <article key={project.title} className={cn(!compact && 'grid items-start gap-x-12 gap-y-6 md:grid-cols-2')}>
                <div className={compact ? 'h-60' : 'h-64 md:h-80'}>
                  <ProjectImage src={project.image} alt={project.title} className={project.imagePosition} />
                </div>
                <div className={cn(compact && 'mt-5')}>
                  <h3 className="type-heading">{project.title}</h3>
                  <p className="mt-2 max-w-[34rem] text-muted">{project.description}</p>
                  <p className="mt-4 text-base">
                    {project.tech.join(', ')}
                  </p>
                  {project.demo && (
                    <Link to={project.demo} className="link mr-6 mt-4 inline-block">
                      Play it in your browser
                    </Link>
                  )}
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block">
                      View code on GitHub
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    })}
  </div>
);
