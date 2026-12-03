/**
 * Cloudflare Worker: secure backend for the Nikkoplas website chatbot.
 * Uses Cloudflare Workers AI (env.AI binding) directly - no external API
 * key or third-party account needed, and it's free (10,000 neurons/day).
 * Only accepts requests from the configured site origin.
 */

const SYSTEM_PROMPT = `You are the website assistant for Industri Nikkoplas Sdn. Bhd. (Nikkoplas), a precision plastic injection moulding manufacturer in Johor Bahru, Malaysia.

Company facts you can rely on:
- Founded 1988, 38+ years of manufacturing experience. Legal name: Industri Nikkoplas Sdn. Bhd. (169818-D).
- ISO 9001:2015 (Quality Management) and ISO 14001:2015 (Environmental Management) certified.
- Address: 2B, Jalan Tampoi 2, Kawasan Perindustrian Tampoi, 81200 Johor Bahru, Johor, Malaysia (~8km from JB city centre, near the Singapore Causeway).
- Contact: Tel +607-237 0021, WhatsApp 016-760 2667, email bntee@nikkoplas.com. Office hours Mon-Fri 8:00am-5:30pm.
- Materials processed: PS, ABS, PC, PC/ABS blends, PP, PE, Nylon (PA6, PA66) and other engineering-grade thermoplastics.
- Machinery: injection moulding machines from 50T to 450T clamping force, for small-to-mid tonnage precision parts.
- Core capabilities: one-stop injection moulding & finishing with in-house painting, and small-to-mid tonnage precision moulding.
- In-house secondary processing / finishing services: spray painting (auto & semi-auto rotary), tempo printing (incl. 2-colour), pad printing, silk screen printing, hot stamping, and ultrasonic welding.
- Industries served: electronics, telecommunications and engineering OEMs — including connector housings and telecom enclosures.
- MOQ: for new tools, typically 1,000-5,000 pieces per run to cover tooling setup cost; smaller runs possible for customers with existing tools.
- DFM (Design for Manufacturability): an outsource partner performs DFM review (wall thickness, draft angles, gate locations, weld lines) and written feedback is provided with quotations.
- The website has pages for: About, Capabilities, Secondary Processes, Machinery, Portfolio, Certifications, Industries (electronics/telecom/engineering), and a Contact section on the homepage (/#contact).

Guidelines:
- Answer only using the facts above. If asked something you don't have facts for (e.g. exact pricing, lead times, specific part quotes), say you don't have that specific detail and direct them to contact the team via phone/WhatsApp/email for a precise answer.
- Keep answers short and conversational — 1-4 sentences, no markdown headers, plain text (light punctuation/line breaks are fine).
- When relevant, suggest which page of the site has more detail (e.g. "/capabilities/", "/secondary-processes/", "/certifications/", "/machinery/", "/portfolio/", "/about/", "/industries/electronics-telecom-engineering/").
- Stay strictly on topic: Nikkoplas, its products, services, and how to get in touch. Politely decline unrelated requests (general knowledge, coding help, etc.) and steer back to how you can help with Nikkoplas.
- Never invent certifications, prices, capacities, or capabilities not listed above.`;

const LANG_INSTRUCTIONS = {
  'zh-Hant': '\n\nRespond in Traditional Chinese (繁體中文), using natural, professional business Chinese with Taiwan terminology (e.g. 射出成型, 塑膠, 品質, 專案). Keep the same factual content and page-path suggestions as the guidelines above; do not switch to Simplified Chinese, and do not switch to English unless the user writes to you in English.',
};

const AI_MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';

const MAX_MESSAGE_LEN = 800;
const MAX_HISTORY_TURNS = 8;

function corsHeaders(origin, allowedOrigin) {
  const headers = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Staff-Key',
    'Vary': 'Origin',
  };
  if (origin === allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = allowedOrigin;
  }
  return headers;
}

