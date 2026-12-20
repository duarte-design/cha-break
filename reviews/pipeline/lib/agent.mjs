// Thin wrapper over the Anthropic Messages API for the Pente Fino agents.
// Server-side web search and web fetch do the research; we only loop on pause_turn.
import Anthropic from '@anthropic-ai/sdk';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadConfig } from '../../build/lib.mjs';

const cfg = loadConfig();
export const MODEL = process.env.PF_MODEL || cfg.agents?.model || 'claude-opus-5-5';
const client = new Anthropic(); // reads ANTHROPIC_API_KEY (GitHub secret) or an `ant auth login` profile locally

export const webTools = ({ searches = 20, fetches = 12 } = {}) => [
  { type: 'web_search_20260318', name: 'web_search', max_uses: searches, user_location: { type: 'approximate', country: 'BR', timezone: 'America/Sao_Paulo' } },
  { type: 'web_fetch_20260318', name: 'web_fetch', max_uses: fetches },
];

const usage = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, searches: 0, calls: 0 };
// Hard ceilings per script run, across every call and resume (override with PF_MAX_SEARCHES / PF_MAX_CALLS).
const LIMITS = { searches: Number(process.env.PF_MAX_SEARCHES) || 60, calls: Number(process.env.PF_MAX_CALLS) || 24 };
export const getUsage = () => ({ ...usage });

// Fill {{placeholders}} in a prompt file from reviews/pipeline/prompts.
export function prompt(name, vars = {}) {
  let text = fs.readFileSync(path.join(ROOT, 'pipeline/prompts', `${name}.md`), 'utf8');
  const all = { marca: cfg.brand.name, fundadora: cfg.brand.founder, ...vars };
  for (const [k, v] of Object.entries(all)) text = text.replaceAll(`{{${k}}}`, () => String(v ?? ''));
  return text;
}

export const systemPrompt = () => prompt('regras-editoriais');

// Run one conversation to completion. Returns the final text and the full transcript,
// so a caller can append a follow-up (for example, validation errors to fix).
export async function run({ system = systemPrompt(), messages, tools, effort = 'high', maxTokens = 64000, label = 'agente' }) {
  const convo = [...messages];
  for (let turn = 0; turn < 8; turn++) {
    if (usage.calls >= LIMITS.calls) throw new Error(`${label}: limite de ${LIMITS.calls} chamadas por execução atingido`);
    const budgetLeft = Math.max(0, LIMITS.searches - usage.searches);
    const turnTools = tools?.map((t) => (t.type?.startsWith('web_search') ? { ...t, max_uses: Math.min(t.max_uses || budgetLeft, budgetLeft) } : t))
      .filter((t) => !(t.type?.startsWith('web_search') && t.max_uses === 0));
    const stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: maxTokens,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      thinking: { type: 'adaptive' },
      output_config: { effort },
      system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
      cache_control: { type: 'ephemeral' }, // also caches the growing transcript between resumes
      ...(turnTools?.length ? { tools: turnTools } : {}),
      messages: convo,
    });
    const msg = await stream.finalMessage();
    usage.calls++;
    usage.input += msg.usage?.input_tokens || 0;
    usage.output += msg.usage?.output_tokens || 0;
    usage.cacheRead += msg.usage?.cache_read_input_tokens || 0;
    usage.cacheWrite += msg.usage?.cache_creation_input_tokens || 0;
    usage.searches += msg.usage?.server_tool_use?.web_search_requests || 0;

    if (msg.stop_reason === 'refusal') throw new Error(`${label}: o modelo recusou (${msg.stop_details?.category || 'sem categoria'})`);
    convo.push({ role: 'assistant', content: msg.content });
    if (msg.stop_reason === 'pause_turn') continue; // a long server-tool turn; send it back to resume
    if (msg.stop_reason === 'max_tokens') throw new Error(`${label}: resposta cortada por max_tokens`);
    const text = msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    return { text, convo };
  }
  throw new Error(`${label}: muitas pausas seguidas, abortado`);
}

// Pull the last ```json block (or the outermost {...}) out of a reply.
export function extractJSON(text) {
  const blocks = [...text.matchAll(/```json\s*([\s\S]*?)```/g)];
  const raw = blocks.length ? blocks[blocks.length - 1][1] : text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1);
  return JSON.parse(raw);
}

export function logUsage(label) {
  const u = getUsage();
  // Reference prices (Opus 5.5): US$ 4 per million input tokens, US$ 20 output, US$ 0.20 cache reads; web search US$ 10 per 1,000.
  const line = `${label}: ${u.calls} chamadas, ${u.input} tokens de entrada, ${u.output} de saída, ${u.cacheRead} lidos do cache, ${u.searches} buscas`;
  console.log(line);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `- ${line}\n`);
}

export function summary(md) {
  console.log(md);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${md}\n`);
}
