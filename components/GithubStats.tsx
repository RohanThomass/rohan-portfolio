'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, Users, FolderGit2 } from 'lucide-react';
import {
  fetchGithubProfile,
  fetchGithubRepos,
  languageBreakdown,
  GITHUB_USERNAME,
  type GithubProfile,
  type GithubRepo,
} from '@/lib/github';

export default function GithubStats() {
  const [profile, setProfile] = useState<GithubProfile | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [p, r] = await Promise.all([fetchGithubProfile(), fetchGithubRepos()]);
      if (cancelled) return;
      if (!p) setError(true);
      setProfile(p);
      setRepos(r);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const languages = languageBreakdown(repos);
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);

  return (
    <section id="github" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="eyebrow">05 — Open Source</span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Live from GitHub
        </h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { icon: FolderGit2, label: 'Public repos', value: profile?.public_repos ?? '—' },
          { icon: Star, label: 'Total stars', value: loading ? '—' : totalStars },
          { icon: Users, label: 'Followers', value: profile?.followers ?? '—' },
          { icon: GitFork, label: 'Top language', value: languages[0]?.language ?? '—' },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="glass rounded-2xl p-5 text-center">
              <Icon size={16} className="mx-auto mb-2 text-cyan" />
              <div className="font-display text-2xl font-semibold text-ink">{s.value}</div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wide text-ink-faint">
                {s.label}
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass mt-6 overflow-x-auto rounded-2xl p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-faint">
            Contribution graph
          </span>
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-cyan"
          >
            <Github size={13} /> @{GITHUB_USERNAME}
          </a>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://ghchart.rshah.org/22D3EE/${GITHUB_USERNAME}`}
          alt={`${GITHUB_USERNAME} GitHub contribution graph`}
          className="min-w-[640px] w-full"
          loading="lazy"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(error || (!loading && repos.length === 0)
          ? []
          : repos.slice(0, 6)
        ).map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="glass glass-hover flex flex-col rounded-xl p-5"
          >
            <div className="flex items-center justify-between">
              <span className="truncate font-display text-sm font-semibold text-ink">
                {repo.name}
              </span>
              <span className="flex shrink-0 items-center gap-1 font-mono text-xs text-ink-faint">
                <Star size={12} /> {repo.stargazers_count}
              </span>
            </div>
            <p className="mt-2 line-clamp-2 text-xs text-ink-muted">
              {repo.description || 'No description provided.'}
            </p>
            {repo.language && (
              <span className="mt-3 w-fit rounded-full border border-surface-border px-2 py-0.5 font-mono text-[10px] text-ink-faint">
                {repo.language}
              </span>
            )}
          </a>
        ))}
        {error && (
          <p className="col-span-full font-mono text-xs text-ink-faint">
            Live GitHub data couldn&apos;t be loaded right now — check back in a bit.
          </p>
        )}
      </div>
    </section>
  );
}
