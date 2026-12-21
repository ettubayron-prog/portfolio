// Read at build time, so the date moves when this site is redeployed.
// Uses the public commit feed: the GitHub API has a low rate limit on shared build machines.
// A failed read fails the build, which keeps the previous deploy live instead of showing a wrong date.
export async function lastCommit(repoUrl: string): Promise<string> {
  const res = await fetch(`${repoUrl}/commits.atom`);
  const iso = res.ok ? (await res.text()).match(/<updated>([^<]+)<\/updated>/)?.[1] : undefined;
  if (!iso) throw new Error(`No commit date for ${repoUrl} (HTTP ${res.status})`);
  return new Date(iso).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "America/New_York" });
}
