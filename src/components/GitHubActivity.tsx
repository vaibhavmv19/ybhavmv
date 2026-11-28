import Section from "@/components/Section";
import { githubUrl, site } from "@/config/site";

type Repo = { name: string; html_url: string; description: string | null; language: string | null; pushed_at: string };

async function gh<T>(path: string): Promise<T | null> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const r = await fetch(`https://api.github.com${path}`, {
      next: { revalidate: 3600 },
      headers: { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    });
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null;
  }
}

// Renders nothing until GITHUB_USERNAME is set. Shows only data returned by the GitHub API.
export default async function GitHubActivity() {
  const u = site.githubUsername;
  if (!u) return null;
  const [user, repos] = await Promise.all([
    gh<{ public_repos: number; followers: number }>(`/users/${u}`),
    gh<Repo[]>(`/users/${u}/repos?sort=pushed&per_page=6`),
  ]);

  return (
    <Section id="github" title="GitHub">
      {!user || !repos ? (
        <p className="text-neutral-400">
          GitHub data could not be loaded right now. <a className="text-white underline underline-offset-4" href={githubUrl!}>View the profile on GitHub</a>.
        </p>
      ) : (
        <>
          <p className="text-neutral-400">{user.public_repos} public repositories · {user.followers} followers</p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {repos.map((r) => (
              <li key={r.name}>
                <a href={r.html_url} className="flex flex-col gap-1 py-4 transition-colors hover:text-white sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="text-white">{r.name}<span className="ml-3 text-sm text-neutral-500">{r.description}</span></span>
                  <span className="text-sm text-neutral-500">
                    {r.language ? `${r.language} · ` : ""}pushed {new Date(r.pushed_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
}
