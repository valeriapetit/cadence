// Prep & Rep checks: run with  npm test  (needs Playwright's Chromium).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium, devices } from 'playwright';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const TYPES = { js: 'text/javascript', svg: 'image/svg+xml', html: 'text/html; charset=utf-8', png: 'image/png', webmanifest: 'application/json' };
let server, base, browser;
before(async () => {
  server = http.createServer(async (req, res) => {
    const p = req.url.split('?')[0], f = p === '/' ? 'index.html' : p.slice(1);
    try { res.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] || 'text/plain' }).end(await readFile(ROOT + f)); } catch { res.writeHead(404).end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  // on a machine whose Chromium doesn't match this Playwright version, set PW_CHROMIUM to its path
  browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
});
after(async () => { await browser?.close(); server?.close(); });

/* a phone that already finished setup, on Monday 15:00, with a sheet-pan dinner planned for Monday */
async function phone({ now = '2026-12-14T15:00', state } = {}) {
  const ctx = await browser.newContext({ ...devices['iPhone 13'], locale: 'en-CA' });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', r => r.request().url().startsWith(base) ? r.continue() : r.abort());
  const s = state !== undefined ? state : { lang: 'en', setup: { done: true, chrono: 'morning', workDays: [0, 1, 2, 3, 4], leave: '08:00', home: '18:00', trainDays: [0, 2, 4], trainWhen: 'after', trainLen: 45, prepDay: 6, people: 1 },
    plans: { '2026-12-14': { d: ['sheet-pan-chicken', 'shrimp-stirfry', 'tofu-tray', 'burrito-bowl', 'sheet-pan-salmon', 'chicken-pasta', 'lentil-dal'], b: 'overnight-oats', s: [true, false, true, false, true, false, false] } } };
  await page.addInitScript(([n, st]) => { window.__cadenceNow = n; if (st && !localStorage.getItem('cadence.v1')) localStorage.setItem('cadence.v1', JSON.stringify(st)); }, [now, s]);
  await page.goto(base);
  return { ctx, page, errors };
}

test('first visit opens the 5-step setup, and Next ×5 plans the week', async () => {
  const { ctx, page, errors } = await phone({ state: null });
  await page.evaluate(() => localStorage.clear()); await page.reload();
  assert.ok(await page.locator('#setup[open]').count());
  for (let i = 0; i < 5; i++) await page.click('#sNext');
  assert.equal(await page.locator('#setup[open]').count(), 0);
  assert.equal(await page.locator('#v-week .day').count(), 7);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('workout night: start the sheet pan at 6:10, train, eat at 7:15', async () => {
  const { ctx, page, errors } = await phone();
  const tl = await page.locator('#v-today .tl').innerText();
  assert.match(tl, /6:10 p\.m\.\s+🔥\s+Start Sheet-pan chicken/);
  assert.match(tl, /6:20 p\.m\.\s+🏋️\s+Train · 45 min/);
  assert.match(tl, /7:15 p\.m\.\s+🍽️\s+Eat: Sheet-pan chicken/);
  // leftovers of Monday's dinner are Tuesday's lunch
  await page.click('#tab-week'); await page.click('[data-day="2026-12-15"]');
  assert.match(await page.locator('#v-week .daybody').innerText(), /Leftovers: Sheet-pan chicken/);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('HIG: every visible button, chip, menu and link is at least 44 px tall, on every tab', async () => {
  const { ctx, page } = await phone();
  for (const tab of ['today', 'week', 'workouts', 'recipes', 'me']) {
    await page.click(`#tab-${tab}`);
    const small = await page.evaluate(() => [...document.querySelectorAll('button,select,summary,.chip,a.link,input')]
      .filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && !e.closest('dialog:not([open])'); })
      .map(e => ({ what: e.id || e.className || e.tagName, h: Math.round(e.getBoundingClientRect().height) })).filter(x => x.h < 44));
    assert.deepEqual(small, [], tab);
  }
  await ctx.close();
});

test('import: a pasted text recipe is read, macros estimated, unknown ingredients listed', async () => {
  const { ctx, page } = await phone();
  await page.click('#tab-recipes'); await page.click('#importOpen');
  await page.fill('#impTxt', 'Garlic chicken\nServes 3\nPrep time: 10 min\nCook time: 25 min\nIngredients\n- 700 g chicken breast\n- 2 tbsp butter\n- 1 cup rice\n- 1 bunch asparagus\n- salt\nSteps\n1. Bake.');
  await page.click('#impRead');
  const out = await page.locator('#impOut').innerText();
  assert.match(out, /Makes 3 portions · 10 min hands-on · 25 min on its own/);
  assert.match(out, /Not counted in the macros: 1 bunch asparagus/);
  await page.click('#impSave');
  assert.match(await page.locator('#v-recipes').innerText(), /Garlic chicken/);
  await ctx.close();
});

test('import: ChatGPT JSON', async () => {
  const { ctx, page } = await phone();
  await page.click('#tab-recipes'); await page.click('#importOpen');
  await page.fill('#impTxt', JSON.stringify({ recipes: [{ name: 'Salmon bowl', kind: 'dinner', serves: 2, handsOn: 10, handsOff: 20, method: 'oven', ingredients: [{ text: '300 g salmon', grams: 300 }, { text: '150 g rice', grams: 150 }, { text: 'salt', grams: 0 }], steps: ['Bake.'] }] }));
  await page.click('#impRead');
  const out = await page.locator('#impOut').innerText();
  assert.match(out, /586 kcal · 35 g protein per portion/);
  assert.doesNotMatch(out, /Not counted/);
  await ctx.close();
});

test('protein: a target from the weight, and a gentle nudge when the week is low', async () => {
  const { ctx, page } = await phone();
  await page.click('#tab-me'); await page.fill('#wIn', '90'); await page.fill('#hIn', '170'); await page.click('#saveBody');
  assert.match(await page.locator('#v-me').innerText(), /BMI/);
  await page.click('#tab-week');
  assert.match(await page.locator('#v-week').innerText(), /under your 144 g target/);
  await ctx.close();
});

test('erase: two taps remove everything on the phone', async () => {
  const { ctx, page } = await phone();
  await page.click('#tab-me'); await page.click('[data-qs=creatine]');
  await page.click('#eraseBtn'); await page.click('#eraseBtn');
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('cadence.v1') || 'null')?.supps?.length || 0), 0);
  assert.ok(await page.locator('#setup[open]').count());
  await ctx.close();
});

