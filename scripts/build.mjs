// Builds README.md (English) and README.<lang>.md from data/*.json and i18n/*.json.
//   node scripts/build.mjs            build all READMEs
//   node scripts/build.mjs --refresh  first update stars, last push and archived state (needs GITHUB_TOKEN)
//   node scripts/build.mjs --strings  write i18n/en.json, the source strings for translators
import { readFile, writeFile, readdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = async p => JSON.parse(await readFile(new URL(p, root), 'utf8'));
const write = (p, s) => writeFile(new URL(p, root), s);

const agents = await read('data/agents.json');
const tools = await read('data/tools.json');
const sections = ['terminal', 'editor', 'cloud'];
const allAgents = sections.flatMap(s => agents[s]);
const allTools = tools.groups.flatMap(g => g.items);

// ---------- refresh from GitHub ----------
if (process.argv.includes('--refresh')) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN is required for --refresh');
  const seen = new Map();
  for (const e of [...allAgents, ...allTools]) {
    if (!e.repo) continue;
    if (!seen.has(e.repo)) {
      const res = await fetch(`https://api.github.com/repos/${e.repo}`, {
        headers: { Authorization: `Bearer ${token}`, 'User-Agent': 'awesome-coding-agents' }
      });
      seen.set(e.repo, res.ok ? await res.json() : null);
      if (!res.ok) console.warn(`skip ${e.repo}: HTTP ${res.status}`);
    }
    const r = seen.get(e.repo);
    if (!r) continue;
    e.stars = r.stargazers_count;
    e.pushed = r.pushed_at.slice(0, 10);
    e.archived = r.archived;
  }
  agents.refreshed = new Date().toISOString().slice(0, 10);
  await write('data/agents.json', JSON.stringify(agents, null, 2) + '\n');
  await write('data/tools.json', JSON.stringify(tools, null, 2) + '\n');
}

// ---------- English source strings ----------
const ui = {
  language: 'English',
  tagline: 'AI coding agents compared side by side: terminal agents, editor agents and cloud agents, plus the tools that work across all of them.',
  factsLine: 'Facts come from each agent\'s official docs and were checked on {checked}. Stars and last-update dates refresh daily (last: {refreshed}). MCP ✓ means the official docs describe MCP support; — means they don\'t say.',
  contents: 'Contents',
  quickPicks: 'Quick picks',
  terminal: 'Terminal agents',
  editor: 'Editor and desktop agents',
  cloud: 'Cloud agents',
  install: 'Install',
  toolsTitle: 'Tools that work across agents',
  changesTitle: 'Renamed, merged or discontinued',
  contributing: 'Contributing',
  license: 'License',
  qpFree: '**Free, no subscription:** {janus} (free models only), {junie} (free Junie Lite model, offer until Dec 31, 2026), {antigravity} (free plan), {zed} (free with your own keys).',
  qpByok: '**Open source, bring your own key:** {opencode}, {goose}, {codewhale}, {cline}, {kilo}.',
  qpLocal: '**Local models:** {aider}, {goose}, {codewhale}, {cline}, {kilo}.',
  qpSubs: '**Use the subscription you already pay for:** {claude} (Claude), {codex} (ChatGPT), {copilot} (Copilot), {kimi} (Kimi), {qwen} (Qwen).',
  qpAway: '**Keeps working while you\'re away:** {claudeweb}, {codexcloud}, {copilotcloud}, {devin}, {jules}.',
  qpMany: '**Several agents at once:** see {manyLink}.',
  thAgent: 'Agent', thStands: 'What stands out', thModels: 'Models', thMcp: 'MCP', thPrice: 'Price', thLicense: 'License', thStars: '★', thUpdated: 'Updated',
  thNeed: 'If you want', thPick: 'Try', thWhere: 'Also runs in',
  whereElse: 'Where else each agent runs',
  installIntro: 'Official one-line installs for macOS and Linux. For Windows and other options, follow the link to each agent\'s docs.',
  installShow: 'Show install commands',
  noInstall: 'Download from the website',
  thWas: 'Was', thNow: 'Now', thWhen: 'When', thDetails: 'Details', source: 'Source',
  contribText: 'Add or fix an entry in {agentsFile} or {toolsFile} and open a pull request with a link to the official source. The READMEs are generated from those files; don\'t edit them by hand. See {contribFile}.',
  translationNote: '',
  repoLink: 'repo'
};

