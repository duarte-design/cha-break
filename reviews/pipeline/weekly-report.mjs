// Weekly report for Melissa. No AI needed: it reads the content and writes a short checklist.
import { loadConfig, loadGuides, todayISO, daysBetween, brandify, generatedLinks, NEEDS_GENERATOR, storeLabel } from '../build/lib.mjs';
import { readOpt } from './lib/content.mjs';

const cfg = loadConfig();
const today = todayISO();
const guides = brandify(loadGuides(), cfg.brand.name);
const queue = readOpt('content/queue.json', []);
const deals = readOpt('content/deals.json', { items: [] });
const bench = readOpt('content/bench.json', {});
const maxAge = cfg.agents?.refreshAfterDays || 45;
const recent = guides.filter((g) => daysBetween(g.updated, today) <= 7);
const stale = guides.filter((g) => daysBetween(g.updated, today) > maxAge);
const tested = guides.filter((g) => g.status === 'testado');
const next = queue.filter((q) => q.status === 'queued').sort((a, b) => b.priority - a.priority).slice(0, 3);
const review = queue.filter((q) => q.status === 'review');
const toTest = guides.filter((g) => g.status !== 'testado').slice(0, 3);
const n = cfg.brand.founder;
const links = generatedLinks();
const missing = guides.flatMap((g) => g.picks.flatMap((p) => (p.offers || []).filter((o) => NEEDS_GENERATOR.has(o.store) && !links[o.url]).map((o) => `${storeLabel(o.store, cfg)}: ${p.name} (${o.url})`)));

console.log(`## Semana do ${cfg.brand.name}, ${today.split('-').reverse().join('/')}

**No ar:** ${guides.length} guias, ${tested.length} testados em casa, ${deals.items.length} oferta(s) ativa(s).
**Esta semana os agentes** publicaram ou atualizaram ${recent.length} guia(s)${recent.length ? `: ${recent.map((g) => g.title).join(', ')}` : ''}.

### Para você, ${n} (cerca de 15 minutos)
${review.length ? `- [ ] Revisar e aprovar: ${review.map((q) => q.title).join(', ')} (categoria de segurança, precisa do seu ok no pull request)\n` : ''}- [ ] Encaminhar os posts de ofertas da semana para o canal do WhatsApp (pasta content/posts)
- [ ] Gravar notas de voz dos testes em andamento
${missing.length ? `- [ ] Gerar ${missing.length} link(s) de afiliado no gerador da loja e colar em content/affiliate-links.json (cerca de 10 minutos):\n${missing.slice(0, 15).map((m) => `  - ${m}`).join('\n')}` : ''}
${toTest.length ? `- [ ] Próximo teste sugerido: ${toTest[0].title.replace(/^[AO]s? /, '')} (protocolo em docs/research/07-melissa-testing-protocols.md)\n` : ''}
### Próximos guias na fila
${next.map((q) => `- ${q.title}`).join('\n') || '- Fila vazia: hora de pedir novos guias.'}

${stale.length ? `### Guias que passaram de ${maxAge} dias sem revisão\n${stale.map((g) => `- ${g.title} (${g.updated})`).join('\n')}\n` : ''}${(bench.now || []).length ? `### Na bancada agora\n${bench.now.map((b) => `- ${b.product}`).join('\n')}\n` : ''}`);
