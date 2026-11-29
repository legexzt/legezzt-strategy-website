import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(ROOT, 'dist');
const SRC_DIR = path.join(ROOT, 'src');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
};

let totalChecks = 0;
let passedChecks = 0;
const failures = [];

function check(cond, name, detail = '') {
  totalChecks++;
  if (cond) {
    passedChecks++;
    return true;
  }
  const msg = detail ? `${name}: ${detail}` : name;
  failures.push(msg);
  console.error(`  [FAIL] ${msg}`);
  return false;
}

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

async function runStaticChecks() {
  console.log('\n=== 1. BUILD ASSETS & FORBIDDEN-COPY AUDIT ===');

  check(fs.existsSync(path.join(DIST_DIR, 'index.html')), 'dist/index.html exists');

  const distFormulas = fs.readdirSync(path.join(DIST_DIR, 'formulas'));
  const formulaPngs = distFormulas.filter((f) => f.endsWith('.png'));
  const formulaSvgs = distFormulas.filter((f) => f.endsWith('.svg'));
  check(formulaPngs.length === 31, 'dist/formulas has 31 PNGs', `got ${formulaPngs.length}`);
  check(formulaSvgs.length === 0, 'dist/formulas has 0 SVGs', `got ${formulaSvgs.join(', ')}`);

  const distDiagrams = fs.readdirSync(path.join(DIST_DIR, 'diagrams')).filter((f) => f.endsWith('.png'));
  check(distDiagrams.length === 29, 'dist/diagrams has 29 PNGs', `got ${distDiagrams.length}`);

  const distPdfs = fs.readdirSync(path.join(DIST_DIR, 'proof')).filter((f) => f.endsWith('.pdf'));
  check(distPdfs.length === 14, 'dist/proof has 14 PDFs', `got ${distPdfs.length}`);

  const forbiddenPatterns = [
    { label: 'Confirmed Estimate', re: /confirmed estimate/i },
    { label: 'Zero Hallucination Data', re: /zero hallucination/i },
    { label: 'Always expect', re: /always expect/i },
    { label: 'are locks / lock full marks', re: /\bare locks\b|lock full marks/i },
    { label: 'Distinction Territory', re: /distinction territory/i },
    { label: 'Rank & Confirmed', re: /rank\s*&\s*confirmed/i },
    { label: 'Yaad kar liye', re: /yaad kar liye/i },
    { label: 'High-Probability Questions', re: /high-probability questions/i },
    { label: 'ML Profile', re: /\bml profile\b/i },
    { label: 'BEFA LIVE', re: /\bbefa live\b/i },
    { label: 'Page radar', re: /\bpage radar\b/i },
    { label: 'Radar Anchor', re: /\bradar anchor\b/i },
    { label: 'Open Original', re: /\bopen original\b/i },
  ];

  const srcFiles = walkFiles(SRC_DIR).filter((f) => /\.(ts|tsx|css)$/.test(f));
  for (const file of srcFiles) {
    const rel = path.relative(ROOT, file);
    const content = fs.readFileSync(file, 'utf8');
    for (const { label, re } of forbiddenPatterns) {
      check(!re.test(content), `No "${label}" in ${rel}`);
    }
  }

  console.log(`  Checked ${srcFiles.length} source files against ${forbiddenPatterns.length} forbidden copy rules + dist asset inventory.`);

  console.log('\n=== 2. DATA INTEGRITY, SABSE IMPORTANT & ISOLATION AUDIT ===');
  const tmpEntry = path.join(os.tmpdir(), 'verify_audit_data_entry.ts');
  const tmpBundle = path.join(os.tmpdir(), 'verify_audit_data_bundle.mjs');

  fs.writeFileSync(
    tmpEntry,
    `
import fs from 'node:fs';
import { SUBJECTS_CATALOG } from '${ROOT}/src/data/subjectsCatalog';
import { getQuestionsForSubject, getPapersAndRawQuestions, resolveUnifiedAnswer } from '${ROOT}/src/data/subjectBankRegistry';
import { getSabseImportantDeck } from '${ROOT}/src/data/sabseImportant';
import { computeGenericSubjectEstimator } from '${ROOT}/src/data/subjectEstimator';
import { ALL_FORMULAS_MAP } from '${ROOT}/src/data/subjectFormulas';
import { PROOF_PDF_CATALOG } from '${ROOT}/src/data/proofCatalog';
import {
  setProfileStoreAdapter,
  getProfileStoreAdapter,
  loadProfile,
  completeProfileOnboarding,
  disconnectProfileSession,
  resumeProfileSession,
  removeProfile,
  type StudentProfile,
} from '${ROOT}/src/data/profileStore';

const SUBJECTS = ['BEFA', 'OS', 'AI', 'BDS', 'CN'] as const;
const FORBIDDEN_RE = /\\b(confirmed|guarantee|guaranteed|lock|locks|sure\\s*shot|100%|radar)\\b/i;

const report: Array<{ ok: boolean; name: string; detail?: string }> = [];
const assert = (ok: boolean, name: string, detail = '') => report.push({ ok, name, detail });

assert(SUBJECTS_CATALOG.length === 5, 'Catalog has 5 subjects', String(SUBJECTS_CATALOG.length));

for (const code of SUBJECTS) {
  const ana = JSON.parse(fs.readFileSync('${ROOT}/data/' + code + '_analysis.json', 'utf8'));
  const bank = getQuestionsForSubject(code);
  const { papers, rawQuestions } = getPapersAndRawQuestions(code);
  const deck = getSabseImportantDeck(code);

  assert(bank.length > 0, code + ' question bank non-empty', String(bank.length));
  assert(papers.length > 0 && rawQuestions.length > 0, code + ' past papers non-empty');

  const wrongSubject = bank.filter((q) => q.subject !== code);
  assert(wrongSubject.length === 0, code + ' zero cross-subject bank tags', String(wrongSubject.length));
  if (code !== 'BEFA') {
    const leaks = bank.filter((q) => q.question.toLowerCase().includes('inflation') || q.topicId.startsWith('befa-'));
    assert(leaks.length === 0, code + ' zero BEFA leaks', String(leaks.length));
  }

  let seenRandom = false;
  let highOrderOk = true;
  for (const q of bank) {
    if (q.bucket === 'RANDOM') seenRandom = true;
    if (q.bucket === 'HIGH' && seenRandom) { highOrderOk = false; break; }
  }
  assert(highOrderOk, code + ' full bank HIGH-first ordering preserved');

  const top5Names = ana.top5_high.map((t: { topic: string }) => t.topic);
  const extraHigh = ana.topics.filter((t: { tier: string; topic: string }) => t.tier === 'HIGH' && !top5Names.includes(t.topic)).length;
  const expectedDeckLen = ana.top5_high.length + extraHigh;

  assert(deck.top5.length === 5, code + ' Sabse Important top5 === 5', String(deck.top5.length));
  assert(deck.allHighAndTop5.length === expectedDeckLen, code + ' Sabse Important total === top5 + HIGH', deck.allHighAndTop5.length + ' vs ' + expectedDeckLen);
  assert(JSON.stringify(deck.top5.map((i) => i.topic)) === JSON.stringify(top5Names), code + ' Sabse Important top5 order matches JSON');

  for (const item of deck.allHighAndTop5) {
    assert(item.matchedQuestion.subject === code, code + ' Sabse Important answer link subject isolated');
    assert(!FORBIDDEN_RE.test(item.evidenceLabel), code + ' Sabse Important honest evidence wording', item.evidenceLabel);
    const jsonTopic = ana.topics.find((t: { topic: string }) => t.topic === item.topic);
    assert(Boolean(jsonTopic), code + ' topic exists in JSON: ' + item.topic);
    if (jsonTopic) {
      const jy = [...jsonTopic.years].sort((a: number, b: number) => a - b);
      assert(JSON.stringify(item.years) === JSON.stringify(jy), code + ' years match JSON for ' + item.topic);
    }
    const ans = resolveUnifiedAnswer(item.matchedQuestion);
    assert(Boolean(ans && ans.summary && ans.sections.length > 0), code + ' answer resolves for ' + item.topic);
    for (const s of ans.sections) {
      for (const fid of s.formulaIds ?? []) {
        assert(ALL_FORMULAS_MAP.has(fid), code + ' formulaId exists: ' + fid);
      }
    }
  }

  for (const preset of ['HIGH', 'HIGH_MEDIUM', 'ALL'] as const) {
    const est = computeGenericSubjectEstimator(code, preset);
    assert(
      est.minBacktest >= 0 && est.minBacktest <= est.avgBacktest && est.avgBacktest <= est.maxBacktest && est.maxBacktest <= 60,
      code + ' estimator ' + preset + ' bounds valid',
      est.minBacktest + '/' + est.avgBacktest + '/' + est.maxBacktest
    );
  }
}

// Onboarding & Profile store seam checks
const totalQs = SUBJECTS_CATALOG.reduce((s, item) => s + item.bankQuestionCount, 0);
assert(totalQs === 1144, 'Verified bank questions total === 1144', String(totalQs));
assert(PROOF_PDF_CATALOG.length === 14, 'Proof PDFs total === 14', String(PROOF_PDF_CATALOG.length));

const onboardingSrc = fs.readFileSync('${ROOT}/src/components/OnboardingPresentation.tsx', 'utf8');
assert(!/43\\s+papers/i.test(onboardingSrc), 'Onboarding avoids unverified "43 papers" claim');
assert(!FORBIDDEN_RE.test(onboardingSrc), 'Onboarding avoids forbidden guarantee language');

let memProfile: StudentProfile | null = null;
const prevAdapter = getProfileStoreAdapter();
setProfileStoreAdapter({
  load: () => memProfile ? { ...memProfile } : { name: '', onboardingCompleted: false, sessionActive: false, updatedAt: 0 },
  save: (p) => { memProfile = { ...p }; return { ...memProfile }; },
  clear: () => { memProfile = null; },
});
const fresh = loadProfile();
assert(!fresh.onboardingCompleted && !fresh.sessionActive && fresh.name === '', 'ProfileStore starts empty');
const onboarded = completeProfileOnboarding('  Aarav   Sharma  ');
assert(onboarded.name === 'Aarav Sharma' && onboarded.onboardingCompleted && onboarded.sessionActive, 'ProfileStore normalizes and completes onboarding');
const disconnected = disconnectProfileSession();
assert(disconnected.name === 'Aarav Sharma' && disconnected.onboardingCompleted && !disconnected.sessionActive, 'ProfileStore Disconnect preserves saved name and onboarding flag');
const resumed = resumeProfileSession();
assert(resumed.name === 'Aarav Sharma' && resumed.sessionActive, 'ProfileStore Resume restores active session with saved name');
const removed = removeProfile();
assert(removed.name === '' && !removed.onboardingCompleted && !removed.sessionActive, 'ProfileStore Remove deletes name and resets onboarding');
setProfileStoreAdapter(prevAdapter);

console.log(JSON.stringify(report));
`
  );

  esbuild.buildSync({
    entryPoints: [tmpEntry],
    outfile: tmpBundle,
    bundle: true,
    platform: 'node',
    format: 'esm',
    alias: { '@data': path.join(ROOT, 'data') },
  });

  const rawOut = await new Promise((resolve, reject) => {
    const p = spawn(process.execPath, [tmpBundle], { stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    let err = '';
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (err += d));
    p.on('close', (code) => {
      if (code !== 0) reject(new Error(err || `exit ${code}`));
      else resolve(out);
    });
  });

  fs.rmSync(tmpEntry, { force: true });
  fs.rmSync(tmpBundle, { force: true });

  const checks = JSON.parse(rawOut.trim());
  for (const c of checks) {
    check(c.ok, c.name, c.detail);
  }
  console.log(`  Verified ${checks.length} static data & source-integrity assertions.`);
}

function startStaticServer() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      let filePath = path.join(DIST_DIR, urlPath === '/' ? 'index.html' : decodeURIComponent(urlPath));
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(DIST_DIR, 'index.html');
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      resolve({ server: srv, port: addr.port });
    });
  });
}