const entryFields = ['note', 'models', 'price', 'also'];
const source = {
  ui,
  agents: Object.fromEntries(allAgents.map(a => [a.name, Object.fromEntries(entryFields.map(f => [f, a[f] || '']))])),
  tools: Object.fromEntries(allTools.map(t => [t.name, t.desc])),
  groups: Object.fromEntries(tools.groups.map(g => [g.title, g.title])),
  changes: Object.fromEntries(agents.changes.map(c => [c.was, { was: c.was, now: c.now, when: c.when, detail: c.detail }]))
};

if (process.argv.includes('--strings')) {
  await write('i18n/en.json', JSON.stringify(source, null, 2) + '\n');
  console.log('i18n/en.json written');
}

// ---------- languages ----------
const langs = [{ code: 'en', file: 'README.md', t: source }];
for (const f of (await readdir(new URL('i18n/', root)).catch(() => [])).sort()) {
  const m = f.match(/^([a-zA-Z-]+)\.json$/);
  if (!m || m[1] === 'en') continue;
  const tr = await read(`i18n/${f}`);
  const merge = (a, b) => {
    if (typeof a !== 'object' || a === null) return b ?? a;
    const out = { ...a };
    for (const k of Object.keys(a)) if (b && b[k] !== undefined && b[k] !== '') out[k] = merge(a[k], b[k]);
    return out;
  };
  langs.push({ code: m[1], file: `README.${m[1]}.md`, t: merge(source, tr) });
}

// ---------- rendering ----------
const fmtStars = n => n == null ? '' : n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n);
const cell = s => String(s ?? '').replace(/\|/g, '\\|');
const byName = (a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });
const slug = s => s.toLowerCase().trim().replace(/[^\p{L}\p{N}\- ]/gu, '').replace(/ /g, '-');
const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);
// Quick picks name agents in plain text: the tables right below link them, and awesome-lint rejects repeated links.
const link = name => { if (!allAgents.some(x => x.name === name)) throw new Error(`unknown agent ${name}`); return name; };

// Tables with aligned pipes, as awesome-lint expects.
const mdTable = (head, align, rows) => {
  const len = s => [...s].length;
  const w = head.map((h, i) => Math.max(3, len(h), ...rows.map(r => len(r[i]))));
  const pad = (s, i) => {
    const gap = w[i] - len(s);
    if (align[i] === 'r') return ' '.repeat(gap) + s;
    if (align[i] === 'c') return ' '.repeat(gap >> 1) + s + ' '.repeat(gap - (gap >> 1));
    return s + ' '.repeat(gap);
  };
  const line = r => '| ' + r.map(pad).join(' | ') + ' |';
  const sep = '| ' + w.map((n, i) => align[i] === 'c' ? ':' + '-'.repeat(n - 2) + ':' : align[i] === 'r' ? '-'.repeat(n - 1) + ':' : '-'.repeat(n)).join(' | ') + ' |';
  return [line(head), sep, ...rows.map(line)].join('\n');
};

