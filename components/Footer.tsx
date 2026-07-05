import { Github, Linkedin, Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-surface-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="font-mono text-xs text-ink-faint">
          © {new Date().getFullYear()} Rohan Battepati. Built with Next.js &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/RohanThomass"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-ink-faint transition-colors hover:text-cyan"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/rohan-battepati/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-ink-faint transition-colors hover:text-cyan"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="https://www.hackerrank.com/profile/rohanbattepati20"
            target="_blank"
            rel="noreferrer"
            aria-label="HackerRank"
            className="text-ink-faint transition-colors hover:text-cyan"
          >
            <Code2 size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
