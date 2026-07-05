'use client';

import { useEffect, useState } from 'react';
import { Github, Linkedin, Menu, X, Terminal } from 'lucide-react';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#projects', label: 'Projects' },
  { href: '#github', label: 'GitHub' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'glass' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
          <Terminal size={16} className="text-cyan" />
          rohan<span className="text-cyan">.</span>battepati
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs uppercase tracking-widest text-ink-muted transition-colors hover:text-cyan"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="https://github.com/RohanThomass"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-ink-muted transition-colors hover:text-cyan"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/rohan-battepati/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-ink-muted transition-colors hover:text-cyan"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="/resume.pdf"
            className="rounded-full border border-cyan/40 bg-cyan/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-cyan transition-colors hover:bg-cyan/20"
          >
            Resume
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          className="text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="glass border-t border-surface-border px-6 pb-6 md:hidden">
          <nav className="flex flex-col gap-4 pt-4">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-mono text-sm uppercase tracking-widest text-ink-muted hover:text-cyan"
              >
                {l.label}
              </a>
            ))}
            <a href="/resume.pdf" className="font-mono text-sm uppercase tracking-widest text-cyan">
              Download Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
