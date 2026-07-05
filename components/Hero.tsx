'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Code2 } from 'lucide-react';
import Image from 'next/image';
import NetworkBackground from './NetworkBackground';

const ROLES = ['Data Scientist', 'ML Engineer', 'Python Developer', 'Backend Developer'];

function useTypewriter(words: string[]) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const speed = deleting ? 45 : 85;
    const pause = 1400;

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (text.length < current.length) {
            setText(current.slice(0, text.length + 1));
          } else {
            setTimeout(() => setDeleting(true), pause);
          }
        } else {
          if (text.length > 0) {
            setText(current.slice(0, text.length - 1));
          } else {
            setDeleting(false);
            setWordIndex((i) => i + 1);
          }
        }
      },
      text.length === current.length && !deleting ? pause : speed
    );

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(ROLES);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0">
        <NetworkBackground />
        <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,black,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 py-16 md:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-emerald" />
            <span className="font-mono text-xs tracking-wide text-ink-muted">
              Open to Application Support &amp; Python Developer roles
            </span>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            Rohan Battepati
          </h1>

          <p className="mt-4 font-display text-xl text-ink-muted sm:text-2xl">
            I build <span className="text-gradient font-semibold">{typed}</span>
            <span className="ml-0.5 inline-block h-6 w-[2px] translate-y-1 animate-pulse-slow bg-cyan" />
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted">
            MCA student turning raw, messy data into deployed, decision-ready systems, from
            cleaning and EDA through predictive modeling and Flask-served APIs. Currently
            interning as a Data Scientist at CodSoft.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-cyan px-6 py-3 font-mono text-sm font-medium text-bg-deep transition-transform hover:scale-[1.03]"
            >
              <Code2 size={16} />
              View Projects
            </a>
            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface px-6 py-3 font-mono text-sm text-ink transition-colors hover:border-cyan/40 hover:text-cyan"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="https://github.com/RohanThomass"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="glass-hover glass flex h-11 w-11 items-center justify-center rounded-full text-ink-muted hover:text-cyan"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/rohan-battepati/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="glass-hover glass flex h-11 w-11 items-center justify-center rounded-full text-ink-muted hover:text-cyan"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan/20 via-emerald/10 to-violet/20 blur-2xl" />
          <div className="glass relative animate-float overflow-hidden rounded-[2rem] p-3 shadow-glow">
            <div className="relative aspect-square w-full overflow-hidden rounded-[1.5rem]">
              <Image
                src="/images/profile.jpg"
                alt="Portrait of Rohan Battepati"
                fill
                sizes="(max-width: 768px) 90vw, 380px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/50 via-transparent to-transparent" />
            </div>
            <div className="flex items-center justify-between px-2 py-3 font-mono text-xs text-ink-muted">
              <span>status: available</span>
              <span className="text-emerald">● online</span>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-faint transition-colors hover:text-cyan"
      >
        <ArrowDown size={20} className="animate-float" />
      </a>
    </section>
  );
}
