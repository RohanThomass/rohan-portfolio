'use client';

import { motion } from 'framer-motion';
import {
  Code,
  BrainCircuit,
  LineChart,
  BarChart3,
  Server,
  Database,
  Wrench,
  Cloud,
} from 'lucide-react';

const CATEGORIES = [
  {
    icon: Code,
    title: 'Programming',
    color: 'text-cyan',
    skills: ['Python', 'SQL'],
  },
  {
    icon: BrainCircuit,
    title: 'Machine Learning',
    color: 'text-violet',
    skills: ['Scikit-learn', 'XGBoost', 'Random Forest', 'Regression', 'Classification'],
  },
  {
    icon: LineChart,
    title: 'Data Analysis',
    color: 'text-emerald',
    skills: ['Pandas', 'NumPy', 'EDA', 'Feature Engineering'],
  },
  {
    icon: BarChart3,
    title: 'Visualization',
    color: 'text-cyan',
    skills: ['Matplotlib', 'Seaborn', 'Plotly'],
  },
  {
    icon: Server,
    title: 'Backend & Deployment',
    color: 'text-violet',
    skills: ['Flask', 'Model Deployment', 'API Integration'],
  },
  {
    icon: Database,
    title: 'Databases',
    color: 'text-emerald',
    skills: ['MySQL', 'SQLite'],
  },
  {
    icon: Wrench,
    title: 'Tools',
    color: 'text-cyan',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
  },
  {
    icon: Cloud,
    title: 'Cloud',
    color: 'text-violet',
    skills: ['AWS Academy Cloud Foundations'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="eyebrow">02 — Toolkit</span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          A stack built for the full ML lifecycle
        </h2>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className="glass glass-hover rounded-2xl p-5"
            >
              <div className={`mb-4 inline-flex rounded-lg bg-white/5 p-2.5 ${cat.color}`}>
                <Icon size={18} />
              </div>
              <h3 className="font-display text-sm font-semibold text-ink">{cat.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {cat.skills.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-surface-border bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
