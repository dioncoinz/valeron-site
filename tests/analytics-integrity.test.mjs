import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { randomUUID } from "node:crypto";
import { runInNewContext } from "node:vm";
import { test } from "node:test";
import ts from "typescript";

const require = createRequire(import.meta.url);
function load(path, dependencies = {}, env = {}, globals = {}) {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } });
  const loaded = { exports: {} };
  const evaluate = runInNewContext(`(function(require,module,exports,process){${outputText}\n})`, { URL, URLSearchParams, ...globals });
  evaluate(name => dependencies[name] ?? require(name), loaded, loaded.exports, { env });
  return loaded.exports;
}
const policy = load("../lib/analytics-policy.ts");
const interests = load("../lib/demo-interest.ts");
const contract = load("../lib/enquiry-contract.ts");
const key = () => `${Date.now()}.${randomUUID()}`;
const payload = () => ({ name: "Synthetic person", email: "synthetic@example.test", message: "Synthetic enquiry", submissionKey: key() });
const env = { RESEND_API_KEY: "mock", CONTACT_TO_EMAIL: "sink@example.test", CONTACT_FROM_EMAIL: "sender@example.test", VERCEL_ENV: "production" };
function handler(provider, environment = env) {
  class Resend { emails = { send: provider }; }
  return load("../app/api/contact/route.ts", { resend: { Resend }, "@/lib/demo-interest": interests, "@/lib/enquiry-contract": contract }, environment).POST;
}
const request = body => new Request("https://valeron.com.au/api/contact", { method: "POST", body: JSON.stringify(body) });

test("homepage CTA placement only admits registered nonpersonal values on the homepage", () => {
  for (const placement of ["homepage_hero", "homepage_product", "homepage_value", "homepage_products", "homepage_final"]) {
    assert.equal(policy.safeHomepagePlacement(placement, "/"), placement);
    assert.equal(policy.safeHomepagePlacement(placement, "/shunter"), undefined);
    assert.equal(policy.safeHomepagePlacement(placement, "/private-person"), undefined);
  }
  for (const value of [null, "", "PrivateName", "private@example.test", "https://valeron.com.au/?phone=0412345678", "homepage_hero PrivateName", "HOMEpage_hero"]) {
    assert.equal(policy.safeHomepagePlacement(value, "/"), undefined);
  }
});

test("privacy retains registered marketing and demo context but excludes arbitrary values", () => {
  const input = "https://valeron.com.au/book-demo?utm_source=linkedin&utm_medium=dm&utm_campaign=shunter_assets&utm_content=assets_overview_v1&interest=mining-workforce-management&name=PrivateName&phone=0412345678&email=private%40example.test#private-person";
  const safe = policy.safeNavigationUrl(input);
  assert.equal(safe.searchParams.size, 5);
  assert.equal(safe.searchParams.get("interest"), "mining-workforce-management");
  assert.doesNotMatch(safe.href, /Private|private|0412345678/);
  assert.equal(policy.safeNavigationUrl("https://valeron.com.au/shunter#platform").hash, "#platform");
  for (const p of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "interest"]) {
    assert.equal(policy.safeSearch(new URLSearchParams(`${p}=PrivateName`)).size, 0);
    assert.equal(policy.safeSearch(new URLSearchParams(`${p}=linkedin&${p}=PrivateName`)).size, 0);
  }
  assert.equal(policy.safeReferrer("https://www.google.com/search?q=PrivateName"), "https://www.google.com/");
  assert.equal(policy.safeReferrer("https://valeron.com.au/contact?email=private@example.test"), "https://valeron.com.au/contact");
  assert.equal(policy.safeReferrer("https://private-person.example.test/a"), "");
});

test("Shunter CTA context excludes personal data and cannot leak onto other pages", () => {
  for (const moduleName of ["projects", "assets-maintenance", "workforce", "inventory-logistics", "documents", "operations"]) {
    assert.equal(policy.safeShunterModule(moduleName, "/shunter"), moduleName);
    assert.equal(policy.safeShunterModule(moduleName, "/"), undefined);
  }
  for (const placement of ["shunter_hero", "shunter_adoption", "shunter_modules", "shunter_evidence", "shunter_solutions", "shunter_final"]) {
    assert.equal(policy.safeShunterPlacement(placement, "/shunter"), placement);
    assert.equal(policy.safeShunterPlacement(placement, "/metricz"), undefined);
  }
  for (const value of [null, "private@example.test", "0412345678", "projects PrivateName", "PROJECTS"]) {
    assert.equal(policy.safeShunterModule(value, "/shunter"), undefined);
    assert.equal(policy.safeShunterPlacement(value, "/shunter"), undefined);
  }
  assert.equal(policy.safeNavigationUrl("https://valeron.com.au/book-demo?interest=shunter&name=PrivateName").search, "?interest=shunter");
  assert.equal(policy.safeNavigationUrl("https://valeron.com.au/book-demo?interest=shunter&interest=PrivateName").search, "");
});

test("Shunter demo context reaches the isolated provider and preview cannot deliver", async () => {
  const messages = [];
  const provider = async email => { messages.push(email); return { data: { id: "shunter-receipt-1234" } }; };
  const body = { ...payload(), interest: "shunter", message: "" };
  assert.equal((await (await handler(provider)(request(body))).json()).accepted, true);
  assert.match(JSON.stringify(messages[0]), /Shunter industrial work management/);
  const blocked = await handler(provider, { ...env, VERCEL_ENV: "preview" })(request(body));
  assert.equal(blocked.status, 503);
  assert.equal(messages.length, 1);
});