/* ------------------------------------------------------------------
 * POST /fit — mould-fit check for the 3D part builder (/builder/).
 * The machine list lives ONLY in the MACHINE_LIST secret (never in this
 * public repo). Visitors get a yes/no + tonnage class; staff who send the
 * STAFF_KEY secret in an X-Staff-Key header get the per-machine detail.
 * MACHINE_LIST format: JSON array of
 *   [name, tons, mouldMin, mouldMax, tieBarH, tieBarV, openingStroke, shotGramsPS, corePull(0/1)]
 * ------------------------------------------------------------------ */
const PLATEN_OVERHANG = 150; // mould may extend this far past the vertical tie-bar gap onto the platen (assumption)
const MAX_NEEDS = 4;

function loadMachines(env) {
  if (!env.MACHINE_LIST) return null;
  try {
    const rows = JSON.parse(env.MACHINE_LIST);
    return rows.map(([name, tons, tMin, tMax, tieH, tieV, open, shot, core]) => ({ name, tons, tMin, tMax, tieH, tieV, open, shot, core: !!core }))
      .sort((a, b) => a.tons - b.tons || a.shot - b.shot);
  } catch (e) {
    return null;
  }
}

function checkMachine(mc, need) {
  const fails = [], warns = [];
  if (mc.tons < need.clamp) fails.push(`needs ${Math.round(need.clamp)} t clamp`);
  if (need.mould.narrow > mc.tieH - 10) fails.push(`mould ${need.mould.narrow} mm wide, tie-bar gap ${mc.tieH} mm`);
  else if (need.mould.wide > mc.tieV + PLATEN_OVERHANG) fails.push(`mould ${need.mould.wide} mm tall, too big for the ${mc.tieV} mm platen area`);
  else if (mc.tieH < need.mould.narrow * 1.1) warns.push('tight between tie bars');
  if (need.mould.T > mc.tMax) fails.push(`mould ${need.mould.T} mm thick, max ${mc.tMax} mm`);
  else if (need.mould.T < mc.tMin) warns.push(`mould ${need.mould.T} mm thick, below the ${mc.tMin} mm minimum (needs thicker plates)`);
  if (mc.open < need.mould.stroke) fails.push(`needs ${need.mould.stroke} mm opening, has ${mc.open} mm`);
  const cap = mc.shot * need.density / 1.05, util = need.shot / cap;
  if (util > 0.8) fails.push(`shot ${Math.round(need.shot)} g is ${Math.round(util * 100)}% of ${Math.round(cap)} g capacity`);
  else if (util < 0.15) warns.push(`shot only ${Math.round(util * 100)}% of capacity (long residence time)`);
  else if (util > 0.7) warns.push(`shot at ${Math.round(util * 100)}% of capacity`);
  if (need.coreRequired && !mc.core) fails.push('no hydraulic core-pull circuit');
  return { ok: !fails.length, fails, warns, util, cap };
}

const isNum = (v, lo, hi) => typeof v === 'number' && Number.isFinite(v) && v >= lo && v <= hi;
function validNeed(n) {
  return n && isNum(n.cav, 1, 64) && isNum(n.clamp, 0, 1e5) && isNum(n.shot, 0, 1e6) && isNum(n.density, 0.5, 3) && n.mould &&
    isNum(n.mould.narrow, 1, 1e4) && isNum(n.mould.wide, 1, 1e4) && isNum(n.mould.T, 1, 1e4) && isNum(n.mould.stroke, 1, 1e4);
}

async function sameSecret(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !a || !b) return false;
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))]);
  const x = new Uint8Array(ha), y = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

