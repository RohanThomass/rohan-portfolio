'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import ProjectCard from './ProjectCard';
import ProjectCaseStudy from './ProjectCaseStudy';

export default function Projects() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const openProject = projects.find((p) => p.slug === openSlug) || null;

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="eyebrow">04 — Projects</span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Selected case studies
        </h2>
        <p className="mt-3 max-w-2xl text-ink-muted">
          Each project below is a full pipeline, not just a model. Open a case study for the data,
          the modeling decisions, and the evaluation behind it.
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} onOpen={() => setOpenSlug(p.slug)} />
        ))}
      </div>

      {openProject && (
        <ProjectCaseStudy project={openProject} onClose={() => setOpenSlug(null)} />
      )}
    </section>
  );
}
