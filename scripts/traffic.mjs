// Aggregate exported access logs locally. Never print raw URLs, IPs or query strings.
import { createInterface } from 'node:readline';
const totals = new Map();
const bots =
  /\b(OAI-SearchBot|ChatGPT-User|GPTBot|Claude-SearchBot|Claude-User|ClaudeBot|Googlebot|bingbot|PerplexityBot|Perplexity-User)\b/i;
const domains = [
  'chatgpt.com',
  'chat.openai.com',
  'claude.ai',
  'perplexity.ai',
  'copilot.microsoft.com',
  'gemini.google.com',
];
let parsed = 0;
let skipped = 0;
function record(source, status) {
  const row = totals.get(source) ?? { source, requests: 0, errors: 0 };
  row.requests++;
  if (Number(status) >= 400) row.errors++;
  totals.set(source, row);
}
for await (const line of createInterface({ input: process.stdin })) {
  const match = /"[^"]+" (\d{3}) (?:\d+|-) "([^"]*)" "([^"]*)"/.exec(line);
  if (!match) {
    skipped++;
    continue;
  }
  parsed++;
  const [, status, referrer, agent] = match;
  const bot = bots.exec(agent)?.[1];
  if (bot) {
    record('Agent ' + bot.toLowerCase(), status);
    continue;
  }
  if (!URL.canParse(referrer)) continue;
  const host = new URL(referrer).hostname;
  const domain = domains.find((d) => host === d || host.endsWith('.' + d));
  if (domain) record('Referrer ' + domain, status);
}
console.log('Parsed', parsed, 'requests. Skipped', skipped, 'unrecognised lines.');
if (!parsed) process.exitCode = 1;
console.table([...totals.values()]);
