// Agent: re-check the stalest guide (or a given slug) and update it. Usage: node refresh-guide.mjs [slug]
import { loadConfig, loadGuides, todayISO, daysBetween } from '../build/lib.mjs';
import { validateGuide } from '../build/validate.mjs';
import { run, prompt, webTools, extractJSON, logUsage, summary } from './lib/agent.mjs';
import { spec, writeJSON, normalizeGuide, addChange, guidePath, needsHumanReview, pendingReview } from './lib/content.mjs';
import fs from 'node:fs';

const cfg = loadConfig();
const maxAge = cfg.agents?.refreshAfterDays || 45;
const guides = loadGuides();
const want = process.argv[2];
const pending = new Set(pendingReview());
const g = want ? guides.find((x) => x.slug === want)
  : guides.filter((x) => !pending.has(x.slug)).map((x) => ({ x, age: daysBetween(x.updated, todayISO()) })).filter((o) => o.age >= maxAge).sort((a, b) => b.age - a.age)[0]?.x;
if (!g) { summary(`Nenhum guia com mais de ${maxAge} dias. Nada a atualizar.`); process.exit(0); }
summary(`### Atualizando: ${g.title} (atualizado em ${g.updated})`);

const original = structuredClone(g);
delete original._file;
const messages = [{ role: 'user', content: prompt('atualizar-guia', { hoje: todayISO(), atualizado: g.updated, especificacao: spec(), guia: JSON.stringify(original, null, 1) }) }];
let res = await run({ messages, tools: webTools({ searches: 18, fetches: 10 }), effort: 'high', label: g.slug });

let next, note;
for (let attempt = 0; attempt < 3; attempt++) {
  let problems = [];
  try {
    const raw = extractJSON(res.text);
    note = raw.changeNote || 'Revisão de rotina: preços e disponibilidade conferidos.';
    next = normalizeGuide(raw, { slug: g.slug, category: g.category, published: g.published });
    // Hands-on tests are facts: restore every pick's test block from the original, never from the model.
    for (const p of next.picks) p.melissa = structuredClone(original.picks.find((o) => o.id === p.id)?.melissa || { tested: false });
    for (const old of original.picks.filter((p) => p.melissa?.tested)) {
      if (!next.picks.some((p) => p.id === old.id)) problems.push(`a escolha testada "${old.name}" (id ${old.id}) foi removida; mantenha-a`);
    }
    next.status = next.picks.some((p) => p.melissa?.tested) ? 'testado' : 'analisado';
    next.changelog = original.changelog || [];
    problems.push(...validateGuide(next).errors);
  } catch (e) { problems = [`JSON inválido: ${e.message}`]; }
  if (!problems.length) break;
  if (attempt === 2) { summary(`Atualização descartada, validação falhou:\n- ${problems.join('\n- ')}`); logUsage(g.slug); process.exit(1); }
  res = await run({ messages: [...res.convo, { role: 'user', content: `Corrija estes problemas e devolva o guia completo em um bloco \`\`\`json (com changeNote):\n- ${problems.join('\n- ')}` }], effort: 'high', label: `${g.slug} (correção)` });
}

addChange(next, note);
writeJSON(guidePath(g.slug), next);
if (needsHumanReview(g.slug, cfg) && process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `review=true\nslug=${g.slug}\n`);
summary(`Atualizado. Mudança: ${note}`);
logUsage(g.slug);
