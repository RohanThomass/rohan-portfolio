'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Code2, Send } from 'lucide-react';

const CHANNELS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'rohanbattepati20@gmail.com',
    href: 'mailto:rohanbattepati20@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 85238 47706',
    href: 'tel:+918523847706',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'RohanThomass',
    href: 'https://github.com/RohanThomass',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'rohan-battepati',
    href: 'https://www.linkedin.com/in/rohan-battepati/',
  },
  {
    icon: Code2,
    label: 'HackerRank',
    value: 'rohanbattepati20',
    href: 'https://www.hackerrank.com/profile/rohanbattepati20',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="eyebrow">08 — Contact</span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Let&apos;s build something
        </h2>
        <p className="mt-3 max-w-xl text-ink-muted">
          Open to Application Support Engineer and Python Developer roles. Reach out directly or
          send a note below.
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          {CHANNELS.map((c) => {
            const Icon = c.icon;
            return (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                className="glass glass-hover flex items-center gap-4 rounded-xl p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan/10 text-cyan">
                  <Icon size={16} />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-wide text-ink-faint">
                    {c.label}
                  </span>
                  <span className="block text-sm text-ink">{c.value}</span>
                </span>
              </a>
            );
          })}
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          action="mailto:rohanbattepati20@gmail.com"
          method="post"
          encType="text/plain"
          className="glass flex flex-col gap-4 rounded-2xl p-6"
        >
          <div>
            <label htmlFor="name" className="font-mono text-xs uppercase tracking-wide text-ink-faint">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              className="mt-1.5 w-full rounded-lg border border-surface-border bg-white/[0.02] px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-cyan/50"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="font-mono text-xs uppercase tracking-wide text-ink-faint">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1.5 w-full rounded-lg border border-surface-border bg-white/[0.02] px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-cyan/50"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="font-mono text-xs uppercase tracking-wide text-ink-faint">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="mt-1.5 w-full resize-none rounded-lg border border-surface-border bg-white/[0.02] px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-cyan/50"
              placeholder="What are you looking to build?"
            />
          </div>
          <button
            type="submit"
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-6 py-3 font-mono text-sm font-medium text-bg-deep transition-transform hover:scale-[1.02]"
          >
            <Send size={15} />
            Send message
          </button>
          <p className="text-center font-mono text-[11px] text-ink-faint">
            Opens your email client with this message pre-filled.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
