import React, { lazy, Suspense } from 'react';

const ProjectCard = lazy(() => import('./ProjectCard'));

const projects = [
  {
    title: 'TaskFlow',
    description: 'A minimalist task manager built with React and TypeScript, focusing on productivity and clean UX.',
    link: 'https://taskflow.example.com',
  },
  {
    title: 'DesignKit',
    description: 'A UI component library for designers and developers, featuring accessible, reusable components.',
    link: 'https://designkit.example.com',
  },
  {
    title: 'BlogSync',
    description: 'A cross-platform blogging tool that syncs content across Medium, Dev.to, and personal sites.',
    link: 'https://blogsync.example.com',
  },
];

function Projects() {
  return (
    <section id="projects" className="space-y-8" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="text-3xl font-bold text-[#1a1a1a] text-center">
        Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Suspense fallback={<div className="h-40 bg-gray-100 rounded-xl" aria-hidden="true"></div>}>
          {projects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </Suspense>
      </div>
    </section>
  );
}

export default Projects;