// Adds a guide suggestion (GitHub form) to the agents' queue. No AI involved.
import fs from 'node:fs';
import { slugify, todayISO } from '../build/lib.mjs';
import { readOpt, writeJSON, guidePath } from './lib/content.mjs';

const body = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')).issue?.body || '';
const f = {};
for (const m of body.matchAll(/###\s+(.+?)\n+([\s\S]*?)(?=\n###\s|$)/g)) f[slugify(m[1])] = m[2].trim();
const product = (f.produto || '').slice(0, 60);
const slug = `melhor-${slugify(product)}`;
const cats = readOpt('content/categories.json', []).map((c) => c.slug);
const out = (msg) => { if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `comment=${msg}\n`); console.log(msg); };
if (!product || slug === 'melhor-') { out('Faltou o nome do produto.'); process.exit(1); }
const queue = readOpt('content/queue.json', []);
if (fs.existsSync(guidePath(slug)) || queue.some((q) => q.slug === slug)) { out(`"${product}" já está no site ou na fila.`); process.exit(0); }
const top = Math.max(0, ...queue.map((q) => q.priority || 0));
queue.push({ slug, title: `Melhor ${product.toLowerCase()}`, category: cats.includes(f.categoria) ? f.categoria : cats[0],
  priority: /pr[oó]ximo/i.test(f.prioridade || '') ? top + 1 : 1, keywords: [`melhor ${product.toLowerCase()}`],
  testIdea: f['ideia-de-teste-em-casa'] && f['ideia-de-teste-em-casa'] !== '_No response_' ? f['ideia-de-teste-em-casa'].slice(0, 400) : null, status: 'queued', added: todayISO() });
writeJSON('content/queue.json', queue);
out(`"${product}" entrou na fila. Os agentes pegam o próximo item toda terça e sexta.`);