function render({ code, t }) {
  const u = t.ui;
  // The same URL may appear only once; later mentions become plain text.
  const used = new Set();
  const lnk = (text, href) => {
    const k = href.replace(/\/$/, '').toLowerCase();
    if (used.has(k)) return text;
    used.add(k);
    return `[${text}](${href})`;
  };
  const tr = a => ({ ...a, ...t.agents[a.name] });
  const langBar = langs.map(l => l.code === code ? `**${l.t.ui.language}**` : `[${l.t.ui.language}](${l.file})`).join(' · ');

  const table = list => mdTable(
    [u.thAgent, u.thStands, u.thModels, u.thMcp, u.thPrice, u.thLicense, u.thStars, u.thUpdated],
    ['l', 'l', 'l', 'c', 'l', 'l', 'r', 'l'],
    [...list].sort(byName).map(tr).map(a => [
      lnk(cell(a.name), a.url), cell(a.note), cell(a.models), a.mcp ? '✓' : '—', cell(a.price), cell(a.license),
      a.repo ? lnk(fmtStars(a.stars) || u.repoLink, `https://github.com/${a.repo}`) : '—', a.pushed || '—'
    ])
  );

  const also = list => mdTable([u.thAgent, u.thWhere], ['l', 'l'],
    [...list].sort(byName).map(tr).filter(a => a.also).map(a => [cell(a.name), cell(a.also)]));

  const installBlock = [...allAgents].sort(byName).map(a =>
    a.install ? `**${a.name}**\n\n\`\`\`sh\n${a.install}\n\`\`\`` : null
  ).filter(Boolean).join('\n\n');

  const toolSection = g => `### ${t.groups[g.title]}\n\n` + g.items.map(x => {
    const href = x.url || `https://github.com/${x.repo}`;
    const repo = x.url && x.repo ? ` ([${u.repoLink}](https://github.com/${x.repo}))` : '';
    const s = x.stars != null ? ` ★ ${fmtStars(x.stars)}` : '';
    return `- [${x.name}](${href})${repo}${s} - ${t.tools[x.name]}`;
  }).join('\n');

  const changes = mdTable([u.thWas, u.thNow, u.thWhen, u.thDetails], ['l', 'l', 'l', 'l'],
    agents.changes.map(c => {
      const x = t.changes[c.was];
      return [cell(x.was), cell(x.now), cell(x.when), `${cell(x.detail)} ${lnk(u.source, c.source)}`];
    }));

  const manyTitle = t.groups['Run several agents side by side'];
  const qp = {
    janus: link('Janus'), junie: link('Junie CLI'), antigravity: link('Antigravity CLI'), zed: link('Zed'),
    opencode: link('OpenCode'), goose: link('goose'), codewhale: link('Codewhale'), cline: link('Cline'), kilo: link('Kilo Code'),
    aider: link('Aider'), claude: link('Claude Code'), codex: link('Codex CLI'), copilot: link('Copilot CLI'), kimi: link('Kimi Code CLI'), qwen: link('Qwen Code'),
    claudeweb: link('Claude Code on the web'), codexcloud: link('Codex cloud'), copilotcloud: link('Copilot cloud agent'), devin: link('Devin'), jules: link('Jules'),
    manyLink: `*${manyTitle}*`
  };

  const toc = [
    [u.quickPicks], [u.terminal], [u.editor], [u.cloud], [u.install], [u.toolsTitle], [u.changesTitle]
  ].map(([h]) => {
    const line = `- [${h}](#${slug(h)})`;
    return h === u.toolsTitle ? line + '\n' + tools.groups.map(g => `  - [${t.groups[g.title]}](#${slug(t.groups[g.title])})`).join('\n') : line;
  }).join('\n');

  // Quick picks strings look like "**Label:** picks"; split them into a two-column table.
  const picks = mdTable([u.thNeed, u.thPick], ['l', 'l'],
    [u.qpFree, u.qpByok, u.qpLocal, u.qpSubs, u.qpAway, u.qpMany].map(s => {
      const m = fill(s, qp).match(/^\*\*(.+?)\*\*\s*(.*)$/);
      return [cell(m[1].replace(/\s*[:：]\s*$/, '')), cell(m[2])];
    }));

  return `# Awesome Coding Agents [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<p align="center"><img src="assets/banner.svg" alt="Awesome Coding Agents" width="100%"></p>

${langBar}

> ${u.tagline}

${fill(u.factsLine, { checked: agents.checked, refreshed: agents.refreshed || agents.checked })}
${u.translationNote ? `\n${u.translationNote}\n` : ''}
## ${u.contents}

${toc}

## ${u.quickPicks}

${picks}

## ${u.terminal}

${table(agents.terminal)}

<details>
<summary>${u.whereElse}</summary>

${also(agents.terminal)}

</details>

## ${u.editor}

${table(agents.editor)}

## ${u.cloud}

${table(agents.cloud)}

## ${u.install}

${u.installIntro}

<details>
<summary>${u.installShow}</summary>

${installBlock}

</details>

## ${u.toolsTitle}

${tools.groups.map(toolSection).join('\n\n')}

## ${u.changesTitle}

${changes}

## ${u.contributing}

${fill(u.contribText, { agentsFile: '[`data/agents.json`](data/agents.json)', toolsFile: '[`data/tools.json`](data/tools.json)', contribFile: '[CONTRIBUTING.md](CONTRIBUTING.md)' })}
`;
}

for (const l of langs) await write(l.file, render(l));
console.log(`Built ${langs.map(l => l.file).join(', ')}: ${allAgents.length} agents, ${allTools.length} tools`);
