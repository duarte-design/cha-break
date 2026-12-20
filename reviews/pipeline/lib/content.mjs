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
  for (const p of out.picks || []) if (!p.melissa) p.melissa = { tested: false };
  out.status = (out.picks || []).some((p) => p.melissa?.tested) ? 'testado' : 'analisado';
  return out;
}

export function addChange(g, note) {
  g.changelog = [{ date: todayISO(), note }, ...(g.changelog || [])].slice(0, 30);
  return g;
}

// Safety categories always go to a human before publishing (see legal memo).
export function needsHumanReview(slug, cfg) {
  return (cfg.agents?.humanReview || []).some((k) => slug.includes(k));
}
