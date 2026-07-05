'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  SprayCan,
  Search,
  Layers,
  Cpu,
  Gauge,
  Rocket,
} from 'lucide-react';

const STEPS = [
  {
    icon: Database,
    title: 'Raw Dataset',
    detail: 'Ingest real-world data: transaction logs, sensor readings, survey exports.',
  },
  {
    icon: SprayCan,
    title: 'Cleaning',
    detail: 'Handle missing values, duplicates, and inconsistent types before anything else.',
  },
  {
    icon: Search,
    title: 'EDA',
    detail: 'Visualize distributions and correlations to understand what the data is saying.',
  },
  {
    icon: Layers,
    title: 'Feature Engineering',
    detail: 'Derive, scale, and select the variables that carry real predictive signal.',
  },
  {
    icon: Cpu,
    title: 'Training',
    detail: 'Fit and tune candidate models, from linear baselines to ensemble methods.',
  },
  {
    icon: Gauge,
    title: 'Evaluation',
    detail: 'Score on precision, recall, F1, and ROC-AUC, not just raw accuracy.',
  },
  {
    icon: Rocket,
    title: 'Deployment',
    detail: 'Serve the model through a Flask API so the result reaches real users.',
  },
];

export default function Pipeline() {
  const [active, setActive] = useState(0);

  return (
    <section id="pipeline" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="eyebrow">03 — Process</span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          How raw data becomes a shipped model
        </h2>
        <p className="mt-3 max-w-2xl text-ink-muted">
          Every project below moves through the same seven-stage pipeline. Select a stage to see
          what happens there.
        </p>
      </motion.div>

      <div className="relative mt-16">
        {/* connecting line */}
        <div className="absolute left-[26px] top-0 h-full w-px bg-surface-border md:left-0 md:top-[26px] md:h-px md:w-full">
          <motion.div
            className="h-full w-full origin-left bg-gradient-to-r from-cyan via-emerald to-violet md:h-full"
            initial={{ scaleX: 0, scaleY: 0 }}
            whileInView={{ scaleX: 1, scaleY: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            style={{ transformOrigin: 'left top' }}
          />
        </div>

        <div className="relative flex flex-col gap-8 md:flex-row md:justify-between md:gap-2">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const isActive = active === i;
            return (
              <motion.button
                key={step.title}
                onClick={() => setActive(i)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group relative z-10 flex items-center gap-4 text-left md:flex-col md:items-center md:text-center"
              >
                <span
                  className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isActive
                      ? 'border-cyan bg-cyan/15 text-cyan shadow-glow'
                      : 'border-surface-border bg-bg-soft text-ink-muted group-hover:border-cyan/40 group-hover:text-cyan'
                  }`}
                >
                  <Icon size={20} />
                </span>
                <span
                  className={`font-mono text-xs uppercase tracking-widest transition-colors md:mt-1 ${
                    isActive ? 'text-cyan' : 'text-ink-muted group-hover:text-ink'
                  }`}
                >
                  {step.title}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={active}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass mt-12 rounded-2xl p-6 md:p-8"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan">
            Stage {active + 1} / {STEPS.length}
          </span>
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold text-ink">{STEPS[active].title}</h3>
        <p className="mt-2 max-w-2xl text-ink-muted">{STEPS[active].detail}</p>
      </motion.div>
    </section>
  );
}
