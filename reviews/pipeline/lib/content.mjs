// Read and write content files for the agents.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readJSON, todayISO } from '../../build/lib.mjs';

export const guidePath = (slug) => path.join(ROOT, 'content/guides', `${slug}.json`);
export const readGuide = (slug) => JSON.parse(fs.readFileSync(guidePath(slug), 'utf8'));
export const spec = () => fs.readFileSync(path.join(ROOT, 'schema/guide.md'), 'utf8');

export function writeJSON(rel, data) {
  const full = path.isAbsolute(rel) ? rel : path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, `${JSON.stringify(data, null, 1)}\n`);
}

export function readOpt(rel, fallback) {
  try { return readJSON(rel); } catch { return fallback; }
}

// Fields the pipeline owns, whatever the model returns.
export function normalizeGuide(g, { slug, category, published }) {
  const out = { ...g, slug, category };
  out.published = published || g.published || todayISO();
  out.updated = todayISO();
  delete out.changeNote;
  // Only a real test (the intake form) can mark a pick as tested; the model never can.
  for (const p of out.picks || []) {
    p.melissa = { tested: false };
    for (const o of p.offers || []) delete o.affiliateUrl;
  }
  out.status = 'analisado';
  return out;
}

export function addChange(g, note) {
  g.changelog = [{ date: todayISO(), note }, ...(g.changelog || [])].slice(0, 30);
  return g;
}

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Guides waiting in a human-review pull request: the scheduled agents leave them alone.
export function pendingReview() {
  const today = todayISO();
  return readOpt('content/review-pending.json', []).filter((x) => (new Date(today) - new Date(x.since)) / 86400000 < 30).map((x) => x.slug);
}

// Safety categories always go to a human before publishing (see legal memo).
export function needsHumanReview(slug, cfg) {
  return (cfg.agents?.humanReview || []).some((k) => slug.includes(k));
}
