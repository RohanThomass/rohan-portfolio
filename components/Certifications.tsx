'use client';

import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const CERTS = [
  {
    title: 'AWS Academy Cloud Foundations',
    issuer: 'Amazon Web Services',
    detail: 'Core cloud concepts, AWS global infrastructure, pricing, and security fundamentals.',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative mx-auto max-w-6xl px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="eyebrow">07 — Certifications</span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Credentials
        </h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {CERTS.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass glass-hover flex items-start gap-4 rounded-2xl p-6"
          >
            <div className="rounded-xl bg-emerald/10 p-3 text-emerald">
              <Award size={20} />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-ink">{c.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{c.issuer}</p>
              <p className="mt-2 text-sm text-ink-muted">{c.detail}</p>
              <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-ink-faint">
                <ExternalLink size={12} /> Credential available on request
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
