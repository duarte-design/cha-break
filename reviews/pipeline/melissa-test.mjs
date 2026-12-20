// Agent: turn Melissa's test form (a GitHub issue) into a guide update.
// Usage in Actions: reads the issue from GITHUB_EVENT_PATH. Locally: node melissa-test.mjs notas.md
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadConfig, todayISO, slugify } from '../build/lib.mjs';
import { validateGuide } from '../build/validate.mjs';
import { run, prompt, extractJSON, logUsage, summary } from './lib/agent.mjs';
import { readGuide, writeJSON, readOpt, addChange, guidePath } from './lib/content.mjs';

const cfg = loadConfig();
let body = '';
if (process.env.GITHUB_EVENT_PATH) body = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')).issue?.body || '';
else if (process.argv[2]) body = fs.readFileSync(process.argv[2], 'utf8');
if (!body.trim()) { summary('Formulário vazio.'); process.exit(1); }

// Issue forms render as "### Label\n\nvalue".
const fields = {};
for (const m of body.matchAll(/###\s+(.+?)\n+([\s\S]*?)(?=\n###\s|$)/g)) fields[slugify(m[1])] = m[2].trim();
const slug = (fields.guia || '').trim().replace(/\/+$/, '').split('/').pop().toLowerCase().match(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)?.[0];
if (!slug || !fs.existsSync(guidePath(slug))) { summary(`Guia não encontrado: "${fields.guia || ''}". Use o slug, por exemplo melhor-air-fryer.`); process.exit(1); }
const guide = readGuide(slug);
summary(`### Teste da ${cfg.brand.founder}: ${fields.produto || '?'} (${slug})`);

// Photos: download, resize, re-encode (drops EXIF and GPS from photos taken at home).
const urls = [...body.matchAll(/!\[[^\]]*\]\((https:\/\/[^)\s]+)\)|<img[^>]+src="(https:\/\/[^"]+)"/g)].map((m) => m[1] || m[2])
  .filter((u) => /(^|\.)(github\.com|githubusercontent\.com)$/.test(new URL(u).hostname)).slice(0, 8);
const photos = [];
if (urls.length) {
  const sharp = (await import('sharp')).default;
  const dir = path.join(ROOT, 'content/fotos', slug);
  fs.mkdirSync(dir, { recursive: true });
  for (const [i, u] of urls.entries()) {
    try {
      const r = await fetch(u, { signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      if (Number(r.headers.get('content-length') || 0) > 25e6) throw new Error('arquivo grande demais');
      const name = `${todayISO()}-${slugify(fields.produto || 'teste')}-${i + 1}.jpg`;
      await sharp(Buffer.from(await r.arrayBuffer())).rotate().resize({ width: 1600, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(dir, name));
      photos.push({ src: `fotos/${slug}/${name}`, alt: `${fields.produto || 'Produto'} em teste prático`, caption: '' });
    } catch (e) { console.warn(`Foto ${u}: ${e.message}`); }
  }
}

const clean = structuredClone(guide); delete clean._file;
const res = await run({ messages: [{ role: 'user', content: prompt('teste-melissa', { hoje: todayISO(), guia: JSON.stringify(clean, null, 1), anotacoes: body }) }], effort: 'medium', maxTokens: 16000, label: 'teste' });
const t = extractJSON(res.text);
const pick = guide.picks.find((p) => p.id === t.pickId);
if (!pick) {
  const msg = `O produto "${t.product || fields.produto}" não corresponde a nenhuma escolha atual do guia ${slug}. Nada foi publicado. Confira o nome do produto ou o guia e abra o formulário de novo.`;
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `comment<<FIM_PF\n${msg}\nFIM_PF\n`);
  summary(msg); logUsage('teste');
  for (const ph of photos) fs.rmSync(path.join(ROOT, 'content', ph.src), { force: true });
  process.exit(0);
}
if (pick) {
  const origem = { 'Comprei': 'comprado', 'Emprestado por marca ou loja': 'emprestado pela marca', 'Enviado por marca': 'enviado pela marca' }[fields['como-o-produto-chegou']] || 'comprado';
  pick.melissa = { ...t.melissa, tested: true, sourcing: origem, photos: [...(pick.melissa?.photos || []), ...photos] };
  guide.status = 'testado';
}
guide.updated = todayISO();
addChange(guide, t.changeNote || `Teste prático da equipe: ${t.product}.`);
const v = validateGuide(guide);
if (v.errors.length) { summary(`Não publicado, validação falhou:\n- ${v.errors.join('\n- ')}`); logUsage('teste'); process.exit(1); }
delete guide._file;
writeJSON(guidePath(slug), guide);

const bench = readOpt('content/bench.json', {});
const entry = { product: t.product, guide: slug, since: t.melissa?.since, note: pick ? `Nota ${t.melissa?.score ?? 's/n'}/10` : 'Testado fora das escolhas atuais' };
bench.now = (bench.now || []).filter((x) => x.product !== t.product);
bench.done = [entry, ...(bench.done || []).filter((x) => x.product !== t.product)];
writeJSON('content/bench.json', bench);

const outMsg = [pick ? `Publicado no guia como teste da escolha "${pick.name}".` : 'Produto não é uma escolha atual: registrado na bancada como testado.',
  photos.length ? `${photos.length} foto(s) processada(s) sem metadados.` : '', t.rankingNote ? `\n**Para revisar:** ${t.rankingNote}` : ''].filter(Boolean).join(' ');
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `comment<<FIM_PF\n${outMsg}\nFIM_PF\n`);
summary(outMsg);
logUsage('teste');