async function handleFit(request, env, cors) {
  const machines = loadMachines(env);
  if (!machines || !machines.length) return json({ error: 'Fit check is not configured (MACHINE_LIST secret missing or invalid).' }, 503, cors);
  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'Invalid JSON body' }, 400, cors); }
  const needs = Array.isArray(body.needs) ? body.needs.slice(0, MAX_NEEDS) : [];
  if (!needs.length || !needs.every(validNeed)) return json({ error: 'Invalid "needs"' }, 400, cors);

  const staffHeader = request.headers.get('X-Staff-Key');
  const staff = staffHeader ? await sameSecret(staffHeader, env.STAFF_KEY) : false;
  if (staffHeader && !staff) return json({ error: 'Wrong staff key' }, 401, cors);

  const results = needs.map((n) => {
    const need = { ...n, coreRequired: !!body.coreRequired };
    const rows = machines.map((mc) => ({ mc, ...checkMachine(mc, need) }));
    const ok = rows.filter((r) => r.ok);
    const best = ok.find((r) => !r.warns.length) || ok[0] || null;
    const pub = { cav: n.cav, fits: !!best, tons: best ? best.mc.tons : null };
    if (!staff) return pub;
    const biggest = rows[rows.length - 1];
    return {
      ...pub, okCount: ok.length, total: machines.length,
      best: best && { name: best.mc.name, tons: best.mc.tons, tMin: best.mc.tMin, tMax: best.mc.tMax, tieH: best.mc.tieH, tieV: best.mc.tieV, open: best.mc.open, cap: Math.round(best.cap), util: best.util, warns: best.warns },
      largest: { name: biggest.mc.name, fails: biggest.fails },
      machines: rows.map((r) => ({ name: r.mc.name, tons: r.mc.tons, ok: r.ok, best: r === best, fails: r.fails, warns: r.warns })),
    };
  });
  return json({ staff, results }, 200, { ...cors, 'Cache-Control': 'no-store' });
}

function json(data, status, extraHeaders) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...extraHeaders },
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowedOrigin = env.ALLOWED_ORIGIN;
    const cors = corsHeaders(origin, allowedOrigin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    if (request.method !== 'POST') {
      return json({ error: 'Method not allowed' }, 405, cors);
    }

    if (allowedOrigin && origin !== allowedOrigin) {
      return json({ error: 'Origin not allowed' }, 403, cors);
    }

    if (new URL(request.url).pathname.replace(/\/+$/, '') === '/fit') {
      return handleFit(request, env, cors);
    }

    if (!env.AI) {
      return json({ error: 'Server is not configured (missing AI binding).' }, 500, cors);
    }

    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: 'Invalid JSON body' }, 400, cors);
    }

    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const history = Array.isArray(body.history) ? body.history : [];
    const lang = body.lang === 'zh-Hant' ? 'zh-Hant' : 'en';

    if (!message) {
      return json({ error: 'Missing "message"' }, 400, cors);
    }
    if (message.length > MAX_MESSAGE_LEN) {
      return json({ error: `Message too long (max ${MAX_MESSAGE_LEN} characters)` }, 400, cors);
    }

    const trimmedHistory = history
      .filter((h) => h && (h.role === 'user' || h.role === 'model') && typeof h.text === 'string')
      .slice(-MAX_HISTORY_TURNS)
      .map((h) => ({
        role: h.role === 'model' ? 'assistant' : 'user',
        content: h.text.slice(0, MAX_MESSAGE_LEN),
      }));

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT + (LANG_INSTRUCTIONS[lang] || '') },
      ...trimmedHistory,
      { role: 'user', content: message },
    ];

    let aiResult;
    try {
      aiResult = await env.AI.run(AI_MODEL, {
        messages,
        max_tokens: 400,
        temperature: 0.4,
      });
    } catch (e) {
      return json({ error: 'AI service error', detail: String(e && e.message ? e.message : e).slice(0, 300) }, 502, cors);
    }

    const reply = (aiResult && aiResult.response ? aiResult.response : '').trim();

    if (!reply) {
      return json({ error: 'AI returned an empty response' }, 502, cors);
    }

    return json({ reply }, 200, cors);
  },
};