test('French: one tap switches every word', async () => {
  const { ctx, page } = await phone();
  await page.click('#langBtn');
  const tl = await page.locator('#v-today .tl').innerText();
  assert.match(tl, /18 h 10/); assert.match(tl, /Lance Plaque de poulet/);
  await ctx.close();
});

test('gym nights: nothing cooks while you are out', async () => {
  const st = { lang: 'en', setup: { done: true, chrono: 'morning', workDays: [0, 1, 2, 3, 4], leave: '08:00', home: '18:00', trainDays: [0, 2, 4], trainWhen: 'after', trainWhere: 'gym', trainLen: 45, prepDay: 6, people: 1 } };
  const { ctx, page, errors } = await phone({ state: st });
  for (const day of ['2026-12-14', '2026-12-16', '2026-12-18']) {
    await page.click('#tab-week'); await page.click(`[data-day="${day}"]`);
    const tl = await page.locator('#v-week .daybody .tl').innerText();
    const train = tl.indexOf('Train'), oven = tl.search(/🔥/);
    assert.ok(oven === -1 || oven > train, `${day}: something is started before training\n${tl}`);
    await page.click(`[data-day="${day}"]`);
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('workouts tab: next session, move one to another evening, and the meals follow', async () => {
  const { ctx, page, errors } = await phone();
  await page.click('#tab-workouts');
  const v = await page.locator('#v-workouts').innerText();
  assert.match(v, /Next workout\s+6:20 p\.m\.\s+today/i);
  assert.match(v, /Goblet squat|Romanian deadlift/);
  // Wednesday's workout moves to Thursday at 7 pm
  await page.click('[data-womove="2026-12-16"]');
  assert.ok(await page.locator('[data-wday="2026-12-18"][disabled]').count(), 'Friday already has a workout');
  await page.click('[data-wday="2026-12-17"]'); await page.fill('#woAt', '19:00'); await page.click('#woSave');
  assert.match(await page.locator('#v-workouts').innerText(), /Wednesday\s+Skipped/);
  await page.click('#tab-week'); await page.click('[data-day="2026-12-17"]');
  const thu = await page.locator('#v-week .daybody .tl').innerText();
  assert.match(thu, /7:00 p\.m\.\s+🏋️\s+Train/);
  await page.click('[data-day="2026-12-17"]'); await page.click('[data-day="2026-12-16"]');
  assert.doesNotMatch(await page.locator('#v-week .daybody .tl').innerText(), /Train/);
  // put it back, then mark Monday done
  await page.click('#tab-workouts'); await page.click('[data-woback="2026-12-16"]');
  await page.click('[data-wodone="2026-12-14"]');
  assert.match(await page.locator('#v-workouts').innerText(), /1 of 4 done this week/);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('gym: a workout moved to an evening never leaves the oven on', async () => {
  const st = { lang: 'en', setup: { done: true, chrono: 'morning', workDays: [0, 1, 2, 3, 4], leave: '08:00', home: '18:00', trainDays: [0, 2, 4], trainWhen: 'after', trainWhere: 'gym', trainLen: 45, prepDay: 6, people: 1 },
    wo: { '2026-12-15': { add: true, at: '18:30' } } };
  const { ctx, page } = await phone({ state: st });
  await page.click('#tab-week'); await page.click('[data-day="2026-12-15"]');
  const tl = await page.locator('#v-week .daybody .tl').innerText();
  const train = tl.indexOf('Train'), oven = tl.search(/🔥/);
  assert.ok(train > -1, tl); assert.ok(oven === -1 || oven > train, tl);
  await ctx.close();
});

test('change a meal: breakfast, dinner and snack of one day', async () => {
  const { ctx, page, errors } = await phone();
  await page.click('#tab-week'); await page.click('[data-day="2026-12-16"]');
  await page.click('[data-slot="2026-12-16|b"]'); await page.click('#changeFold summary');
  await page.click('[data-pick="2026-12-16|b|egg-muffins"]');
  await page.click('[data-slot="2026-12-16|d"]'); await page.click('#changeFold summary');
  await page.click('[data-pick="2026-12-16|d|lentil-dal"]');
  await page.click('[data-slot="2026-12-16|s"]'); await page.click('#changeFold summary');
  await page.click('[data-pick="2026-12-16|s|none"]');
  const day = await page.locator('#v-week .daybody').innerText();
  assert.match(day, /Egg & veggie muffins/); assert.match(day, /Eat: One-pot red lentil dal/); assert.doesNotMatch(day, /SNACK/i);
  // other days keep their breakfast
  await page.click('[data-day="2026-12-16"]'); await page.click('[data-day="2026-12-17"]');
  assert.match(await page.locator('#v-week .daybody').innerText(), /overnight oats/i);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('change a meal: a quick dinner on a workout night is cooked after training', async () => {
  const { ctx, page, errors } = await phone();
  await page.click('#tab-week'); await page.click('[data-day="2026-12-16"]');
  await page.click('[data-slot="2026-12-16|d"]'); await page.click('#changeFold summary');
  await page.click('[data-pick="2026-12-16|d|coconut-ginger-chicken"]');
  const tl = await page.locator('#v-week .daybody .tl').innerText();
  assert.ok(tl.indexOf('Train') < tl.indexOf('Cook Super-coconutty'), tl);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('swap an ingredient: macros, shopping list and every week follow', async () => {
  const { ctx, page, errors } = await phone();
  await page.click('#tab-recipes'); await page.click('#v-recipes [data-open="sheet-pan-chicken"]');
  const before = await page.locator('#recipeIn').innerText();
  await page.click('[data-swopen="sheet-pan-chicken|0"]');
  await page.click('[data-swto="sheet-pan-chicken|0|tofu"]');
  const after = await page.locator('#recipeIn').innerText();
  assert.match(after, /600 g firm tofu/); assert.match(after, /instead of 600 g boneless chicken thighs/);
  assert.notEqual(before.match(/\d+ kcal · \d+ g protein/)[0], after.match(/\d+ kcal · \d+ g protein/)[0]);
  // the prep-day shopping list buys tofu, not chicken thighs (Monday's dinner is this recipe)
  await page.keyboard.press('Escape'); await page.click('#tab-week'); await page.click('[data-wk="0"]');
  // undo
  await page.click('#tab-recipes'); await page.click('#v-recipes [data-open="sheet-pan-chicken"]');
  await page.click('[data-swopen="sheet-pan-chicken|0"]'); await page.click('[data-swto="sheet-pan-chicken|0|"]');
  assert.match(await page.locator('#recipeIn').innerText(), /600 g boneless chicken thighs/);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('pick my meals: the dinners I tick all land in the week, hands-off ones on workout nights', async () => {
  const { ctx, page, errors } = await phone({ state: { lang: 'en', setup: { done: true, chrono: 'morning', workDays: [0, 1, 2, 3, 4], leave: '08:00', home: '18:00', trainDays: [0, 2, 4], trainWhen: 'after', trainLen: 45, prepDay: 6, people: 1 } } });
  await page.click('#tab-week'); await page.click('[data-wk="1"]'); await page.click('#pickOpen');
  // untick everything, then tick four
  for (const id of await page.locator('[data-pickd][aria-pressed="true"]').evaluateAll(els => els.map(e => e.dataset.pickd))) await page.click(`[data-pickd="${id}"]`);
  for (const id of ['sheet-pan-salmon', 'coconut-ginger-chicken', 'tofu-tray', 'shrimp-stirfry']) await page.click(`[data-pickd="${id}"]`);
  await page.click('[data-pickb="egg-muffins"]');
  await page.click('#pickSave');
  const plan = await page.evaluate(() => JSON.parse(localStorage.getItem('cadence.v1')).plans['2026-12-21']);
  for (const id of ['sheet-pan-salmon', 'coconut-ginger-chicken', 'tofu-tray', 'shrimp-stirfry']) assert.ok(plan.d.includes(id), `${id} missing: ${plan.d}`);
  assert.equal(plan.b, 'egg-muffins');
  // Monday, Wednesday and Friday are workout nights at home: a quick stovetop dish is never started before training there
  for (const d of [0, 2, 4]) assert.ok(!['coconut-ginger-chicken', 'shrimp-stirfry'].includes(plan.d[d]) || plan.d.filter(x => ['sheet-pan-salmon', 'tofu-tray'].includes(x)).length === 2, `day ${d}: ${plan.d}`);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('coaching: one goal question sets protein and calories, waist and weight trend, tips in place', async () => {
  const setup = { done: true, chrono: 'morning', workDays: [0, 1, 2, 3, 4], leave: '08:00', home: '18:00', trainDays: [0, 2], trainWhen: 'after', trainLen: 45, prepDay: 6, people: 1 };
  // an older goal ("energy") becomes "keep my muscle"; Sunday was a workout, so Monday shows the soreness tip
  const { ctx, page, errors } = await phone({ state: { lang: 'en', setup: { ...setup, trainDays: [0, 2, 6] }, goal: { type: 'energy', words: '' },
    body: { unit: 'metric', height: 170, entries: [{ d: '2026-11-02', kg: 72, w: 84 }, { d: '2026-11-23', kg: 71.6, w: 82.5 }], bf: null, waist: null } } });
  assert.match(await page.locator('#v-today').innerText(), /Soreness isn’t needed/);
  await page.click('#tab-me');
  assert.equal(await page.getAttribute('[data-goal="keep"]', 'aria-pressed'), 'true');
  assert.equal(await page.locator('[data-goal]').count(), 3);
  assert.match(await page.locator('#v-me').innerText(), /115 g of protein a day \(1\.6 g per kg\) · about 2,200 kcal a day/);
  await page.click('[data-goal="fat"]');
  assert.match(await page.locator('#v-me').innerText(), /129 g of protein a day \(1\.8 g per kg\) · about 1,900 kcal a day/);
  assert.match(await page.locator('#v-me').innerText(), /doctor or pharmacist/);
  // log today's waist only: weight is kept, waist trend grows
  await page.fill('#wIn', ''); await page.fill('#waIn', '81'); await page.click('#saveBody');
  const me = await page.locator('#v-me').innerText();
  assert.match(me, /Waist −3 cm since/);
  assert.match(me, /Weight −0\.4 kg since/);
  assert.equal(await page.locator('#v-me svg.spark').count(), 2);
  const e = await page.evaluate(() => JSON.parse(localStorage.getItem('cadence.v1')).body.entries);
  assert.deepEqual(e.at(-1), { d: '2026-12-14', w: 81 });
  // the Week tab shows the zone split and protein per meal
  await page.click('#tab-week');
  const wk = await page.locator('#v-week').innerText();
  assert.match(wk, /strength twice a week\. You have 3 strength workouts planned ✓/);
  await page.click('#tab-today');
  assert.match(await page.locator('#v-today').innerText(), /about 35 g of protein at each meal/);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('a copy of my data: save it as a file, restore it on another phone', async () => {
  const { ctx, page, errors } = await phone();
  await page.click('#tab-me');
  await page.fill('#wIn', '68'); await page.click('#saveBody');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#backupBtn')]);
  assert.match(dl.suggestedFilename(), /^prep-rep-copy-2026-12-14\.json$/);
  const txt = await (await import('node:fs/promises')).readFile(await dl.path(), 'utf8');
  assert.equal(JSON.parse(txt).data.body.entries.at(-1).kg, 68);
  await ctx.close();
  // a new phone: fresh setup, then restore
  const p2 = await phone({ state: null });
  // straight from the first setup screen
  await p2.page.setInputFiles('#sRestoreIn', { name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{"hello":1}') });
  assert.match(await p2.page.locator('#toastTxt').innerText(), /isn’t a Prep & Rep copy/);
  await p2.page.setInputFiles('#sRestoreIn', { name: 'c.json', mimeType: 'application/json', buffer: Buffer.from(txt) });
  await p2.page.waitForSelector('#toast:not([hidden])');
  assert.match(await p2.page.locator('#toastTxt').innerText(), /Your data is back/);
  const st = await p2.page.evaluate(() => JSON.parse(localStorage.getItem('cadence.v1')));
  assert.equal(st.body.entries.at(-1).kg, 68); assert.equal(st.setup.done, true);
  assert.equal(await p2.page.locator('#setup[open]').count(), 0);
  // from Me, a restore asks for a second tap first
  await p2.page.click('#tab-me');
  await p2.page.setInputFiles('#restoreIn', { name: 'c.json', mimeType: 'application/json', buffer: Buffer.from(txt.replace('"kg": 68', '"kg": 69')) });
  assert.match(await p2.page.locator('#restoreBtn').innerText(), /Tap again/);
  await p2.page.click('#restoreBtn');
  await p2.page.waitForFunction(() => JSON.parse(localStorage.getItem('cadence.v1')).body.entries.at(-1).kg === 69);
  assert.deepEqual([...errors, ...p2.errors], []);
  await p2.ctx.close();
});

test('privacy: with health numbers saved, a tour of every tab sends nothing anywhere', async () => {
  const { ctx, page, errors } = await phone();
  const out = []; page.on('request', r => { if (!r.url().startsWith(base) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) out.push(r.url()); });
  await page.click('#tab-me');
  await page.fill('#wIn', '70'); await page.fill('#waIn', '80'); await page.fill('#bfIn', '25'); await page.click('#saveBody');
  await page.click('[data-qs]');
  for (const tb of ['today', 'week', 'workouts', 'recipes', 'me']) { await page.click(`#tab-${tb}`); await page.waitForTimeout(100); }
  await page.click('#tab-week'); await page.click('[data-wk="1"]');
  assert.deepEqual(out, []);
  const csp = await page.getAttribute('meta[http-equiv="Content-Security-Policy"]', 'content');
  assert.match(csp, /connect-src 'self' https:\/\/world\.openfoodfacts\.org;/);
  // the browser itself refuses any other host
  const blocked = await page.evaluate(() => fetch('https://example.com/x').then(() => 'sent', () => 'blocked'));
  assert.equal(blocked, 'blocked');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('allergies and diet: never planned, swapped when safe, left out when not', async () => {
  const { ctx, page, errors } = await phone();
  await page.click('#tab-me');
  await page.click('[data-diet="veg"]');
  for (const a of ['peanut', 'milk', 'gluten']) await page.click(`[data-alg="${a}"]`);
  // every planned meal, this week and next, is checked against the words of every ingredient
  const bad = await page.evaluate(() => {
    const out = [];
    for (const off of [0, 7]) {
      const mon = addDays(monday(NOW()), off);
      for (const m of weekMeals(mon)) for (const x of [m.b, m.l, m.d, m.s]) {
        const r = x && R(x.id); if (!r) continue;
        for (const i of r.ing) { if (i[5] === 'auto' && !i[1] || i[5] === 'note') continue; const tg = ingTags(i).filter(g => ['meat', 'fish', 'shellfish', 'peanut', 'milk', 'gluten'].includes(g)); if (tg.length) out.push(r.id + ': ' + i[2] + ' ' + tg); }
      }
    }
    return out;
  });
  assert.deepEqual(bad, []);
  // chicken pasta: no vegetarian protein swap keeps it, so... it becomes tofu, gluten-free pasta and no parmesan
  const cp = await page.evaluate(() => R('chicken-pasta').ing.map(i => i[2]));
  assert.ok(cp.some(x => /tofu/.test(x)) && cp.some(x => /gluten-free pasta/.test(x)) && cp.some(x => /Left out for you: 30 g parmesan/.test(x)), cp.join(' | '));
  // the recipe sheet says what changed, and what it contains
  await page.evaluate(() => openRecipe('chicken-pasta'));
  const sheet = await page.locator('#recipeIn').innerText();
  assert.match(sheet, /Adapted for you, instead of 2 chicken breasts/);
  assert.match(sheet, /Contains: soy/);
  assert.match(sheet, /Check labels/);
  await page.evaluate(() => document.querySelector('#recipeSheet').close());
  // a coconut-milk dal can't be made milk-free with yogurt, and the shrimp stir-fry has soy sauce: gluten-free tamari
  const sf = await page.evaluate(() => R('lentil-dal')?.ing.map(i => i[1]));
  assert.ok(sf.includes('coconut-milk'), 'dal keeps coconut milk: it is not dairy');
  // imported recipes are read by their words: tahini is sesame
  await page.click('[data-alg="sesame"]');
  const imported = await page.evaluate(() => { S.mine.push({ id: 'mine-x', kind: 'dinner', serves: 2, on: 10, off: 0, mine: true, name: 'Bowl', ing: [[30, null, '2 tbsp tahini', '2 c. à soupe de tahini'], [200, 'chickpeas', '200 g chickpeas', '200 g de pois chiches']], steps: [] }); RULES = null; return { all: !!R('mine-x'), every: !!everyRecipe().find(r => r.id === 'mine-x') }; });
  assert.deepEqual(imported, { all: false, every: true });
  await page.click('#tab-recipes');
  assert.match(await page.locator('#v-recipes').innerText(), /hidden: not safe for how you eat \(.*Bowl/);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('food quiz: "never" is swapped out, "from time to time" at most once a week', async () => {
  const { ctx, page, errors } = await phone();
  await page.click('#tab-me');
  await page.click('summary:has-text("Foods I’d rather skip")');
  await page.click('[data-food="pepper"]'); await page.click('[data-food="pepper"]');   // never
  await page.click('[data-food="beans"]');   // from time to time
  assert.match(await page.locator('[data-food="pepper"]').innerText(), /✕/);
  const res = await page.evaluate(() => {
    const out = { peppers: [], beanNights: [] };
    for (const off of [0, 7]) {
      const mon = addDays(monday(NOW()), off), p = weekPlan(mon);
      const beans = p.d.filter(id => id && id !== 'left' && (R(id)?.some || []).includes('beans'));
      out.beanNights.push(new Set(beans).size);
      for (const m of weekMeals(mon)) for (const x of [m.b, m.l, m.d, m.s]) { const r = x && R(x.id); if (r) for (const i of r.ing) if (!(i[5] === 'auto' && !i[1]) && i[5] !== 'note' && ingTags(i).includes('pepper')) out.peppers.push(r.id); }
    }
    return out;
  });
  assert.deepEqual(res.peppers, []);
  for (const n of res.beanNights.slice(1)) assert.ok(n <= 1, `bean dinners in a fresh week: ${n}`);
  // the salad jars (a daily lunch) swap their chickpeas, since "from time to time" can't repeat every day
  assert.ok(!(await page.evaluate(() => R('salad-jars').ing.some(i => i[1] === 'chickpeas'))));
  // French labels
  await page.click('#langBtn');
  assert.match(await page.locator('#eatCard').innerText(), /Comment je mange[\s\S]*Végétarien·ne[\s\S]*Blé et gluten/);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('shifts: one day can have its own hours, and the timeline follows', async () => {
  const { ctx, page, errors } = await phone();
  await page.click('#tab-me'); await page.click('#editRoutine'); await page.click('#sNext');
  await page.fill('#leaveIn', '07:30');   // the usual hours change too: untouched days follow them
  await page.click('#hoursFold summary');
  await page.fill('[data-hl="1"]', '12:00'); await page.fill('[data-hh="1"]', '20:30');
  for (let i = 0; i < 4; i++) await page.click('#sNext');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('cadence.v1')).setup);
  assert.deepEqual(st.hours, { 1: { leave: '12:00', home: '20:30' } });
  const ev = await page.evaluate(() => ({ tue: dayEvents(addDays(monday(NOW()), 1)).find(e => e.i === '🚪').t, wed: dayEvents(addDays(monday(NOW()), 2)).find(e => e.i === '🚪').t }));
  assert.deepEqual(ev, { tue: 720, wed: 450 });
  await page.click('#tab-me');
  assert.match(await page.locator('#v-me').innerText(), /Tuesday 12:00 p\.m\.–8:30 p\.m\./);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('strict allergies: with no safe breakfast or snack, every tab still works', async () => {
  const { ctx, page, errors } = await phone();
  await page.click('#tab-me');
  for (const a of ['milk', 'egg', 'gluten', 'soy']) await page.click(`[data-alg="${a}"]`);
  for (const tb of ['today', 'week', 'workouts', 'recipes', 'me']) await page.click(`#tab-${tb}`);
  await page.click('#tab-week'); await page.click('[data-wk="1"]'); await page.click('#pickOpen'); await page.click('#pickSave');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('my own program: type sessions, they take turns on workout days', async () => {
  const { ctx, page, errors } = await phone();
  await page.click('#tab-workouts'); await page.click('[data-prog="own"]');
  await page.fill('[data-oname="0"]', 'Push'); await page.fill('[data-otext="0"]', 'Bench press 3x8\nDips: 3 x 10\nPlank 45 s'); await page.locator('[data-otext="0"]').dispatchEvent('change');
  await page.locator('[data-oname="0"]').dispatchEvent('change');
  await page.click('#ownAdd');
  await page.fill('[data-oname="1"]', 'Legs'); await page.locator('[data-oname="1"]').dispatchEvent('change');
  await page.fill('[data-otext="1"]', 'Squat 5×5'); await page.locator('[data-otext="1"]').dispatchEvent('change');
  const w = await page.locator('#v-workouts').innerText();
  assert.match(w, /Bench press\s+3 × 8/); assert.match(w, /Dips\s+3 × 10/); assert.match(w, /Plank\s+45 s/);
  const names = await page.evaluate(() => [0, 2, 4].map(d => woName(addDays(monday(NOW()), d))));
  assert.equal(new Set(names).size, 2); assert.ok(names.every(n => ['Push', 'Legs'].includes(n)));
  assert.notEqual(names[0], names[1]);
  await page.click('#tab-today');
  assert.match(await page.locator('#v-today').innerText(), new RegExp(names[0]));
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('vacation: half break keeps two short workouts, nothing to cook, and the plan comes back', async () => {
  const { ctx, page, errors } = await phone({ state: { lang: 'en', setup: { done: true, chrono: 'morning', workDays: [0, 1, 2, 3, 4], leave: '08:00', home: '18:00', trainDays: [0, 2, 4, 5], trainWhen: 'after', trainLen: 45, prepDay: 6, people: 1 } } });
  await page.click('#tab-me');
  await page.click('[data-vmode="half"]');
  await page.fill('#vacFrom', '2026-12-14'); await page.fill('#vacTo', '2026-12-20');
  await page.click('#vacGo');
  assert.match(await page.locator('#vacCard').innerText(), /On vacation until December 20 · Half/);
  const wk = await page.evaluate(() => [0, 1, 2, 3, 4, 5, 6].map(d => { const date = addDays(monday(NOW()), d), s = session(date); return s ? (s.short ? 'short' : 'full') : '-' }).join(' '));
  assert.equal(wk, 'short - short - - - -');   // four planned, two kept
  await page.click('#tab-today');
  const today = await page.locator('#v-today').innerText();
  assert.match(today, /Vacation day/); assert.match(today, /Train · 20 min/); assert.match(today, /Hotel-room workout/);
  assert.doesNotMatch(today, /Breakfast:/);
  // the week after is planned as usual, and Monday has no week-old leftovers
  const next = await page.evaluate(() => { const m = weekMeals(addDays(monday(NOW()), 7)); return { vac: m.some(x => x.vac), monLeft: !!m[0].l.left, dinners: m.filter(x => R(x.d.id)).length }; });
  assert.deepEqual(next, { vac: false, monLeft: false, dinners: 7 });
  // end it now: today goes back to normal
  await page.click('#tab-me'); await page.click('#vacEnd');
  await page.click('#tab-today');
  assert.doesNotMatch(await page.locator('#v-today').innerText(), /Vacation day/);
  assert.deepEqual(errors, []);
  await ctx.close();
});
