import { mkdir, writeFile } from 'node:fs/promises';

const username = 'Zbl1007';
const api = 'https://api.github.com';
const assets = new URL('../assets/', import.meta.url);
const repoCards = new URL('repos/', assets);
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'Zbl1007-profile' };
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function get(url) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
  if (!response.ok) {
    throw new Error(`GitHub returned HTTP ${response.status} for ${url.pathname}`);
  }
  return response.json();
}

async function getAll(search, readPage) {
  const results = [];
  for (let page = 1; ; page += 1) {
    search.searchParams.set('per_page', '100');
    search.searchParams.set('page', String(page));
    const entries = readPage(await get(search));
    results.push(...entries);
    if (entries.length < 100) {
      return results;
    }
  }
}

const repos = new URL(`/users/${username}/repos?type=owner`, api);
const merged = new URL('/search/issues', api);
merged.searchParams.set('q', `is:pr is:merged is:public author:${username} -user:${username}`);

const [repositories, pullRequests] = await Promise.all([
  getAll(repos, (page) => page),
  getAll(merged, (page) => {
    if (page.incomplete_results || page.total_count > 1000) {
      throw new Error('GitHub returned incomplete PR data');
    }
    return page.items;
  }),
]);
const originals = repositories.filter((repo) => !repo.private && !repo.fork);
const upstreams = new Map();
for (const pull of pullRequests) {
  const name = new URL(pull.repository_url).pathname.slice('/repos/'.length);
  upstreams.set(name, (upstreams.get(name) ?? 0) + 1);
}

const counts = new Map();
for (const { language } of originals) {
  if (language) {
    counts.set(language, (counts.get(language) ?? 0) + 1);
  }
}
const languages = [...counts].sort(([a, countA], [b, countB]) => countB - countA || a.localeCompare(b, 'en'));

function xml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

const updated = new Date().toISOString().slice(0, 10);
const heading = (title, description, height, content) => `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="${height}" viewBox="0 0 800 ${height}" role="img" aria-labelledby="title description">
  <title id="title">${xml(title)}</title>
  <desc id="description">${xml(description)}</desc>
  <rect x="1" y="1" width="798" height="${height - 2}" rx="15" fill="#151b30" stroke="#424e73" stroke-width="2"/>
  <rect x="28" y="27" width="21" height="4" rx="2" fill="#89edd6"/>
  <rect x="54" y="27" width="5" height="4" rx="2" fill="#b49aff"/>
  <g fill="#edf0ff" font-family="system-ui, sans-serif">
    <text x="28" y="64" font-size="25" font-weight="700">${xml(title)}</text>
    ${content}
    <text x="28" y="${height - 18}" font-size="16" fill="#b6c0dd">Public GitHub data · ${updated} UTC</text>
  </g>
</svg>
`;

const metrics = [
  ['Original public repos', originals.length],
  ['Merged upstream PRs', pullRequests.length],
  ['Upstream projects', upstreams.size],
];
const stats = metrics.map(([label, count], index) => {
  const x = 28 + index * 252;
  return `<text x="${x}" y="126" fill="#89edd6" font-size="44" font-weight="750">${count}</text>
    <text x="${x}" y="155" fill="#e3e6fa" font-size="21">${label}</text>`;
}).join('\n    ');

const largest = languages[0]?.[1] ?? 1;
const rows = languages.map(([language, count], index) => {
  const y = 102 + 33 * index;
  return `<text x="28" y="${y}" font-size="21">${xml(language)}</text>
    <rect x="258" y="${y - 14}" width="450" height="10" rx="5" fill="#29324e"/>
    <rect x="258" y="${y - 14}" width="${450 * count / largest}" height="10" rx="5" fill="#ab9bff"/>
    <text x="758" y="${y}" text-anchor="end" font-size="21">${count}</text>`;
}).join('\n    ');

const selectedRepos = [
  ['openmeta-cli', 'NianJiuZst/openmeta-cli', 'Repository selection and LLM configuration'],
  ['headroom', 'headroomlabs-ai/headroom', 'Deferred loading for detector dependencies'],
  ['sub2api', 'Wei-Shaw/sub2api', 'DeepSeek streaming and usage reporting'],
  ['medusa', 'medusajs/medusa', 'Product category API response types'],
  ['beikeshop', 'BeikeShop/BeikeShop', 'PayPal NVP/SOAP support'],
  ['450-dsa', 'mohitkumhar/450-dsa', 'Synced LeetCode difficulty counts'],
];
const upstreamCounts = new Map([...upstreams].map(([name, count]) => [name.toLowerCase(), count]));

function repoCard(name, description, metadata, accent) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="128" viewBox="0 0 480 128" role="img" aria-labelledby="title description">
  <title id="title">${xml(name)}</title>
  <desc id="description">${xml(description + '. ' + metadata)}</desc>
  <rect x="1" y="1" width="478" height="126" rx="13" fill="#151b30" stroke="#424e73" stroke-width="2"/>
  <rect x="19" y="22" width="13" height="13" rx="3" fill="${accent}"/>
  <g font-family="system-ui, sans-serif">
    <text x="43" y="37" font-size="22" font-weight="700" fill="#edf0ff">${xml(name)}</text>
    <text x="19" y="71" font-size="17" fill="#e3e6fa">${xml(description)}</text>
    <text x="19" y="104" font-size="16" fill="${accent}">${xml(metadata)}</text>
  </g>
</svg>
`;
}

const dise = originals.find((repo) => repo.name === 'image-background-tools');
if (!dise) {
  throw new Error('Dise is missing from the public repository list');
}
const cards = [
  ['dise', repoCard(
    'Dise · Image and PDF workbench',
    'Background removal, photo layouts, and PDF export',
    `${dise.language ?? 'Public repository'} · ${dise.stargazers_count} stars · ${dise.forks_count} forks`,
    '#89edd6',
  )],
  ...selectedRepos.map(([file, name, description]) => {
    const count = upstreamCounts.get(name.toLowerCase());
    if (!count) {
      throw new Error(`Missing public merged PRs for ${name}`);
    }
    return [file, repoCard(name, description, `${count} merged ${count === 1 ? 'PR' : 'PRs'}`, '#b6a7ff')];
  }),
];

await mkdir(repoCards, { recursive: true });
await Promise.all([
  writeFile(new URL('github-stats.svg', assets), heading('Public GitHub activity', metrics.map(([label, count]) => `${label} ${count}`).join(', '), 206, stats)),
  writeFile(new URL('github-languages.svg', assets), heading('Primary languages in public repositories', languages.map(([language, count]) => `${language} ${count}`).join(', '), 117 + 33 * languages.length, rows)),
  ...cards.map(([file, svg]) => writeFile(new URL(`${file}.svg`, repoCards), svg)),
]);
console.log(`Updated ${originals.length} public original repositories, ${pullRequests.length} merged PRs and ${upstreams.size} upstream repositories.`);
