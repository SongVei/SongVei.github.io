import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * Build the static moments feed from the owner's GitHub Issues.
 *
 * Runs inside GitHub Actions (with GITHUB_TOKEN), so the browser never needs
 * an API token and never runs into GitHub's unauthenticated rate limits.
 */

const OWNER = 'SongVei';
const REPO = 'SongVei/SongVei.github.io';
const TITLE_PATTERN = /^片刻\s*[｜|]/;
const MARKER_PATTERN = /<!--\s*yubai:thought\s*-->/gi;
const TRUSTED_URL_PREFIX = 'https://github.com/SongVei/SongVei.github.io/';
const OUTPUT = resolve(process.cwd(), 'yubai/data/moments.json');

export function normalizeIssue(issue) {
  if (!issue || typeof issue !== 'object') return null;
  if (issue.pull_request) return null;
  if ((issue.user?.login ?? '').toLowerCase() !== OWNER.toLowerCase()) return null;
  if (typeof issue.title !== 'string' || !TITLE_PATTERN.test(issue.title)) return null;
  if (typeof issue.body !== 'string') return null;

  const text = issue.body.replace(MARKER_PATTERN, '').trim();
  if (!text) return null;

  const number = Number(issue.number) || 0;
  const url =
    typeof issue.html_url === 'string' &&
    issue.html_url.startsWith(TRUSTED_URL_PREFIX)
      ? issue.html_url
      : `${TRUSTED_URL_PREFIX}issues/${number}`;

  return {
    id: number,
    title: issue.title,
    text,
    createdAt: issue.created_at ?? '',
    url,
  };
}

export function normalizeIssues(issues) {
  return issues
    .map(normalizeIssue)
    .filter(Boolean)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
}

async function fetchAllIssues(token) {
  const all = [];

  for (let page = 1; page <= 5; page += 1) {
    const url = new URL(`https://api.github.com/repos/${REPO}/issues`);
    url.search = new URLSearchParams({
      state: 'open',
      per_page: '100',
      sort: 'created',
      direction: 'desc',
      page: String(page),
    }).toString();

    const response = await fetch(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'yubai-moments-sync',
      },
    });

    if (!response.ok) {
      throw new Error(
        `GitHub API returned ${response.status} ${response.statusText}`,
      );
    }

    const batch = await response.json();
    if (!Array.isArray(batch)) throw new Error('Unexpected GitHub API response');
    all.push(...batch);
    if (batch.length < 100) break;
  }

  return all;
}

async function main() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN is not available');

  const issues = await fetchAllIssues(token);
  const moments = normalizeIssues(issues);
  const payload = {
    generatedAt: new Date().toISOString(),
    moments,
  };

  await mkdir(dirname(OUTPUT), { recursive: true });
  await writeFile(OUTPUT, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(
    `✓ Wrote ${moments.length} moment(s) from ${issues.length} open issue(s) to ${OUTPUT}`,
  );
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
