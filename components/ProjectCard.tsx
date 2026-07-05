'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/data/projects';

export default function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
      className="glass glass-hover group flex flex-col rounded-2xl p-6"
    >
      <div className="mb-4 flex items-start justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-ink-faint">
          Case study {String(index + 1).padStart(2, '0')}
        </span>
        <div className="rounded-full bg-emerald/10 px-2.5 py-1 font-mono text-[11px] text-emerald">
          {project.metrics[0].value} {project.metrics[0].label}
        </div>
      </div>

      <h3 className="font-display text-xl font-semibold text-ink">{project.title}</h3>
      <p className="mt-2 text-sm text-ink-muted">{project.tagline}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border border-surface-border bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-ink-muted"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 font-mono text-sm text-cyan transition-colors hover:text-cyan-soft"
        >
          View case study
          <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-sm text-ink-muted transition-colors hover:text-ink"
        >
          <Github size={15} />
          Code
        </a>
      </div>
    </motion.div>
  );
}
