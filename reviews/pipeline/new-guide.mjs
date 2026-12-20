// Agent: write the next guide from the queue. Usage: node new-guide.mjs [slug]
import { loadConfig, loadGuides, todayISO } from '../build/lib.mjs';
import { validateGuide } from '../build/validate.mjs';
import { run, prompt, webTools, extractJSON, logUsage, summary } from './lib/agent.mjs';
import { spec, writeJSON, readOpt, normalizeGuide, addChange, guidePath, needsHumanReview, SLUG_RE, pendingReview } from './lib/content.mjs';
import fs from 'node:fs';

const cfg = loadConfig();
const queue = readOpt('content/queue.json', []);
const existing = new Set(loadGuides().map((g) => g.slug));
const want = process.argv[2] || '';
if (want && !SLUG_RE.test(want)) { summary(`Slug inválido: "${want}". Use letras minúsculas, números e hífens.`); process.exit(1); }
if (want && existing.has(want)) { summary(`${want} já existe. Para revisar um guia publicado, rode a tarefa "atualizar".`); process.exit(1); }
const pending = new Set(pendingReview());
const item = want ? queue.find((q) => q.slug === want) || { slug: want, title: want, category: 'casa', keywords: [want.replace(/-/g, ' ')] }
  : queue.filter((q) => q.status === 'queued' && !existing.has(q.slug) && !pending.has(q.slug)).sort((a, b) => b.priority - a.priority)[0];

if (!item) { summary('Fila vazia: nenhum guia novo para escrever.'); process.exit(0); }
summary(`### Novo guia: ${item.title} (\`${item.slug}\`)`);

const messages = [{ role: 'user', content: prompt('novo-guia', {
  hoje: todayISO(), titulo: item.title, slug: item.slug, categoria: item.category,
  palavras: (item.keywords || []).join('; '), teste: item.testIdea || 'a definir', especificacao: spec(),
}) }];

let res = await run({ messages, tools: webTools({ searches: 25, fetches: 15 }), effort: 'high', label: item.slug });
let guide;
for (let attempt = 0; attempt < 3; attempt++) {
  let problems;
  try {
    guide = normalizeGuide(extractJSON(res.text), { slug: item.slug, category: item.category });
    problems = validateGuide(guide).errors;
  } catch (e) { problems = [`JSON inválido: ${e.message}`]; }
  if (!problems.length) break;
  if (attempt === 2) {
    summary(`Falhou na validação depois de 3 tentativas:\n- ${problems.join('\n- ')}`);
    // Count failures so one bad topic does not burn money on every run.
    const q = queue.find((x) => x.slug === item.slug);
    if (q) { q.attempts = (q.attempts || 0) + 1; if (q.attempts >= 2) q.status = 'failed'; q.lastError = problems.slice(0, 3).join(' | ').slice(0, 300); writeJSON('content/queue.json', queue); }
    logUsage(item.slug);
    process.exit(1);
  }
  console.log(`Corrigindo ${problems.length} problema(s)...`);
  res = await run({ messages: [...res.convo, { role: 'user', content: `O validador encontrou estes problemas. Corrija todos e devolva o guia completo em um único bloco \`\`\`json:\n- ${problems.join('\n- ')}` }],
    tools: webTools({ searches: 8, fetches: 6 }), effort: 'high', label: `${item.slug} (correção)` });
}

addChange(guide, 'Primeira versão do guia.');
const review = needsHumanReview(item.slug, cfg);
writeJSON(guidePath(item.slug), guide);
const q = queue.find((x) => x.slug === item.slug);
if (q) { q.status = review ? 'review' : 'published'; q.done = todayISO(); writeJSON('content/queue.json', queue); }
if (review && process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `review=true\nslug=${item.slug}\n`);
summary(`Escrito: ${guide.picks.length} escolhas, ${guide.sources.length} fontes.${review ? ' Categoria de segurança: vai para revisão humana (pull request).' : ''}`);
logUsage(item.slug);
