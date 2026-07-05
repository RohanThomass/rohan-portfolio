'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Github } from 'lucide-react';
import type { Project } from '@/data/projects';
import {
  ConfusionMatrixChart,
  RocCurveChart,
  FeatureImportanceChart,
  ModelComparisonChart,
} from './charts/ProjectCharts';

const TABS = ['Overview', 'Data & EDA', 'Modeling', 'Evaluation', 'Deployment'] as const;
type Tab = (typeof TABS)[number];

export default function ProjectCaseStudy({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<Tab>('Overview');

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-bg-deep/80 p-4 backdrop-blur-sm sm:items-center sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="glass relative my-8 w-full max-w-3xl rounded-2xl p-6 shadow-glow sm:p-8"
        >
          <button
            onClick={onClose}
            aria-label="Close case study"
            className="absolute right-5 top-5 text-ink-muted transition-colors hover:text-cyan"
          >
            <X size={20} />
          </button>

          <span className="eyebrow">{project.stack.join(' · ')}</span>
          <h3 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
            {project.title}
          </h3>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-cyan"
          >
            <Github size={14} /> View repository
          </a>

          <div className="mt-6 flex flex-wrap gap-2 border-b border-surface-border pb-4">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
                  tab === t
                    ? 'bg-cyan/15 text-cyan'
                    : 'text-ink-muted hover:bg-white/5 hover:text-ink'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-6 min-h-[260px]">
            {tab === 'Overview' && (
              <div className="space-y-4 text-sm leading-relaxed text-ink-muted">
                <p>{project.overview}</p>
                <div>
                  <h4 className="font-display text-sm font-semibold text-ink">Problem</h4>
                  <p className="mt-1">{project.problem}</p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-ink">Business goal</h4>
                  <p className="mt-1">{project.goal}</p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-ink">Dataset</h4>
                  <p className="mt-1">{project.dataset}</p>
                </div>
              </div>
            )}

            {tab === 'Data & EDA' && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-semibold text-ink">Cleaning steps</h4>
                  <ul className="mt-2 space-y-2 text-sm text-ink-muted">
                    {project.cleaning.map((c) => (
                      <li key={c} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-ink">EDA highlights</h4>
                  <ul className="mt-2 space-y-2 text-sm text-ink-muted">
                    {project.eda.map((c) => (
                      <li key={c} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="sm:col-span-2">
                  <h4 className="font-display text-sm font-semibold text-ink">
                    Feature engineering
                  </h4>
                  <ul className="mt-2 grid gap-2 text-sm text-ink-muted sm:grid-cols-2">
                    {project.featureEngineering.map((c) => (
                      <li key={c} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {tab === 'Modeling' && (
              <div>
                <h4 className="font-display text-sm font-semibold text-ink">Algorithms compared</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.algorithms.map((a) => (
                    <span
                      key={a}
                      className="rounded-full border border-surface-border bg-white/[0.02] px-3 py-1 font-mono text-xs text-ink-muted"
                    >
                      {a}
                    </span>
                  ))}
                </div>
                <div className="mt-6 glass rounded-xl p-4">
                  <ModelComparisonChart data={project.modelComparison} />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="glass rounded-xl p-3 text-center">
                      <div className="font-display text-lg font-semibold text-cyan">{m.value}</div>
                      <div className="mt-1 font-mono text-[10px] uppercase tracking-wide text-ink-faint">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'Evaluation' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="glass rounded-xl p-4">
                  <h4 className="mb-2 font-display text-sm font-semibold text-ink">
                    Confusion matrix
                  </h4>
                  <ConfusionMatrixChart data={project.confusionMatrix} />
                </div>
                <div className="glass rounded-xl p-4">
                  <h4 className="mb-2 font-display text-sm font-semibold text-ink">ROC curve</h4>
                  <RocCurveChart data={project.roc} />
                </div>
                <div className="glass rounded-xl p-4 lg:col-span-2">
                  <h4 className="mb-2 font-display text-sm font-semibold text-ink">
                    Feature importance
                  </h4>
                  <FeatureImportanceChart data={project.featureImportance} />
                </div>
              </div>
            )}

            {tab === 'Deployment' && (
              <div className="space-y-5 text-sm leading-relaxed text-ink-muted">
                <p>{project.deployment}</p>
                <div>
                  <h4 className="font-display text-sm font-semibold text-ink">Challenges</h4>
                  <ul className="mt-2 space-y-2">
                    {project.challenges.map((c) => (
                      <li key={c} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-ink">Lessons learned</h4>
                  <ul className="mt-2 space-y-2">
                    {project.lessons.map((c) => (
                      <li key={c} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
