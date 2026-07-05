'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const FACTS = [
  { label: 'Currently', value: 'Data Science Intern @ CodSoft' },
  { label: 'Studying', value: 'MCA, Narayana Engineering College' },
  { label: 'Focus', value: 'Python · ML · Backend · APIs' },
  { label: 'Based in', value: 'Andhra Pradesh, India' },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="eyebrow">01 — About</span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          From raw data to production systems
        </h2>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-5 text-lg leading-relaxed text-ink-muted"
        >
          <p>
            Rohan works at the point where a spreadsheet full of noisy numbers turns into
            something a business can actually act on. As a Data Science Intern at CodSoft, he
            spends his days moving datasets through cleaning, exploratory analysis, and feature
            engineering, then testing which model earns its place in production and which one
            just looks good on a validation set.
          </p>
          <p>
            That instinct for the full pipeline, not just the modeling step, shows up across his
            project work. His fraud-detection system and yield-prediction models both share the
            same backbone: rigorous EDA, deliberate feature choices, and a Flask layer that turns
            a trained model into something a non-technical reviewer can actually use, not a
            notebook that only makes sense to the person who wrote it.
          </p>
          <p>
            He treats debugging and API design as core skills rather than afterthoughts, which is
            part of why his data science work translates cleanly into backend and application
            support contexts: reading a stack trace, tracing a bad prediction back to a dirty
            input column, and shipping a fix are the same muscle, just pointed at different code.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-6"
        >
          <div className="mb-5 flex items-center gap-2 text-cyan">
            <Sparkles size={16} />
            <span className="font-mono text-xs uppercase tracking-widest">Quick facts</span>
          </div>
          <dl className="space-y-5">
            {FACTS.map((f) => (
              <div key={f.label} className="border-b border-surface-border pb-4 last:border-0 last:pb-0">
                <dt className="font-mono text-xs uppercase tracking-widest text-ink-faint">
                  {f.label}
                </dt>
                <dd className="mt-1 font-display text-base text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