async function getFreePort() {
  return new Promise((resolve) => {
    const s = http.createServer();
    s.listen(0, '127.0.0.1', () => {
      const p = s.address().port;
      s.close(() => resolve(p));
    });
  });
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.consoleErrors = [];
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        this.consoleErrors.push(msg.params.exceptionDetails?.text || 'Runtime exception');
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        const text = (msg.params.args || []).map((a) => a.value || a.description || '').join(' ');
        if (!text.includes('fonts.googleapis.com')) {
          this.consoleErrors.push(`console.error: ${text}`);
        }
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`CDP timeout on ${method}`));
        }
      }, 15000);
      this.pending.set(id, {
        resolve: (v) => {
          clearTimeout(timer);
          resolve(v);
        },
        reject: (e) => {
          clearTimeout(timer);
          reject(e);
        },
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async evalJs(expr) {
    const res = await this.send('Runtime.evaluate', {
      expression: expr,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`JS Error: ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result?.value;
  }
  close() {
    this.ws.close();
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function runBrowserAudit() {
  console.log('\n=== 3. LIVE HEADLESS CHROME AUDIT MATRIX ===');
  const { server, port } = await startStaticServer();
  const cdpPort = await getFreePort();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verify_audit_chrome_'));

  const env = { ...process.env };
  delete env.DBUS_SESSION_BUS_ADDRESS;

  const chrome = spawn(
    '/usr/bin/google-chrome',
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--no-first-run',
      '--remote-allow-origins=*',
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${userDataDir}`,
      `http://127.0.0.1:${port}/#/`,
    ],
    { stdio: 'ignore', env }
  );

  try {
    let wsUrl = null;
    for (let i = 0; i < 40; i++) {
      try {
        const list = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
        const pg = list.find((p) => p.type === 'page' && p.url?.includes('127.0.0.1'));
        if (pg) {
          wsUrl = pg.webSocketDebuggerUrl;
          break;
        }
      } catch {}
      await sleep(200);
    }
    if (!wsUrl) throw new Error('Chrome CDP target did not start');

    const cdp = new CdpClient(wsUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('DOM.enable');
    await cdp.send('Emulation.setFocusEmulationEnabled', { enabled: true });
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    // A. First-visit Onboarding presentation + Next/Next/Submit + persistence across reload
    await sleep(500);
    const slide1 = JSON.parse(
      await cdp.evalJs(`JSON.stringify({
        h1Count: document.querySelectorAll('h1').length,
        counter: document.querySelector('.onboarding-step-counter')?.textContent?.trim(),
        text: document.querySelector('.onboarding-frame')?.textContent,
        noEntranceYet: !document.querySelector('.entrance-frame'),
      })`)
    );
    check(slide1.h1Count === 1 && slide1.noEntranceYet, 'First entry shows Onboarding presentation before main site', JSON.stringify(slide1));
    check(slide1.counter === 'Slide 1 of 5', 'Onboarding starts on Slide 1 of 5', slide1.counter);
    check(
      slide1.text?.includes('3 Years') &&
        slide1.text?.includes('2023, 2024, 2025') &&
        slide1.text?.includes('32 Papers') &&
        slide1.text?.includes('5 Subjects') &&
        slide1.text?.includes('1,144 Questions') &&
        !slide1.text?.includes('43 Papers'),
      'Slide 1 displays verified archive numbers without fabricated 43 papers',
      (slide1.text || '').replace(/\s+/g, ' ').slice(0, 260)
    );

    // Advance slides 1 -> 2 -> 3 -> 4 -> 5 via Next button
    for (let step = 2; step <= 5; step++) {
      await cdp.evalJs(`document.querySelector('.onboarding-nav-btn--primary')?.click(); true;`);
      await sleep(220);
      const curCounter = await cdp.evalJs(`document.querySelector('.onboarding-step-counter')?.textContent?.trim()`);
      check(curCounter === `Slide ${step} of 5`, `Onboarding Next advances to Slide ${step} of 5`, curCounter);
    }

    // Slide 3 honest evidence check (via Prev Prev -> Back -> Forward, or read DOM on Slide 3 before advancing — verify Slide 2 & Slide 3 text inside track)
    const slidesBodyText = await cdp.evalJs(`document.querySelector('.onboarding-track')?.textContent || ''`);
    check(
      slidesBodyText.includes('14 Original PDFs') &&
        slidesBodyText.includes('Appeared in') &&
        !/\\b(confirmed|guaranteed|sure\\s*shot|lock)\\b/i.test(slidesBodyText),
      'Onboarding Slides 2-3 show 14 PDFs and honest frequency evidence'
    );

    // Fill optional display name on Slide 5 and click Submit
    await cdp.evalJs(`(() => {
      const inp = document.querySelector('#onboarding-name-input');
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(inp, 'AuditStudent');
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      document.querySelector('.onboarding-submit-btn').click();
      return true;
    })()`);
    await sleep(450);

    // Reload browser page and verify user skips onboarding & keeps name automatically
    await cdp.send('Page.reload', { ignoreCache: false });
    await sleep(650);
    const afterReloadSignedIn = JSON.parse(
      await cdp.evalJs(`JSON.stringify({
        hasOnboarding: Boolean(document.querySelector('.onboarding-frame')),
        hash: location.hash,
        profileText: document.querySelector('.profile-menu-trigger-name')?.textContent?.trim(),
        stored: JSON.parse(localStorage.getItem('legezt.profile.v1') || 'null'),
      })`)
    );
    check(
      !afterReloadSignedIn.hasOnboarding &&
        afterReloadSignedIn.hash === '#/subjects' &&
        afterReloadSignedIn.profileText === 'AuditStudent' &&
        afterReloadSignedIn.stored?.onboardingCompleted === true &&
        afterReloadSignedIn.stored?.sessionActive === true,
      'Reload opens straight into workspace with saved name (never replays onboarding)',
      JSON.stringify(afterReloadSignedIn)
    );

    // B. Subjects grid/list + full names + persistence across reload
    const subjState = JSON.parse(
      await cdp.evalJs(`JSON.stringify({
        hash: location.hash,
        title: document.title,
        h1: document.querySelector('h1')?.textContent?.trim(),
        cards: Array.from(document.querySelectorAll('.subject-cover-card h2')).map(h => h.textContent?.trim()),
        sidebarText: document.querySelector('.shell-sidebar')?.textContent,
      })`)
    );
    check(subjState.hash === '#/subjects', 'Entrance navigates to #/subjects', subjState.hash);
    check(subjState.h1 === 'Subjects', 'Subjects H1 is "Subjects"', subjState.h1);
    check(subjState.title.includes('Subjects | Legezt Strategy'), 'Subjects document.title', subjState.title);
    check(
      subjState.cards.includes('Business Economics and Financial Analysis') &&
        subjState.cards.includes('Operating Systems') &&
        subjState.cards.includes('Artificial Intelligence') &&
        subjState.cards.includes('Basics of Data Science') &&
        subjState.cards.includes('Computer Networks'),
      'All 5 full subject titles on Subjects view',
      JSON.stringify(subjState.cards)
    );
    check(subjState.sidebarText?.includes('AuditStudent'), 'Display name persisted in sidebar');

    // Toggle List view / Grid view
    await cdp.evalJs(`Array.from(document.querySelectorAll('[aria-label="Subject layout"] button')).find(b => b.textContent?.includes('List view')).click(); true;`);
    await sleep(150);
    const listPressed = await cdp.evalJs(`Array.from(document.querySelectorAll('[aria-label="Subject layout"] button')).find(b => b.textContent?.includes('List view'))?.getAttribute('aria-pressed')`);
    check(listPressed === 'true', 'Subjects List view aria-pressed=true');

    // C. All 5 subjects: Dashboard TOP placement + Question Bank first-block + Past papers + Revision + Study plan + Progress
    const expectedAll = { BEFA: 24, OS: 33, AI: 16, BDS: 19, CN: 5 };
    const expectedFullNames = {
      BEFA: 'Business Economics and Financial Analysis',
      OS: 'Operating Systems',
      AI: 'Artificial Intelligence',
      BDS: 'Basics of Data Science',
      CN: 'Computer Networks',
    };

    for (const subj of ['BEFA', 'OS', 'AI', 'BDS', 'CN']) {
      // Dashboard
      await cdp.evalJs(`location.hash = '#/${subj}/overview'; window.scrollTo(0, 0); true;`);
      await sleep(350);
      const dash = JSON.parse(
        await cdp.evalJs(`(() => {
          const sec = document.querySelector('.sabse-important-section');
          const units = Array.from(document.querySelectorAll('h2')).find(h => h.textContent?.includes('Units and progress'));
          const cov = Array.from(document.querySelectorAll('h2')).find(h => h.textContent?.includes('Past-paper coverage'));
          return JSON.stringify({
            title: document.title,
            h1Count: document.querySelectorAll('h1').length,
            h1: document.querySelector('h1')?.textContent?.trim(),
            secH2: sec?.querySelector('h2')?.textContent?.trim(),
            secCards: sec ? sec.querySelectorAll('article').length : 0,
            secTop: sec?.getBoundingClientRect().top ?? -1,
            unitsTop: units?.getBoundingClientRect().top ?? -1,
            covTop: cov?.getBoundingClientRect().top ?? -1,
            noRevisionText: document.body.innerText.includes('No revision recorded yet'),
            hasHowCalc: document.body.innerText.includes('How this is calculated'),
            hasTicker: Boolean(document.querySelector('marquee, [class*="ticker"]')),
          });
        })()`)
      );
      check(dash.h1Count === 1 && dash.h1 === expectedFullNames[subj], `${subj} dashboard single H1 verified name`, dash.h1);
      check(dash.title === `Overview · ${subj} | Legezt Strategy`, `${subj} dashboard title`, dash.title);
      check(dash.secH2 === 'Sabse Important — Exam Mein Aane Wale', `${subj} dashboard Sabse Important heading`);
      check(dash.secCards === 5, `${subj} dashboard Sabse Important Top 5 visible`, String(dash.secCards));
      check(0 < dash.secTop && dash.secTop < dash.unitsTop && dash.unitsTop < dash.covTop, `${subj} Sabse Important at TOP of dashboard`);
      check(dash.hasHowCalc, `${subj} dashboard has "How this is calculated"`);
      check(!dash.hasTicker, `${subj} has no scrolling ticker`);

      if (expectedAll[subj] > 5) {
        await cdp.evalJs(`Array.from(document.querySelectorAll('.sabse-important-section button')).find(b => b.textContent?.startsWith('All HIGH')).click(); true;`);
        await sleep(150);
        const expandedCount = await cdp.evalJs(`document.querySelectorAll('.sabse-important-section article').length`);
        check(expandedCount === expectedAll[subj], `${subj} All HIGH expands to ${expectedAll[subj]}`, String(expandedCount));
      }

      // Question Bank
      await cdp.evalJs(`location.hash = '#/${subj}/question-bank?unit=Unit+I&kind=ALL'; window.scrollTo(0, 0); true;`);
      await sleep(350);
      const qb = JSON.parse(
        await cdp.evalJs(`(() => {
          const sec = document.querySelector('.sabse-important-section');
          const study = Array.from(document.querySelectorAll('h2')).find(h => h.textContent?.includes('Study priority'));
          return JSON.stringify({
            title: document.title,
            h1: document.querySelector('h1')?.textContent?.trim(),
            secH2: sec?.querySelector('h2')?.textContent?.trim(),
            secTop: sec?.getBoundingClientRect().top ?? -1,
            studyTop: study?.getBoundingClientRect().top ?? -1,
            bankRows: document.querySelectorAll('.q-row-card').length,
          });
        })()`)
      );
      check(qb.h1 === 'Question bank' && qb.title === `Question bank · ${subj} | Legezt Strategy`, `${subj} QB heading & title`);
      check(qb.secH2 === 'Sabse Important — Exam Mein Aane Wale' && qb.secTop < qb.studyTop, `${subj} QB Sabse Important above Study priority`);
      check(qb.bankRows > 0, `${subj} QB full bank populated`, String(qb.bankRows));

      // Answer link from Sabse Important
      await cdp.evalJs(`document.querySelector('.sabse-important-section a.btn-answer-green').click(); true;`);
      await sleep(300);
      const ansHash = await cdp.evalJs(`location.hash`);
      const ansTitle = await cdp.evalJs(`document.querySelector('#answer-title')?.textContent?.trim()`);
      check(ansHash.startsWith(`#/${subj}/answer/`) && Boolean(ansTitle), `${subj} Sabse Important answer opens cleanly`, ansHash);

      // Past papers
      await cdp.evalJs(`location.hash = '#/${subj}/past-papers'; window.scrollTo(0, 0); true;`);
      await sleep(300);
      const pp = JSON.parse(
        await cdp.evalJs(`JSON.stringify({
          h1: document.querySelector('h1')?.textContent?.trim(),
          papers: document.querySelectorAll('[aria-label="Select archived past paper"] button').length,
          rows: document.querySelectorAll('.q-row-card').length,
        })`)
      );
      check(pp.h1 === 'Past papers' && pp.papers > 0 && pp.rows > 0, `${subj} Past papers active`, JSON.stringify(pp));
    }

    // D. BEFA Deep Interactions: Marks (2, 6, 12), Search empty state, Details drawer, Mark as revised + reload, Browser Back/Forward
    await cdp.evalJs(`location.hash = '#/BEFA/question-bank?unit=Unit+I&kind=ALL'; true;`);
    await sleep(350);

    // Search empty state
    await cdp.evalJs(`(() => {
      const sInp = document.querySelector('#qbank-search-input');
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(sInp, 'zzznonexistentquery999');
      sInp.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    })()`);
    await sleep(150);
    const noMatchText = await cdp.evalJs(`document.body.innerText.includes('No recurring priority items matched')`);
    check(noMatchText, 'Question bank no-results search state works');
    await cdp.evalJs(`document.querySelector('button[aria-label="Clear search"]').click(); true;`);
    await sleep(150);

    // View details drawer + Mark as revised persistence
    await cdp.evalJs(`document.querySelector('.q-row-card button').click(); true;`);
    await sleep(200);
    const drawerExpanded = await cdp.evalJs(`document.querySelector('.q-row-card button')?.getAttribute('aria-expanded')`);
    check(drawerExpanded === 'true', 'Question row View details expands drawer');

    await cdp.evalJs(`Array.from(document.querySelectorAll('.q-row-card button')).find(b => b.textContent?.includes('Mark as revised')).click(); true;`);
    await sleep(200);
    const revisedPressed = await cdp.evalJs(`Array.from(document.querySelectorAll('.q-row-card button')).find(b => b.textContent?.includes('Revised'))?.getAttribute('aria-pressed')`);
    check(revisedPressed === 'true', 'Mark as revised updates aria-pressed=true');

    // Check Study Progress updated & persists after reload
    await cdp.evalJs(`location.reload();`);
    await sleep(500);
    await cdp.evalJs(`location.hash = '#/BEFA/study-progress'; true;`);
    await sleep(350);
    const progText = await cdp.evalJs(`document.body.innerText`);
    check(progText.includes('Study progress') && progText.includes('1 of 46 revision groups revised'), 'Study progress persists revised group across reload');

    // Check 2M, 6M, 12M BEFA answers + mode menu
    await cdp.evalJs(`location.hash = '#/BEFA/question-bank?unit=Unit+I&kind=SAQ'; true;`);
    await sleep(300);
    await cdp.evalJs(`document.querySelector('.q-row-card .btn-answer-green').click(); true;`);
    await sleep(300);
    const saqMeta = await cdp.evalJs(`document.querySelector('.exam-answer-sheet')?.innerText?.slice(0, 200)`);
    check(saqMeta?.includes('2 marks (SAQ)'), '2-mark SAQ answer sheet renders');

    await cdp.evalJs(`document.querySelector('button[aria-label="Answer depth and length modes"]').click(); true;`);
    await sleep(150);
    await cdp.evalJs(`Array.from(document.querySelectorAll('[aria-label="Answer format options"] button')).find(b => b.textContent?.trim() === 'hard').click(); true;`);
    await sleep(150);
    const hasHardNote = await cdp.evalJs(`document.body.innerText.includes('Detailed examiner notes (Hard mode)')`);
    check(hasHardNote, 'Answer depth mode switches to Hard mode');

    // Browser Back / Forward via history
    await cdp.evalJs(`history.back(); true;`);
    await sleep(300);
    const afterBackHash = await cdp.evalJs(`location.hash`);
    check(afterBackHash.includes('question-bank'), 'Browser history.back() returns to question-bank', afterBackHash);
    await cdp.evalJs(`history.forward(); true;`);
    await sleep(300);
    const afterFwdHash = await cdp.evalJs(`location.hash`);
    check(afterFwdHash.includes('/answer/'), 'Browser history.forward() returns to answer', afterFwdHash);

    // E. Study plan 30/60/120 min
    await cdp.evalJs(`location.hash = '#/BEFA/study-plan'; true;`);
    await sleep(300);
    for (const label of ['30 min', '1 hour', '2 hours']) {
      await cdp.evalJs(`Array.from(document.querySelectorAll('[aria-label="Study time budget"] button')).find(b => b.textContent?.includes('${label}')).click(); true;`);
      await sleep(120);
      const active = await cdp.evalJs(`Array.from(document.querySelectorAll('[aria-label="Study time budget"] button')).find(b => b.textContent?.includes('${label}'))?.getAttribute('aria-pressed')`);
      check(active === 'true', `Study plan ${label} budget activates`);
    }
    await cdp.evalJs(`Array.from(document.querySelectorAll('button')).find(b => b.textContent?.includes('Start session')).click(); true;`);
    await sleep(300);
    check((await cdp.evalJs(`location.hash`)).includes('/answer/'), 'Study plan Start session opens queued answer');

    // F. Revision notes & Reference card
    await cdp.evalJs(`location.hash = '#/BEFA/revision-notes'; true;`);
    await sleep(300);
    const revTabs = await cdp.evalJs(`Array.from(document.querySelectorAll('[aria-label="Revision note categories"] button')).map(b => b.textContent).join('|')`);
    check(revTabs.includes('Keywords') && revTabs.includes('Key notes') && revTabs.includes('Formulas') && revTabs.includes('Diagrams'), 'Revision notes has 4 clean tabs');
    await cdp.evalJs(`Array.from(document.querySelectorAll('button')).find(b => b.textContent?.includes('Open reference card')).click(); true;`);
    await sleep(250);
    check((await cdp.evalJs(`location.hash`)).includes('/revision-notes/'), 'Reference card opens cleanly');

    // G. Sources + PDF Reader across all 5 subjects (1 PDF per subject)
    await cdp.evalJs(`location.hash = '#/BEFA/sources'; true;`);
    await sleep(300);
    const srcH1 = await cdp.evalJs(`document.querySelector('h1')?.textContent?.trim()`);
    check(srcH1 === 'Sources', 'Sources H1 is "Sources"');

    const pdfSamples = [
      { id: 'befa-mp-1', subject: 'BEFA' },
      { id: 'os-see-set1', subject: 'OS' },
      { id: 'ai-cie1-qb', subject: 'AI' },
      { id: 'bds-see-official', subject: 'BDS' },
      { id: 'cn-see-official', subject: 'CN' },
    ];
    for (const pdoc of pdfSamples) {
      await cdp.evalJs(`location.hash = '#/sources/${pdoc.id}'; true;`);
      await sleep(1100);
      const pdfInfo = JSON.parse(
        await cdp.evalJs(`JSON.stringify({
          h1: document.querySelector('h1')?.textContent?.trim(),
          canvases: Array.from(document.querySelectorAll('canvas')).map(c => ({ w: c.width, h: c.height })),
          body: document.body.innerText,
          hasTwoPages: Array.from(document.querySelectorAll('button')).some(b => b.textContent?.trim() === 'Two pages'),
          hasSinglePage: Array.from(document.querySelectorAll('button')).some(b => b.textContent?.trim() === 'Single page'),
          hasResetZoom: Boolean(document.querySelector('button[aria-label="Reset zoom"]')),
          hasQuestionMatches: Boolean(document.querySelector('button[aria-label="Question matches"]')),
        })`)
      );
      check(pdfInfo.canvases.some((c) => c.w > 0 && c.h > 0), `${pdoc.subject} PDF (${pdoc.id}) rendered canvas`, JSON.stringify(pdfInfo.canvases));
      check(pdfInfo.hasTwoPages && pdfInfo.hasSinglePage && pdfInfo.hasResetZoom && pdfInfo.hasQuestionMatches, `${pdoc.subject} PDF reader controls match audit labels`);
      check(pdfInfo.body.includes('Page 1 of '), `${pdoc.subject} PDF reader displays Page X of Y`);
    }

    // H. Settings: Display name validation + Theme persistence + Reduced motion + No Owner Studio
    await cdp.evalJs(`location.hash = '#/settings'; true;`);
    await sleep(300);
    const settingsText = await cdp.evalJs(`document.body.innerText`);
    check(!settingsText.toLowerCase().includes('passphrase') && !settingsText.toLowerCase().includes('owner studio'), 'No public Owner Studio / passphrase leak in Settings');

    // Whitespace validation error
    await cdp.evalJs(`(() => {
      const nInp = document.querySelector('#settings-display-name');
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(nInp, '   ');
      nInp.dispatchEvent(new Event('input', { bubbles: true }));
      document.querySelector('form button[type="submit"]').click();
      return true;
    })()`);
    await sleep(150);
    const errText = await cdp.evalJs(`document.querySelector('#settings-name-error')?.textContent?.trim()`);
    check(Boolean(errText), 'Settings display name rejects whitespace-only input', errText);

    // Cancel reverts draft
    await cdp.evalJs(`Array.from(document.querySelectorAll('form button')).find(b => b.textContent?.includes('Cancel')).click(); true;`);
    await sleep(100);
    const revertedVal = await cdp.evalJs(`document.querySelector('#settings-display-name')?.value`);
    check(revertedVal === 'AuditStudent', 'Settings Cancel reverts display name draft', revertedVal);

    // Reduce motion switch + persistence
    await cdp.evalJs(`document.querySelector('button[role="switch"][aria-label="Reduce motion"]').click(); true;`);
    await sleep(150);
    check((await cdp.evalJs(`document.documentElement.getAttribute('data-reduced-motion')`)) === 'true', 'Reduce motion sets data-reduced-motion=true');
    await cdp.evalJs(`Array.from(document.querySelectorAll('button')).find(b => b.textContent?.includes('Use system default')).click(); true;`);
    await sleep(150);

    // Theme switching + WCAG AA contrast across Graphite, Paper, Midnight on SabseImportantSection
    for (const theme of ['graphite', 'paper', 'midnight']) {
      await cdp.evalJs(`
        location.hash = '#/settings';
        localStorage.setItem('legezt.ui.theme.v1', '${theme}');
        document.documentElement.setAttribute('data-theme', '${theme}');
        location.hash = '#/BEFA/overview';
        true;
      `);
      await sleep(350);
      const contrast = JSON.parse(
        await cdp.evalJs(`(() => {
          function parseRgb(s) {
            const m = s.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
            return m ? [Number(m[1]), Number(m[2]), Number(m[3]), m[4] !== undefined ? Number(m[4]) : 1] : [0,0,0,1];
          }
          function comp(fg, bg) { const a = fg[3]; return [fg[0]*a+bg[0]*(1-a), fg[1]*a+bg[1]*(1-a), fg[2]*a+bg[2]*(1-a)]; }
          function lum(rgb) {
            const v = rgb.slice(0,3).map(c => { const s = c/255; return s <= 0.03928 ? s/12.92 : Math.pow((s+0.055)/1.055, 2.4); });
            return 0.2126*v[0] + 0.7152*v[1] + 0.0722*v[2];
          }
          function ratio(c1, c2) { const l1 = lum(c1), l2 = lum(c2); return Math.round(((Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05))*100)/100; }
          function bgOf(el) {
            const chain = []; let cur = el;
            while (cur) { chain.unshift(parseRgb(getComputedStyle(cur).backgroundColor)); cur = cur.parentElement; }
            let out = [17,21,19];
            for (const c of chain) if (c[3] > 0) out = comp(c, out);
            return out;
          }
          const sec = document.querySelector('.sabse-important-section');
          const h2 = sec.querySelector('h2');
          const h3 = sec.querySelector('article h3');
          const p = sec.querySelector('p');
          const cta = sec.querySelector('a.btn-answer-green');
          return JSON.stringify({
            h2: ratio(parseRgb(getComputedStyle(h2).color), bgOf(h2)),
            h3: ratio(parseRgb(getComputedStyle(h3).color), bgOf(h3)),
            p: ratio(parseRgb(getComputedStyle(p).color), bgOf(p)),
            cta: ratio(parseRgb(getComputedStyle(cta).color), bgOf(cta)),
          });
        })()`)
      );
      check(contrast.h2 >= 4.5 && contrast.h3 >= 4.5 && contrast.p >= 4.5 && contrast.cta >= 4.5, `${theme} WCAG AA contrast >= 4.5:1`, JSON.stringify(contrast));
    }

    // I. Responsive Viewports (360, 390, 768, 720 200%-zoom, 1440)
    for (const [label, vw, vh] of [['360', 360, 800], ['390', 390, 844], ['768', 768, 1024], ['zoom200_720', 720, 450], ['1440', 1440, 900]]) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vw,
        height: vh,
        deviceScaleFactor: 1,
        mobile: vw < 768,
      });
      for (const route of ['#/subjects', '#/BEFA/overview', '#/BEFA/question-bank?unit=Unit+I&kind=ALL', '#/settings']) {
        await cdp.evalJs(`location.hash = '${route}'; window.scrollTo(0,0); true;`);
        await sleep(250);
        const dims = JSON.parse(await cdp.evalJs(`JSON.stringify({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })`));
        check(dims.sw <= dims.cw, `Viewport ${label} zero horizontal overflow on ${route}`, `${dims.sw} <= ${dims.cw}`);
      }
    }

    // J. Profile Menu (Escape, 3-theme contrast, Disconnect -> 1-tap Resume, Remove profile -> Onboarding + Reduced Motion + Onboarding responsive)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.evalJs(`location.hash = '#/subjects'; true;`);
    await sleep(300);

    // Check Profile Menu contrast across all 3 themes & Escape close
    for (const theme of ['graphite', 'paper', 'midnight']) {
      await cdp.evalJs(`
        localStorage.setItem('legezt.ui.theme.v1', '${theme}');
        document.documentElement.setAttribute('data-theme', '${theme}');
        document.querySelector('.profile-menu-trigger--sidebar')?.click();
        true;
      `);
      await sleep(150);
      const pmContrast = JSON.parse(
        await cdp.evalJs(`(() => {
          function parseRgb(s) {
            const m = s.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
            return m ? [Number(m[1]), Number(m[2]), Number(m[3]), m[4] !== undefined ? Number(m[4]) : 1] : [0,0,0,1];
          }
          function comp(fg, bg) { const a = fg[3]; return [fg[0]*a+bg[0]*(1-a), fg[1]*a+bg[1]*(1-a), fg[2]*a+bg[2]*(1-a)]; }
          function lum(rgb) {
            const v = rgb.slice(0,3).map(c => { const s = c/255; return s <= 0.03928 ? s/12.92 : Math.pow((s+0.055)/1.055, 2.4); });
            return 0.2126*v[0] + 0.7152*v[1] + 0.0722*v[2];
          }
          function ratio(c1, c2) { const l1 = lum(c1), l2 = lum(c2); return Math.round(((Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05))*100)/100; }
          function bgOf(el) {
            const chain = []; let cur = el;
            while (cur) { chain.unshift(parseRgb(getComputedStyle(cur).backgroundColor)); cur = cur.parentElement; }
            let out = [17,21,19];
            for (const c of chain) if (c[3] > 0) out = comp(c, out);
            return out;
          }
          const pop = document.querySelector('.profile-menu-popover--sidebar');
          const normal = pop.querySelector('.profile-menu-item');
          const danger = pop.querySelector('.profile-menu-item--danger');
          return JSON.stringify({
            normal: ratio(parseRgb(getComputedStyle(normal).color), bgOf(normal)),
            danger: ratio(parseRgb(getComputedStyle(danger).color), bgOf(danger)),
          });
        })()`)
      );
      check(pmContrast.normal >= 4.5 && pmContrast.danger >= 4.5, `ProfileMenu ${theme} WCAG AA contrast >= 4.5:1`, JSON.stringify(pmContrast));
      // Close menu cleanly via trigger click / Escape
      await cdp.evalJs(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); true;`);
      await sleep(100);
      const closedState = await cdp.evalJs(`document.querySelector('.profile-menu-trigger--sidebar')?.getAttribute('aria-expanded')`);
      check(closedState === 'false', `ProfileMenu Escape closes menu (${theme})`);
    }

    // Disconnect -> keeps saved name, reload preserves name, 1-tap Continue skips onboarding
    await cdp.evalJs(`
      document.querySelector('.profile-menu-trigger--sidebar')?.click();
      setTimeout(() => {
        Array.from(document.querySelectorAll('.profile-menu-item')).find(b => b.textContent?.includes('Disconnect'))?.click();
      }, 40);
      true;
    `);
    await sleep(350);
    const disconn = JSON.parse(
      await cdp.evalJs(`JSON.stringify({
        h1: document.querySelector('.hero-brand-title')?.textContent?.trim(),
        cta: document.querySelector('.entrance-primary-btn')?.textContent?.trim(),
        hasOnboarding: Boolean(document.querySelector('.onboarding-frame')),
        sleeveHeight: Math.round(document.querySelector('.entrance-sleeve')?.getBoundingClientRect()?.height || 0),
        stored: JSON.parse(localStorage.getItem('legezt.profile.v1') || 'null'),
      })`)
    );
    check(
      !disconn.hasOnboarding &&
        disconn.h1 === 'Welcome back, AuditStudent' &&
        disconn.cta?.includes('Continue as AuditStudent') &&
        disconn.sleeveHeight >= 450 &&
        disconn.stored?.name === 'AuditStudent' &&
        disconn.stored?.sessionActive === false,
      'Disconnect returns to visible 1-tap Continue card WITH saved name intact',
      JSON.stringify(disconn)
    );

    // Disconnected reload preserves saved name & zero mobile overflow at 360px
    await cdp.send('Page.reload', { ignoreCache: false });
    await sleep(550);
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 360, height: 800, deviceScaleFactor: 1, mobile: true });
    await sleep(200);
    const disconnReload = JSON.parse(
      await cdp.evalJs(`JSON.stringify({
        cta: document.querySelector('.entrance-primary-btn')?.textContent?.trim(),
        sw: document.documentElement.scrollWidth,
        cw: document.documentElement.clientWidth,
      })`)
    );
    check(disconnReload.cta?.includes('Continue as AuditStudent'), 'Reload while disconnected keeps saved name without re-entry');
    check(disconnReload.sw <= disconnReload.cw, 'Disconnected Entrance 360px zero overflow', `${disconnReload.sw} <= ${disconnReload.cw}`);

    // Click 1-tap Continue -> resumes directly into #/subjects
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await cdp.evalJs(`document.querySelector('.entrance-primary-btn')?.click(); true;`);
    await sleep(400);
    check((await cdp.evalJs(`location.hash`)) === '#/subjects', '1-tap Continue resumes into #/subjects');

    // Remove profile -> deletes saved name and resets to Slide 1 onboarding
    await cdp.evalJs(`
      document.querySelector('.profile-menu-trigger--sidebar')?.click();
      setTimeout(() => {
        Array.from(document.querySelectorAll('.profile-menu-item')).find(b => b.textContent?.includes('Remove profile'))?.click();
      }, 40);
      true;
    `);
    await sleep(350);
    const afterRemove = JSON.parse(
      await cdp.evalJs(`JSON.stringify({
        counter: document.querySelector('.onboarding-step-counter')?.textContent?.trim(),
        nameVal: document.querySelector('#onboarding-name-input')?.value,
        rawStored: localStorage.getItem('legezt.profile.v1'),
      })`)
    );
    check(
      afterRemove.counter === 'Slide 1 of 5' && afterRemove.nameVal === '' && afterRemove.rawStored === null,
      'Remove profile erases saved name and returns to Slide 1 onboarding',
      JSON.stringify(afterRemove)
    );

    // Reload after Remove profile + reduced motion check + Onboarding responsive viewports (360, 390, 768, 1440)
    await cdp.evalJs(`localStorage.setItem('legezt.ui.reducedMotion.v1', 'true'); true;`);
    await cdp.send('Page.reload', { ignoreCache: false });
    await sleep(550);
    check(
      (await cdp.evalJs(`document.documentElement.getAttribute('data-reduced-motion')`)) === 'true' &&
        (await cdp.evalJs(`document.querySelector('.onboarding-step-counter')?.textContent?.trim()`)) === 'Slide 1 of 5',
      'Reload after Remove profile stays at Slide 1 with reduced motion active'
    );
    for (const [label, vw, vh] of [['360', 360, 800], ['390', 390, 844], ['768', 768, 1024], ['1440', 1440, 900]]) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: vw, height: vh, deviceScaleFactor: 1, mobile: vw < 768 });
      await sleep(180);
      const obDims = JSON.parse(
        await cdp.evalJs(`JSON.stringify({
          sw: document.documentElement.scrollWidth,
          cw: document.documentElement.clientWidth,
          controlsBottom: Math.round(document.querySelector('.onboarding-controls')?.getBoundingClientRect()?.bottom || 9999),
          vh: window.innerHeight,
        })`)
      );
      check(
        obDims.sw <= obDims.cw && obDims.controlsBottom <= obDims.vh,
        `Onboarding viewport ${label} zero overflow & controls visible`,
        JSON.stringify(obDims)
      );
    }

    check(cdp.consoleErrors.length === 0, 'Zero browser console/runtime errors', JSON.stringify(cdp.consoleErrors));
    console.log('  Verified Onboarding, Profile Store, Disconnect/Remove flows, Subjects, all 5 Subject Dashboards/Question Banks/Past Papers, Sabse Important, Revision Notes, Study Plan, Study Progress, 5 PDFs, Settings, 3-theme WCAG AA contrast, responsive viewports, and 0 console errors.');
    cdp.close();
  } finally {
    try { chrome.kill('SIGTERM'); } catch {}
    try { server.closeAllConnections?.(); server.close(); } catch {}
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

try {
  await runStaticChecks();
  await runBrowserAudit();
  console.log(`\n=== AUDIT SUMMARY: ${passedChecks}/${totalChecks} CHECKS PASSED ===`);
  if (failures.length > 0) {
    console.error(`FAILURES (${failures.length}):`);
    for (const f of failures) console.error(' -', f);
    process.exit(1);
  }
} catch (err) {
  console.error('FATAL AUDIT ERROR:', err);
  process.exit(1);
}