test("provider idempotency covers simultaneous requests, retries and separate server instances", async () => {
  const receipts = new Map(); let deliveries = 0;
  const provider = async (email, options) => {
    assert.match(options.idempotencyKey, /^valeron-enquiry\//);
    const previous = receipts.get(options.idempotencyKey);
    if (previous) {
      if (previous.payload !== JSON.stringify(email)) return { error: { message: "Conflict" } };
      return previous.response;
    }
    deliveries++;
    const response = { data: { id: randomUUID() }, error: null };
    receipts.set(options.idempotencyKey, { payload: JSON.stringify(email), response });
    return response;
  };
  const body = payload();
  const handlers = [handler(provider), handler(provider)];
  const responses = await Promise.all(Array.from({ length: 8 }, (_, i) => handlers[i % 2](request(body)).then(r => r.json())));
  assert.equal(deliveries, 1);
  assert.equal(new Set(responses.map(r => r.receipt)).size, 1);
  assert.ok(responses.every(r => r.ok && r.accepted));
  assert.equal((await handlers[0](request(body))).status, 200);
  assert.equal(deliveries, 1);
  assert.equal((await handlers[0](request({ ...body, message: "Changed payload with same key" }))).status, 503);
  assert.equal(deliveries, 1);
});

test("failure then retry keeps the same provider key and only confirmed receipt qualifies", async () => {
  let attempts = 0; const keys = [];
  const post = handler(async (_, options) => { keys.push(options.idempotencyKey); return ++attempts === 1 ? { error: { message: "private provider error" } } : { data: { id: "accepted-receipt" } }; });
  const body = payload();
  const failed = await post(request(body));
  assert.equal(failed.status, 503); assert.doesNotMatch(await failed.text(), /private provider/);
  const retry = await (await post(request(body))).json();
  assert.equal(retry.accepted, true); assert.equal(retry.receipt, "accepted-receipt"); assert.equal(keys[0], keys[1]);
  const unconfirmed = await handler(async () => ({ data: null, error: null }))(request(payload()));
  assert.equal(unconfirmed.status, 503);
});

test("honeypot, invalid requests, expired keys and nonproduction never deliver", async () => {
  let deliveries = 0; const provider = async () => { deliveries++; return { data: { id: randomUUID() } }; };
  const post = handler(provider);
  const bot = await (await post(request({ ...payload(), website: "bot" }))).json();
  assert.equal(bot.ok, true); assert.equal(bot.accepted, false); assert.equal(bot.receipt, undefined);
  for (const body of [null, [], { ...payload(), name: {} }, { ...payload(), email: "invalid" }, { ...payload(), submissionKey: undefined }, { ...payload(), submissionKey: `${Date.now() - 24 * 3600000}.${randomUUID()}` }, { ...payload(), message: "x".repeat(21000) }]) {
    assert.ok((await post(request(body))).status >= 400);
  }
  for (const environment of ["preview", "development", undefined]) assert.equal((await handler(provider, { ...env, VERCEL_ENV: environment })(request(payload()))).status, 503);
  assert.equal(deliveries, 0);
});

test("lost provider response can be retried without a second delivery", async () => {
  const seen = new Map(); let deliveries = 0;
  const post = handler(async (_, options) => {
    if (seen.has(options.idempotencyKey)) return seen.get(options.idempotencyKey);
    deliveries++;
    seen.set(options.idempotencyKey, { data: { id: "stable-receipt-1234" } });
    throw new Error("Synthetic connection lost after acceptance");
  });
  const body = payload();
  assert.equal((await post(request(body))).status, 503);
  const retry = await (await post(request(body))).json();
  assert.equal(retry.accepted, true); assert.equal(retry.receipt, "stable-receipt-1234");
  assert.equal(deliveries, 1);
});

test("lead event is safe and deduplicated by receipt; disabled tracking emits nothing", async () => {
  const events = [], saved = new Map();
  const window = { valeronAnalyticsReady: true, gtag: (...args) => events.push(args) };
  const globals = { window, location: { pathname: "/book-demo" }, navigator: {}, localStorage: { getItem: k => saved.get(k), setItem: (k,v) => saved.set(k,v) } };
  const analytics = load("../lib/analytics.ts", { "./analytics-policy": policy }, {}, globals);
  await Promise.all([analytics.trackEnquiry("receipt-1234", "mining-workforce-management"), analytics.trackEnquiry("receipt-1234", "mining-workforce-management")]);
  assert.equal(events.length, 1);
  assert.equal(events[0][1], "generate_lead");
  assert.equal(events[0][2].product, "shunter");
  assert.equal(events[0][2].form_name, "demo_request");
  assert.doesNotMatch(JSON.stringify(events), /receipt-1234/);
  await analytics.trackEnquiry("receipt-5678", "private@example.test");
  assert.equal(events[1][2].solution_interest, undefined);
  window.valeronAnalyticsReady = false;
  await analytics.trackEnquiry("receipt-9999"); assert.equal(events.length, 2);
});
