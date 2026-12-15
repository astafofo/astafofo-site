import { cache } from "react";
import { projects as selected } from "../config/projects";
import { articles as saved } from "../config/articles";
import { links } from "../config/site";

async function read(url: string) {
  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4800),
      headers: { "User-Agent": "AstafofoPortfolio" },
    });
    if (response.ok) return await response.json();
  } catch {
    /* Keep the site readable during upstream outages. */
  }
  return null;
}
export const slugFor = (url: string) => url.split("/").pop()!.toLowerCase();
type Repo = {
  name: string;
  description: string | null;
  topics: string[];
  language: string | null;
  fork: boolean;
  private: boolean;
  stargazers_count: number;
  pushed_at: string;
  archived: boolean;
};
export const work = cache(async () => {
  const list = await read(
    "https://api.github.com/users/astafofo/repos?per_page=100&sort=updated",
  );
  const repos: Repo[] = Array.isArray(list)
    ? list.filter(
        (r) =>
          r &&
          typeof r.name === "string" &&
          /^[\w.-]+$/.test(r.name) &&
          r.owner?.login?.toLowerCase() === "astafofo" &&
          !r.private,
      )
    : [];
  const extra = repos
    .filter(
      (r) =>
        !r.fork &&
        !r.archived &&
        r.topics?.includes("astafofo-portfolio") &&
        r.description &&
        !selected.some((p) => slugFor(p.github) === r.name.toLowerCase()),
    )
    .map((r) => ({
      name: r.name.replace(/[-_]/g, " "),
      stack: r.language ? [r.language] : [],
      github: links.GitHub + "/" + r.name,
      description: r.description!,
    }));
  const entries: typeof selected = [...selected, ...extra];
  return entries.map((p, index) => {
    const slug = slugFor(p.github),
      repo = repos.find((r) => r.name.toLowerCase() === slug);
    return {
      ...p,
      slug,
      index,
      stars: repo?.stargazers_count,
      updated: repo?.pushed_at,
    };
  });
});
export async function profile() {
  const info = await read("https://api.github.com/users/astafofo");
  return info?.login?.toLowerCase() === "astafofo" &&
    Number.isInteger(info.public_repos) &&
    Number.isInteger(info.followers)
    ? { repos: info.public_repos, followers: info.followers }
    : null;
}
export async function notes() {
  const data = await read(
    "https://dev.to/api/articles?username=astafofo&per_page=6",
  );
  if (!Array.isArray(data)) return [...saved].reverse();
  const posts = data
    .filter(
      (a) =>
        typeof a?.title === "string" &&
        a.url?.startsWith("https://dev.to/astafofo/"),
    )
    .slice(0, 6)
    .map((a) => ({
      title: String(a.title),
      url: String(a.url),
      minutes: Number(a.reading_time_minutes) || undefined,
    }));
  return posts.length ? posts : [...saved].reverse();
}
