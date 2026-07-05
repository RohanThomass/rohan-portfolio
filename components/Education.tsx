'use client';

import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const TIMELINE = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Zenex Vision Degree College',
    period: '2022 – 2025',
    detail: 'CGPA: 9.28',
  },
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'Narayana Engineering College',
    period: '2025 – 2027',
    detail: 'CGPA: 9.2',
  },
];

export default function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="eyebrow">06 — Education</span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Academic timeline
        </h2>
      </motion.div>

      <div className="relative mt-12 ml-4 space-y-10 border-l border-surface-border pl-8">
        {TIMELINE.map((t, i) => (
          <motion.div
            key={t.degree}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative"
          >
            <span className="absolute -left-[41px] flex h-7 w-7 items-center justify-center rounded-full border border-cyan/40 bg-bg-soft text-cyan">
              <GraduationCap size={13} />
            </span>
            <div className="glass glass-hover rounded-2xl p-5">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan">
                {t.period}
              </span>
              <h3 className="mt-1 font-display text-lg font-semibold text-ink">{t.degree}</h3>
              <p className="mt-1 text-sm text-ink-muted">{t.school}</p>
              <p className="mt-1 font-mono text-xs text-emerald">{t.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
