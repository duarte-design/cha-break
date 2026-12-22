// Launch preflight: lists what still blocks a public launch and what only costs revenue.
// `node build/preflight.mjs` prints the list; exit code 1 while a blocker remains.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadConfig, loadGuides } from './lib.mjs';
const cfg = loadConfig();
const raw = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const guides = loadGuides().filter((g) => !g._errors?.length);
const block = [], money = [], ok = [];
const check = (list, pass, good, bad) => (pass ? ok : list).push(pass ? good : bad);
check(block, guides.length >= 10, `${guides.length} guias válidos`, `Só ${guides.length} guias válidos (meta: 10 para o pedido da Amazon)`);
check(block, raw.brand?.email && !/exemplo|example/.test(raw.brand.email), 'E-mail de contato definido', 'E-mail de contato é um modelo (brand.email): a página de privacidade exige um canal real');
check(block, !!cfg.siteUrl, `Endereço do site: ${cfg.siteUrl}`, 'Endereço do site não definido (siteUrl ou variável SITE_URL)');
check(block, fs.existsSync(path.join(ROOT, 'assets/og.png')), 'Imagem de compartilhamento', 'Falta assets/og.png (node build/og.mjs)');
check(money, !!raw.affiliates?.amazon?.params?.tag, 'Tag da Amazon', 'Sem tag da Amazon (affiliates.amazon.params.tag): links da Amazon não pagam comissão');
const made = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/affiliate-links.json'), 'utf8')).links || {};
check(money, Object.keys(made).length > 0, 'Links gerados do Mercado Livre', 'Nenhum link gerado do Mercado Livre em content/affiliate-links.json');
check(money, !!(raw.newsletter?.action || raw.social?.whatsappChannel), 'Canal de audiência', 'Sem newsletter nem canal no WhatsApp: visitante não tem como voltar');
check(money, !!(raw.analytics?.goatcounter || raw.analytics?.cloudflareToken), 'Medição de visitas', 'Sem medição de visitas (analytics)');
console.log(`Pronto (${ok.length}):\n${ok.map((x) => `  ok  ${x}`).join('\n')}`);
if (money.length) console.log(`\nNão bloqueia, mas custa receita (${money.length}):\n${money.map((x) => `  !   ${x}`).join('\n')}`);
if (block.length) console.log(`\nBloqueia o lançamento (${block.length}):\n${block.map((x) => `  X   ${x}`).join('\n')}`);
process.exit(block.length ? 1 : 0);
