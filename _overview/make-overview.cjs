// The all-websites overview: the front page of the Reports site, linking to each site's own report.
// It is built from each site's published history.json (the latest full "all devices" run is the last entry)
// and its report/wording.json (area names and issue priorities).
// Runs in the Reports repo (.github/workflows/overview.yml) whenever a site's report is published.
// Usage: node _overview/make-overview.cjs <data dir> <out.html>
//   <data dir> holds <slug>-history.json and <slug>-wording.json for each site; a site without a history is left out.
const fs = require('fs');
const path = require('path');
const [dataDir, outFile] = process.argv.slice(2);

// Display order, top to bottom. Each site's colour is its fixed slot (s1–s7), not its place in this list,
// so a site keeps its colour when the order changes or a site is added. A new site takes the next unused slot.
const SITES = [
  { name: 'Banana Media Network', slug: 'bmn', url: 'https://bananamedianetwork.com', slot: 1 },
  { name: 'NEN Digital', slug: 'nen', url: 'https://www.nendigital.com', slot: 2 },
  { name: 'Pulso', slug: 'pulso', url: 'https://pulso.fruitlabs.space', slot: 3 },
  { name: 'Tinda 360 website', slug: 'tinda360', url: 'https://tinda360.bukluran.com', slot: 4 },
  { name: 'Tinda 360 Android app', slug: 'tinda360-app', slot: 6 },
  { name: 'Bukluran', slug: 'bukluran', url: 'https://bukluran.com', slot: 5 },
  { name: 'Ytteria Studios & Tech', slug: 'ytteria', url: 'https://ytteria.tech', slot: 7 },
];
const REPORTS = 'https://juree-q.github.io/Reports';
const BACKFILL = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'retries-backfill.json'), 'utf8')).runs || {}; } catch { return {}; } })();
const read = (f) => JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8'));
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmtDate = (d) => new Date(d).toLocaleString('en-PH', { timeZone: 'Asia/Manila', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
const num = (n) => Number(n).toLocaleString('en-US');
const plural = (n, w) => `${num(n)} ${w}${n === 1 ? '' : 's'}`;
const SEVS = ['Critical', 'High', 'Medium', 'Low'];
const NEW_DAYS = 2; // same as the site reports: an issue is New for 2 days after it was first found
const STATUS_HELP = { bad: 'Has a high or critical issue', warn: 'Has medium issues, or issues not rated yet', minor: 'Only low-priority issues', ok: 'Nothing failed', inc: "Part of the run didn't happen, so this isn't a full check" };
// Without a name anywhere, make one from the file name ("signed-in/market.spec.ts" → "Signed in market").
const fileArea = (file) => {
  const words = file.replace(/\.(spec|setup|teardown)?\.?[jt]s$/, '').replace(/\.(spec|setup|teardown)$/, '').replace(/[-_/.]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const has = (f) => fs.existsSync(path.join(dataDir, f));
const sites = SITES.filter((s) => has(`${s.slug}-history.json`) && has(`${s.slug}-wording.json`))
  .map((s) => {
  const wording = read(`${s.slug}-wording.json`);
  // Two runs within 5 minutes are the same run recorded twice: keep the later one.
  const runs = read(`${s.slug}-history.json`)
    .sort((a, b) => a.when.localeCompare(b.when))
    .filter((r, j, all) => !all[j + 1] || new Date(all[j + 1].when) - new Date(r.when) > 5 * 60e3);
  const last = { ...runs.at(-1) };
  // Runs published before history.json recorded retries: use the count read from that run's technical report.
  const back = BACKFILL[s.slug];
  if (last.flaky == null && back && back.when === last.when) last.flaky = back.flaky;
  const earlier = new Set(runs.slice(0, -1).flatMap((r) => r.keys || []));
  const files = wording.areas?.files || {};
  // Area, priority and New come from the run itself when it recorded them (reports made since 24 Dec),
  // so this page always matches the site's own report; older runs fall back to the wording copy.
  const allIssues = (last.keys || []).map((key) => {
    const file = key.split(' > ')[0];
    const info = last.info?.[key];
    const known = wording.issues?.[key];
    const first = last.first?.[key];
    return {
      key,
      area: info?.area || files[file] || fileArea(file),
      severity: info ? info.severity : known?.severity || '',
      summary: info?.summary || known?.summary || '',
      ownCheck: info?.kind === 'test',
      prep: info ? info.kind === 'prep' : /^auth\.(setup|teardown)|\.setup\.ts|\.teardown\.ts/.test(file),
      isNew: info ? info.kind === 'new' : first ? new Date(last.when) - new Date(first) < NEW_DAYS * 864e5 : runs.length > 1 && !earlier.has(key),
    };
  });
  // A failed preparation step isn't a website issue: the run is marked incomplete instead.
  const issues = allIssues.filter((t) => !t.prep);
  const incomplete = Boolean(last.incomplete || (last.missing || []).length || allIssues.some((t) => t.prep));
  const prepStep = allIssues.find((t) => t.prep)?.key.split(' > ').at(-1);
  const incompleteText = prepStep ? `Incomplete run: “${prepStep}” failed`
    : (last.missing || []).length ? `Incomplete run: ${(last.missing || []).join(', ')} didn't run` : 'Incomplete run: some checks didn\'t run';
  const areas = Object.entries(
    issues.reduce((acc, t) => {
      acc[t.area] ??= { known: 0, fresh: 0 };
      acc[t.area][t.isNew ? 'fresh' : 'known'] += 1;
      return acc;
    }, {}),
  ).map(([area, c]) => ({ area, ...c, total: c.known + c.fresh })).sort((a, b) => b.total - a.total || a.area.localeCompare(b.area));
  const sev = Object.fromEntries([...SEVS, ''].map((k) => [k, issues.filter((t) => t.severity === k).length]));
  // One plain verdict per site, worst priority first.
  // Our own broken checks ("Check needs fixing") don't change the website's verdict.
  const siteOnly = issues.filter((t) => !t.ownCheck);
  const worst = SEVS.find((k) => siteOnly.some((t) => t.severity === k));
  const unratedSite = siteOnly.some((t) => !t.severity);
  // An issue with no priority yet hasn't been judged, so it never counts as minor.
  // Nothing failed but part of the run didn't happen: not a full check, so never "All clear".
  const status = !siteOnly.length ? (incomplete ? { cls: 'inc', text: 'Incomplete run' } : { cls: 'ok', text: 'All clear' })
    : worst === 'Critical' || worst === 'High' ? { cls: 'bad', text: 'Needs attention' }
    : worst === 'Medium' || unratedSite ? { cls: 'warn', text: 'Worth a look' } : { cls: 'minor', text: 'Minor issues only' };
  const top = ['Critical', 'High', 'Medium'].includes(worst) ? siteOnly.filter((t) => t.severity === worst && t.summary).sort((a, b) => b.isNew - a.isNew)[0] : null;
  return { ...s, slot: s.slot, runs, last, issues, areas, sev, status, top, incomplete, incompleteText, fresh: issues.filter((t) => t.isNew).length };
});

const sum = (f) => sites.reduce((n, s) => n + f(s), 0);
const T = {
  passed: sum((s) => s.last.passed), failed: sum((s) => s.last.failed), skipped: sum((s) => s.last.skipped),
  issues: sum((s) => s.issues.length), fresh: sum((s) => s.fresh),
};
T.checks = T.passed + T.failed + T.skipped;


// ---------- Each site: one row per site, the same details as before in columns ----------
const rateOf = (r) => ((100 * r.passed) / (r.passed + r.failed || 1)).toFixed(1);
const siteRows = sites.map((s) => {
  const sevText = [...(s.sev[''] ? [`${s.sev['']} not rated yet`] : []), ...SEVS.filter((k) => s.sev[k]).map((k) => `${s.sev[k]} ${k.toLowerCase()}`)].map((t) => `<span class="nw">${esc(t)}</span>`).join(', ');
  const parts = [['passed', 'Passed', s.last.passed], ['site', 'Failed', s.last.failed], ['skipped', 'Skipped', s.last.skipped]].filter((p) => p[2] > 0);
  const all = parts.reduce((n, p) => n + p[2], 0) || 1;
  const bar = `<div class="stackbar" role="img" aria-label="${esc(parts.map((p) => `${p[1]} ${num(p[2])}`).join(', '))}">${parts
    .map((p) => `<span class="seg ${p[0]}" style="flex-grow:${p[2]}" data-tip="${esc(`${s.name} — ${p[1]}: ${num(p[2])} (${((100 * p[2]) / all).toFixed(1)}% of all checks)`)}"></span>`)
    .join('')}</div>`;
  return `<tr>
    <th scope="row"><span class="sitename"><i class="sw s${s.slot}"></i>${s.url ? `<a class="sitelink" href="${esc(s.url)}" target="_blank" rel="noopener" title="Open the website">${esc(s.name)}&nbsp;↗</a>` : esc(s.name)}</span></th>
    <td class="c-bar"><div class="res-rate" title="Share of the checks that ran which passed; skipped checks aren't counted"><b>${rateOf(s.last)}%</b> passed</div>${bar}</td>
    <td class="c-issues">${s.issues.length ? `<b>${num(s.issues.length)}</b>${s.fresh ? ` <span class="newtag" title="First found in the last ${NEW_DAYS} days">${s.fresh} new</span>` : ''}${sevText ? `<span class="sub">${sevText}</span>` : ''}` : '<b>0</b>'}</td>
    <td class="c-status"><span class="verdict ${s.status.cls}" title="${STATUS_HELP[s.status.cls]}">${s.status.text}</span>${s.incomplete ? `<span class="sub incomplete-tag">${esc(s.status.cls === 'inc' ? s.incompleteText.replace(/^Incomplete run: /, '') : s.incompleteText)}</span>` : ''}</td>
    <td class="c-when">${esc(new Date(s.last.when).toLocaleDateString('en-PH', { timeZone: 'Asia/Manila', month: 'short', day: 'numeric' }))}<span class="sub">${esc(new Date(s.last.when).toLocaleTimeString('en-PH', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' }))}</span></td>
    <td class="c-open"><a class="more" href="${REPORTS}/${s.slug}/all/" target="_blank" rel="noopener">Open report ↗</a></td>
  </tr>`;
});
// ---------- All checks together: the numbers, one row per site ----------
const numberRows = sites.map((s) => {
  const notYet = '<span class="sub" title="Not recorded for this run">N/A</span>';
  return `<tr><th scope="row"><span class="sitename small"><i class="sw s${s.slot}"></i>${esc(s.name)}</span></th><td>${num(s.last.passed)}</td><td>${num(s.last.failed)}</td><td>${num(s.last.skipped)}</td><td>${s.last.flaky == null ? notYet : num(s.last.flaky)}</td><td>${s.last.notes == null ? notYet : num(s.last.notes)}</td></tr>`;
});

// ---------- Issues by area: one small panel per site ----------
// Same height for every site: the top areas, then the rest folded into one row (all of them are in the table).
const TOP = 4;
const shownAreas = (s) => {
  if (s.areas.length <= TOP + 1) return s.areas;
  const rest = s.areas.slice(TOP);
  return [...s.areas.slice(0, TOP), {
    area: `${rest.length} other areas`, other: rest.map((a) => `${a.area} ${a.total}`).join(', '),
    known: rest.reduce((n, a) => n + a.known, 0), fresh: rest.reduce((n, a) => n + a.fresh, 0), total: rest.reduce((n, a) => n + a.total, 0),
  }];
};
const maxArea = Math.max(1, ...sites.flatMap((s) => shownAreas(s).map((a) => a.total)));
const areaPanels = sites.map((s) => {
  const body = s.areas.length
    ? `<div class="hbars">${shownAreas(s)
        .map((a) => `<div class="hrow${a.other ? ' other' : ''}"${a.other ? ` data-tip="${esc(a.other)}"` : ''}><span class="hlabel">${esc(a.area)}</span><span class="htrack"><span class="hbar" style="width:${(a.total / maxArea) * 100}%">${[
          ['site', 'Existing issues', a.known],
          ['new', 'New issues', a.fresh],
        ]
          .filter((p) => p[2])
          .map((p) => `<span class="seg ${p[0]}" style="flex-grow:${p[2]}" data-tip="${esc(`${s.name} · ${a.area} — ${p[1]}: ${p[2]}`)}"></span>`)
          .join('')}</span><span class="hval">${a.total}</span></span></div>`)
        .join('')}</div>`
    : '<p class="muted">No issues in the latest run.</p>';
  return `<div class="panel"><h3 class="panel-title">${esc(s.name)} <span class="count">${plural(s.issues.length, 'issue')}</span></h3>${body}</div>`;
});
const areaTable = `<details class="table-view"><summary>Show as a table</summary><table><thead><tr><th>Site</th><th>Part of the site</th><th>Issues</th><th>New</th></tr></thead><tbody>${sites
  .flatMap((s) => s.areas.map((a) => `<tr><td>${esc(s.name)}</td><td>${esc(a.area)}</td><td>${a.total}</td><td>${a.fresh}</td></tr>`))
  .join('')}</tbody></table></details>`;

// ---------- Issues over time: one line per site ----------
const W = 1000, H = 300, P = { l: 40, r: 200, t: 16, b: 34 };
const allRuns = sites.flatMap((s) => s.runs.map((r) => ({ s, r, t: new Date(r.when).getTime() })));
const t0 = Math.min(...allRuns.map((p) => p.t)), t1 = Math.max(...allRuns.map((p) => p.t));
const rawMax = Math.max(5, ...allRuns.map((p) => p.r.issues ?? p.r.failed));
const step = [1, 2, 5, 10, 20, 25, 50, 100].find((st) => rawMax / st <= 5);
const yMax = Math.ceil(rawMax / step) * step;
const x = (t) => P.l + ((t - t0) / (t1 - t0 || 1)) * (W - P.l - P.r);
const y = (v) => P.t + (1 - v / yMax) * (H - P.t - P.b);
const ticks = Array.from({ length: yMax / step + 1 }, (_, i) => i * step);
// End labels: keep at least 14px apart so names never overlap.
const ends = sites.map((s) => ({ s, v: s.last.issues ?? s.last.failed, ly: y(s.last.issues ?? s.last.failed) })).sort((a, b) => a.ly - b.ly);
for (let i = 1; i < ends.length; i++) ends[i].ly = Math.max(ends[i].ly, ends[i - 1].ly + 14);
// If that pushed the lowest names below the zero line, move them back up, keeping the gaps, so none is cut off.
if (ends.length) ends[ends.length - 1].ly = Math.min(ends[ends.length - 1].ly, y(0));
for (let i = ends.length - 2; i >= 0; i--) ends[i].ly = Math.min(ends[i].ly, ends[i + 1].ly - 14);
const days = [];
for (let d = new Date(new Date(t0).toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' }) + 'T00:00:00+08:00'); d.getTime() <= t1; d = new Date(d.getTime() + 864e5)) {
  if (d.getTime() >= t0) days.push(d.getTime());
}
const startLabel = `<text x="${P.l + 4}" y="${H - 10}" class="axis">${esc(new Date(t0).toLocaleDateString('en-PH', { timeZone: 'Asia/Manila', month: 'short', day: 'numeric' }))}</text>`;
const trend = `<svg viewBox="0 0 ${W} ${H}" class="trend" role="img" aria-label="Issues found per run for each site">
  ${ticks.map((v) => `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${P.l - 8}" y="${y(v) + 4}" class="axis" text-anchor="end">${v}</text>`).join('')}
  ${days.map((d) => `<line x1="${x(d)}" x2="${x(d)}" y1="${P.t}" y2="${H - P.b}" class="grid day"/><text x="${x(d) + 4}" y="${H - 10}" class="axis">${esc(new Date(d).toLocaleDateString('en-PH', { timeZone: 'Asia/Manila', month: 'short', day: 'numeric' }))}</text>`).join('')}
  ${days.some((d) => x(d) - P.l < 60) ? '' : startLabel}
  ${sites.map((s) => `<line class="carry s${s.slot}" x1="${x(new Date(s.last.when).getTime())}" x2="${W - P.r}" y1="${y(s.last.issues ?? s.last.failed)}" y2="${y(s.last.issues ?? s.last.failed)}"/>`).join('')}
  ${sites.map((s) => `<polyline class="line s${s.slot}" points="${s.runs.map((r) => `${x(new Date(r.when).getTime())},${y(r.issues ?? r.failed)}`).join(' ')}"/>`).join('')}
  ${allRuns
    .map((p) => `<g class="pt" data-tip="${esc(`${p.s.name} · ${fmtDate(p.r.when)} — ${plural(p.r.issues ?? p.r.failed, 'issue')} · ${num(p.r.passed)} passed, ${num(p.r.failed)} failed, ${num(p.r.skipped)} skipped${p.r.incomplete ? ' · incomplete run' : ''}`)}"><circle cx="${x(p.t)}" cy="${y(p.r.issues ?? p.r.failed)}" r="12" class="hit"/><circle cx="${x(p.t)}" cy="${y(p.r.issues ?? p.r.failed)}" r="4" class="dot s${p.s.slot}"/></g>`)
    .join('')}
  ${ends.map((e) => `<text x="${W - P.r + 10}" y="${e.ly + 4}" class="label">${esc(e.s.name)} ${e.v}</text>`).join('')}
</svg>`;
const trendTable = `<details class="table-view"><summary>Show as a table</summary><p class="swipe">Swipe sideways to see every column.</p><table><thead><tr><th>Site</th><th>Run</th><th>Issues</th><th>Passed</th><th>Failed</th><th>Skipped</th></tr></thead><tbody>${sites
  .flatMap((s) => s.runs.map((r) => `<tr><td>${esc(s.name)}</td><td>${esc(fmtDate(r.when))}</td><td>${r.issues ?? r.failed}${r.incomplete ? ' <span class="sub">(incomplete run)</span>' : ''}</td><td>${num(r.passed)}</td><td>${num(r.failed)}</td><td>${num(r.skipped)}</td></tr>`))
  .join('')}</tbody></table></details>`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>All sites — test overview</title>
<style>
:root { --bg:#f6f6f4; --surface:#ffffff; --text:#191919; --text2:#5c5c5c; --line:#e4e4e0; --grid:#ececea;
  --passed:#2ea043; --site:#e5484d; --new:#4a7dc4; --skipped:#c4cad1; --accent:#1f5fbf;
  --s1:#1a83db; --s2:#ce5342; --s3:#a95cbb; --s4:#139676; --s5:#a68a10; --s6:#007a5e; --s7:#4845a5; }
@media (prefers-color-scheme: dark) { :root { --bg:#121212; --surface:#191919; --text:#efefef; --text2:#a3a3a3; --line:#2c2c2c; --grid:#262626; --skipped:#4b535d; --passed:#2da44e; --site:#f85149; --accent:#7fb0ff; --new:#6f9be0;
  --s1:#3496ef; --s2:#e36654; --s3:#bc6ece; --s4:#05ab86; --s5:#b8990b; --s6:#0f8a6c; --s7:#6c48ea; } }
* { box-sizing:border-box; }
body { margin:0; font:15px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; background:var(--bg); color:var(--text); }
.wrap { max-width:1100px; margin:0 auto; padding:24px 20px 48px; }
h1 { font-size:24px; margin:0 0 4px; } h2 { font-size:18px; margin:0 0 12px; }
.muted { color:var(--text2); margin:0 0 12px; font-size:14px; }
.card { background:var(--surface); border:1px solid var(--line); border-radius:12px; padding:20px; margin-top:16px; }
.tiles { display:grid; grid-template-columns:repeat(auto-fit, minmax(140px,1fr)); gap:12px; }
.tile { border:1px solid var(--line); border-radius:10px; padding:12px 14px; }
.tile .n { font-size:28px; font-weight:700; line-height:1.1; } .tile .l { font-size:13px; color:var(--text2); display:flex; align-items:center; gap:6px; }
.sw { display:inline-block; width:10px; height:10px; border-radius:3px; background:var(--skipped); flex:none; }
.sw.passed, .seg.passed { background:var(--passed); } .sw.site, .seg.site { background:var(--site); } .sw.new, .seg.new { background:var(--new); } .sw.skipped, .seg.skipped { background:var(--skipped); }
.sw.s1 { background:var(--s1); } .sw.s2 { background:var(--s2); } .sw.s3 { background:var(--s3); } .sw.s4 { background:var(--s4); } .sw.s5 { background:var(--s5); } .sw.s6 { background:var(--s6); } .sw.s7 { background:var(--s7); }
.stackbar { display:flex; gap:2px; height:14px; min-width:160px; }
.stackbar .seg:first-child { border-radius:4px 0 0 4px; } .stackbar .seg:last-child { border-radius:0 4px 4px 0; }
.seg { min-width:3px; cursor:default; }
table { border-collapse:collapse; width:100%; } th, td { text-align:left; padding:10px 8px; border-bottom:1px solid var(--line); vertical-align:top; font-size:14px; }
thead th { font-size:12px; color:var(--text2); font-weight:600; text-transform:uppercase; letter-spacing:.03em; }
.sites th[scope=row] { min-width:150px; } .sitename { display:flex; align-items:center; gap:8px; font-weight:700; font-size:15px; }
.nw { white-space:nowrap; } .keyline { display:inline-flex; flex-wrap:wrap; gap:4px 12px; margin-right:14px; vertical-align:middle; } @media (max-width:600px) { .keyline { display:flex; margin:0 0 4px; } } .keyline span { display:inline-flex; align-items:center; gap:5px; white-space:nowrap; color:var(--text); } .sub { display:block; font-size:12px; color:var(--text2); font-weight:400; margin-top:3px; }
.barcell { width:34%; } .sites td.sev { min-width:130px; } .num { font-weight:700; font-size:16px; white-space:nowrap; } .sev { color:var(--text2); font-size:13px; } .when { white-space:nowrap; }
.newtag { display:inline-block; font-size:12px; font-weight:600; line-height:18px; padding:0 8px; border-radius:2em; border:1px solid #218bff; background:#ddf4ff; color:#0550ae; margin-left:4px; cursor:help; }
@media (prefers-color-scheme: dark) { .newtag { background:#051d4d; color:#79c0ff; border-color:#388bfd; } }
.scroll { overflow-x:auto; position:relative; }
.grid3 { display:grid; grid-template-columns:repeat(auto-fill, minmax(min(100%, 320px),1fr)); gap:16px; }
.panel { border:1px solid var(--line); border-radius:10px; padding:16px; } .panel-title { font-size:15px; margin:0 0 12px; display:flex; align-items:center; gap:8px; }
.count { font-size:13px; color:var(--text2); font-weight:600; }
.hbars { display:flex; flex-direction:column; gap:7px; }
.hrow.other .hlabel { font-style:italic; }
.hrow { display:grid; grid-template-columns:150px 1fr; gap:10px; align-items:center; font-size:13px; }
.hlabel { text-align:right; color:var(--text2); } .htrack { display:flex; align-items:center; gap:8px; }
.hbar { display:flex; gap:2px; height:14px; } .hbar .seg:last-child { border-radius:0 4px 4px 0; } .hval { font-weight:600; font-size:13px; }
.legend { display:flex; gap:14px; flex-wrap:wrap; font-size:13px; color:var(--text2); margin-top:12px; } .legend span { display:flex; align-items:center; gap:6px; }
.trend { width:100%; height:auto; } .trend .grid { stroke:var(--grid); stroke-width:1; } .trend .grid.day { stroke-dasharray:3 4; } .trend .axis { fill:var(--text2); font-size:11px; }
.trend .line { fill:none; stroke-width:2; } .trend .dot { stroke:var(--surface); stroke-width:2; } .trend .hit { fill:transparent; } .trend .pt:hover .dot { r:6; }
.trend .carry { stroke-width:1.5; stroke-dasharray:2 4; opacity:.7; }
.carry.s1 { stroke:var(--s1); } .carry.s2 { stroke:var(--s2); } .carry.s3 { stroke:var(--s3); } .carry.s4 { stroke:var(--s4); } .carry.s5 { stroke:var(--s5); } .carry.s6 { stroke:var(--s6); } .carry.s7 { stroke:var(--s7); }
.trend .label { fill:var(--text); font-size:12px; font-weight:600; }
.line.s1 { stroke:var(--s1); } .line.s2 { stroke:var(--s2); } .line.s3 { stroke:var(--s3); } .line.s4 { stroke:var(--s4); } .line.s5 { stroke:var(--s5); } .line.s6 { stroke:var(--s6); } .line.s7 { stroke:var(--s7); }
.dot.s1 { fill:var(--s1); } .dot.s2 { fill:var(--s2); } .dot.s3 { fill:var(--s3); } .dot.s4 { fill:var(--s4); } .dot.s5 { fill:var(--s5); } .dot.s6 { fill:var(--s6); } .dot.s7 { fill:var(--s7); }
.table-view { margin-top:12px; font-size:13px; } .table-view summary { cursor:pointer; color:var(--accent); } .table-view table { margin-top:8px; } .table-view td, .table-view th { padding:5px 8px; font-size:13px; }
.more { font-size:13px; color:var(--accent); text-decoration:none; font-weight:600; white-space:nowrap; } .more:hover { text-decoration:underline; }
.foot { margin-top:28px; font-size:12px; color:var(--text2); text-align:center; } .foot a { color:var(--accent); }
.table-view { overflow-x:auto; }
.sitetable th, .sitetable td { vertical-align:middle; } .sitetable tbody th { min-width:170px; }
.sitelink { color:var(--text); text-decoration:none; } .sitelink:hover { text-decoration:underline; }
.c-status .verdict { margin:0; white-space:nowrap; } .c-rate { font-size:16px; font-weight:700; white-space:nowrap; font-variant-numeric:tabular-nums; }
.c-bar { width:34%; min-width:230px; } .c-bar .stackbar { min-width:0; height:12px; margin:4px 0; }
.res-rate { font-size:14px; color:var(--text2); } .res-rate b { font-size:18px; color:var(--text); font-variant-numeric:tabular-nums; }
.res-counts { display:flex; flex-wrap:wrap; gap:4px 12px; font-size:13px; font-variant-numeric:tabular-nums; } .res-counts span { display:inline-flex; align-items:center; gap:5px; white-space:nowrap; }

.c-open { white-space:nowrap; } .c-issues { min-width:132px; } .c-issues b { font-size:16px; } .c-issues .sub { max-width:150px; } .c-when { font-size:14px; white-space:nowrap; }
.sitetable th, .sitetable td { padding-left:6px; padding-right:6px; }
.vh { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
@media (max-width:960px) {
  .sitetable thead { display:none; } .sitetable, .sitetable tbody, .sitetable tr, .sitetable th, .sitetable td { display:block; width:auto; min-width:0; }
  .sitetable tr { border-bottom:1px solid var(--line); padding:12px 0; } .sitetable th, .sitetable td { border:0; padding:3px 0; }
  .sitetable .c-issues::before { content:'Issues '; font-size:13px; font-weight:400; color:var(--text2); }
  .sitetable .c-when::before { content:'Last checked '; font-size:13px; color:var(--text2); } .sitetable .c-when .sub { display:inline; margin-left:4px; }
}
.sitecards { display:grid; grid-template-columns:repeat(auto-fill, minmax(300px,1fr)); gap:12px; }
.sc { border:1px solid var(--line); border-radius:10px; padding:14px 16px; display:flex; flex-direction:column; gap:6px; }
.sc .sitename { margin:0; font-size:16px; }
.sc-cols { display:grid; grid-template-columns:1fr auto; gap:12px; align-items:end; padding:6px 0 0; border-top:1px solid var(--line); }
.sc-bar { padding-bottom:8px; border-bottom:1px solid var(--line); } .sc-bar .stackbar { min-width:0; height:10px; } .sc-bar .sub { margin-top:4px; }
.sc-label { display:block; font-size:12px; color:var(--text2); margin-bottom:4px; } .sc-cols .verdict { margin:0; }
.sc-rate { text-align:right; } .sc-rate .n { font-size:24px; font-weight:700; line-height:1; font-variant-numeric:tabular-nums; } .sc p { margin:0; font-size:14px; } .muted-i { color:var(--text2); }
.sc-top { display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
.sc-foot { margin-top:auto !important; padding-top:4px; font-size:13px !important; color:var(--text2); }
.numbers th, .numbers td { white-space:nowrap; } .numbers td { font-variant-numeric:tabular-nums; } .sitename.small { font-size:14px; }
.verdict { display:inline-block; width:max-content; font-size:12px; font-weight:600; line-height:18px; padding:0 8px; border-radius:2em; border:1px solid; }
.verdict.bad { background:#ffebe9; color:#a40e26; border-color:#fa4549; } .verdict.warn { background:#fff1e5; color:#953800; border-color:#e16f24; }
.verdict.minor, .verdict.inc { background:#f6f8fa; color:#57606a; border-color:#8c959f; } .verdict.ok { background:#dafbe1; color:#116329; border-color:#2ea043; }
@media (prefers-color-scheme: dark) { .verdict.bad { background:#490202; color:#ffa198; border-color:#f85149; } .verdict.warn { background:#3d1300; color:#ffa657; border-color:#db6d28; } .verdict.minor, .verdict.inc { background:#161b22; color:#b1bac4; border-color:#6e7681; } .verdict.ok { background:#002d11; color:#56d364; border-color:#2da44e; } }
.verdictline { margin:0 0 8px; font-size:15px; }
.sites tr.has-concern > * { border-bottom:0; padding-bottom:4px; } .sites tr.concern td { padding-top:0; font-size:13px; color:var(--text); } .change { color:var(--text); }
.howto { margin:12px 0 0; font-size:13px; } .howto b { color:var(--text); } .swipe { display:none; font-size:12px; color:var(--text2); margin:0 0 6px; } .explain { margin:12px 0 0; font-size:13px; } .explain b { color:var(--text); }
@media (max-width:700px) {
  .sites thead { display:none; } .sites, .sites tbody, .sites tr, .sites th, .sites td { display:block; width:auto; }
  .sites tr { border-bottom:1px solid var(--line); padding:10px 0; } .sites th, .sites td { border:0; padding:4px 0; }
  .sites .num::before { content:'Issues: '; font-weight:400; font-size:14px; color:var(--text2); }
  .sites .sev::before { content:'Priority: '; font-weight:600; color:var(--text2); } .swipe { display:block; }
  .trendbox { overflow-x:auto; } .trendbox .trend { min-width:720px; }
  .hrow { grid-template-columns:110px 1fr; }
}
#tip { position:fixed; pointer-events:none; background:var(--text); color:var(--surface); font-size:12px; padding:6px 9px; border-radius:6px; opacity:0; transition:opacity .1s; max-width:340px; z-index:9; }
</style>
</head>
<body>
<main class="wrap">
  <h1>All sites — test overview</h1>

  <div class="card">
    <h2>Each site</h2>
    <div class="scroll" data-scroll role="region" aria-label="Each site"><table class="sitetable">
      <thead><tr><th>Site</th><th>Results</th><th>Issues</th><th>Status</th><th>Last checked (Manila)</th><th><span class="vh">Report</span></th></tr></thead>
      <tbody>${siteRows.join('')}</tbody>
    </table></div>
    <p class="muted howto"><span class="keyline"><span><i class="sw passed"></i>Passed</span><span><i class="sw site"></i>Failed</span><span><i class="sw skipped"></i>Skipped</span></span> Pass rate counts only the checks that ran. <b>New</b> means first found in the last ${NEW_DAYS} days. The status follows the highest-priority issue; issues not rated yet count as Worth a look.</p>
  </div>

  <div class="card">
    <h2>Totals across all sites</h2>
    <div class="tiles">
      <div class="tile"><div class="n">${num(T.issues)}</div><div class="l">Issues found${T.fresh ? ` (${T.fresh} new)` : ''}</div></div>
      <div class="tile"><div class="n">${num(T.checks)}</div><div class="l">Checks, including skipped</div></div>
      <div class="tile"><div class="n">${num(T.passed)}</div><div class="l"><i class="sw passed"></i>Passed</div></div>
      <div class="tile"><div class="n">${num(T.failed)}</div><div class="l"><i class="sw site"></i>Failed</div></div>
      <div class="tile"><div class="n">${num(T.skipped)}</div><div class="l"><i class="sw skipped"></i>Skipped</div></div>
    </div>
    <div class="scroll" data-scroll role="region" aria-label="Numbers for each site"><table class="numbers">
      <thead><tr><th>Site</th><th>Passed</th><th>Failed</th><th>Skipped</th><th>Passed on retry</th><th>Minor notes</th></tr></thead>
      <tbody>${numberRows.join('')}</tbody>
    </table></div>
    <p class="muted howto">A <b>check</b> is one automated test on one device. One <b>issue</b> can make several checks fail, for example the same problem on a phone and on a desktop, so there are more failed checks than issues. <b>Minor notes</b> didn't stop anything working; they're at the bottom of each site's report.</p>
  </div>

  <div class="card">
    <h2>Where the problems are</h2>
    <p class="muted">Issues in each site's latest run, by area. Each site shows its top areas; the full list is under “Show as a table”.</p>
    <div class="grid3">${areaPanels.join('')}</div>
    <div class="legend"><span><i class="sw site"></i>Existing issues</span><span><i class="sw new"></i>New issues</span></div>
    ${areaTable}
  </div>

  <div class="card">
    <h2>Issues over time</h2>
    <p class="muted">Issues found in each full run. Tap or hover a point for that run's numbers, or open “Show as a table”.</p>
    <p class="swipe">Swipe sideways to see the whole chart.</p>
    <div class="trendbox" data-scroll role="region" aria-label="Issues over time chart (scrolls sideways on small screens)">${trend}</div>
    <div class="legend">${sites.map((s) => `<span><i class="sw s${s.slot}"></i>${esc(s.name)}</span>`).join('')}</div>
    ${trendTable}
  </div>

  <p class="foot">Built from each site's published report · Times are Manila time</p>
</main>
<div id="tip" aria-hidden="true"></div>
<script>
const tip = document.getElementById('tip');
const showTip = (e) => {
  const el = e.target.closest('[data-tip]');
  if (!el) { tip.style.opacity = 0; return; }
  tip.textContent = el.dataset.tip; tip.style.opacity = 1;
  tip.style.left = Math.max(8, Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8)) + 'px'; tip.style.top = (e.clientY + 16) + 'px';
};
document.addEventListener('mousemove', showTip);
// Only a box that actually scrolls gets a keyboard stop.
const markScroll = () => document.querySelectorAll('[data-scroll]').forEach((el) => el.scrollWidth > el.clientWidth + 1 ? el.setAttribute('tabindex', '0') : el.removeAttribute('tabindex'));
markScroll(); addEventListener('resize', markScroll);
document.addEventListener('click', showTip); // a tap on a phone shows the same numbers
</script>
</body>
</html>`;
fs.writeFileSync(outFile, html);
console.log(`Overview written: ${sites.length} sites, ${T.checks} checks, ${T.issues} issues (${T.fresh} new)`);
