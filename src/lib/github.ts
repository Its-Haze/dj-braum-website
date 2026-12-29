import { cacheLife } from "next/cache";

const API = "https://api.github.com";

function headers(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) };
}

// Stars across all of a user's own repositories, the same number haze.sh shows.
export async function getTotalStars(user: string): Promise<number | null> {
  "use cache";
  cacheLife("hours");

  try {
    const res = await fetch(`${API}/users/${user}/repos?per_page=100&type=owner`, { headers: headers() });
    if (!res.ok) return null;
    const repos = (await res.json()) as { fork: boolean; stargazers_count: number }[];
    return repos.filter((r) => !r.fork).reduce((sum, r) => sum + r.stargazers_count, 0);
  } catch {
    return null;
  }
}

export function formatCompact(n: number): string {
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n).toLowerCase();
}
