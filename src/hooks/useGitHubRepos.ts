import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

export interface LiveRepoMeta {
  name: string;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
  size: number;
}

interface GitHubState {
  reposByName: Record<string, LiveRepoMeta>;
  totalPublicRepos: number;
  status: 'idle' | 'loading' | 'live' | 'fallback';
}

const FALLBACK_TOTAL = 12;

export function useGitHubRepos(): GitHubState {
  const [state, setState] = useState<GitHubState>({
    reposByName: {},
    totalPublicRepos: FALLBACK_TOTAL,
    status: 'idle',
  });

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function fetchRepos() {
      setState((prev) => ({ ...prev, status: 'loading' }));
      try {
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        const data: LiveRepoMeta[] = await res.json();
        if (cancelled || !Array.isArray(data)) return;

        const map: Record<string, LiveRepoMeta> = {};
        for (const repo of data) {
          map[repo.name] = repo;
        }
        setState({
          reposByName: map,
          totalPublicRepos: data.length,
          status: 'live',
        });
      } catch {
        if (!cancelled) {
          setState((prev) => ({ ...prev, status: 'fallback' }));
        }
      }
    }

    fetchRepos();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return state;
}

