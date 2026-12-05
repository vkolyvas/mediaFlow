#!/usr/bin/env node
/**
 * Records the app in the mobile view, for the app reels.
 *
 * The reels are 9:16 and people watch them on a phone, so the demonstration
 * has to be the phone version of the app - the desktop layout on camera reads
 * like a website, not like the product.
 *
 * The app is the local demo build (the seeded demo couple), so the screens
 * have real data on them.
 *
 *   node automation/capture-app.mjs
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { PATHS } from '../lib/config.mjs';

const execFileAsync = promisify(execFile);

const FRONTEND = process.env.WW_APP_URL || 'http://127.0.0.1:4000';
const BACKEND = process.env.WW_APP_API || 'http://127.0.0.1:9000';
const EMAIL = process.env.WW_DEMO_EMAIL || 'demo@weddingwise.test';
const PASSWORD = process.env.WW_DEMO_PASSWORD || 'DemoPass!2026';
const WEDDING_ID = '11111111-1111-1111-1111-111111111111';
const CONVERSATION_ID = '77777777-7777-7777-7777-000000000001';

/** A large phone, in CSS pixels. The recording is at this size - Chromium's
 *  screencast ignores the device pixel ratio - so it is scaled up afterwards. */
const PHONE = { width: 430, height: 932 };
const OUTPUT = path.join(PATHS.assets, 'app-clips');

/** The screens the reels show. The order of the arguments is the order of the
 *  recording. */
const SCREENS = [
  { name: 'dashboard', url: `/my-wedding/${WEDDING_ID}`, scroll: 1 },
  { name: 'checklist', url: `/my-wedding/${WEDDING_ID}/checklist`, scroll: 2 },
  { name: 'budget', url: `/my-wedding/${WEDDING_ID}/budget`, scroll: 2 },
  { name: 'calendar', url: `/my-wedding/${WEDDING_ID}/calendar`, scroll: 1 },
  { name: 'guests', url: `/my-wedding/${WEDDING_ID}/guests`, scroll: 2 },
  { name: 'timeline', url: `/my-wedding/${WEDDING_ID}/timeline`, scroll: 2 },
  { name: 'seating', url: `/my-wedding/${WEDDING_ID}/seating-chart`, scroll: 1 },
  { name: 'messages', url: `/messages/${CONVERSATION_ID}`, scroll: 1 },
  { name: 'financial', url: `/my-wedding/${WEDDING_ID}/financial`, scroll: 1 },
];

/** The chrome that is not the product: the cookie bar, the unverified-email
 *  banner and the setup widget. They sit on top of what we want to show. */
const OVERLAY_SCRIPT = `(() => {
  const kill = (el) => { if (el) el.style.setProperty('display', 'none', 'important'); };
  const sweep = () => {
    for (const b of document.querySelectorAll('button')) {
      if (/reject non-essential|accept all/i.test(b.innerText || '')) kill(b.closest('div.fixed'));
    }
    for (const el of document.querySelectorAll('div.fixed')) {
      const c = (el.className || '').toString();
      if (/top-\\d+/.test(c) && /right-/.test(c) && /w-\\d+/.test(c)) kill(el);
    }
    for (const p of document.querySelectorAll('p,span,div')) {
      if (p.children.length) continue;
      if (/verify your email address/i.test(p.textContent || '')) { kill(p.closest('div.max-w-7xl')); break; }
    }
  };
  const start = () => { sweep(); new MutationObserver(sweep).observe(document.documentElement, {childList: true, subtree: true}); setInterval(sweep, 250); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();`;

async function csrfToken(page) {
  const res = await page.request.get(`${BACKEND}/api/auth/csrf`, { headers: { Origin: FRONTEND } });
  if (!res.ok()) throw new Error(`csrf failed: ${res.status()}`);
  const cookie = res.headersArray().find((h) => h.name.toLowerCase() === 'set-cookie');
  const token = /csrf_token=([^;]+)/.exec(cookie?.value || '')?.[1];
  if (!token) throw new Error('no csrf_token cookie in the response');
  return token;
}

/** Signs in through the API - the app's own sign-in form is flaky on a cold
 *  dev server - so the session cookie is in the browser's jar. */
async function signIn(page) {
  const token = await csrfToken(page);
  const res = await page.request.post(`${BACKEND}/api/auth/sign-in/email`, {
    headers: { 'content-type': 'application/json', origin: FRONTEND, 'x-csrf-token': token, cookie: `csrf_token=${token}` },
    data: { email: EMAIL, password: PASSWORD },
  });
  if (!res.ok()) throw new Error(`sign-in failed: ${res.status()}`);
  console.log(`  signed in as ${(await res.json()).user.email}`);
}

/** Records one screen and writes it as a 9:16 MP4. */
async function record(browser, storageState, screen) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ww-app-'));
  let loading = 0;
  const context = await browser.newContext({
    viewport: PHONE,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    storageState,
    recordVideo: { dir: tmp, size: PHONE },
  });
  try {
    const page = await context.newPage();
    await page.addInitScript(OVERLAY_SCRIPT);
    const started = Date.now();
    await page.goto(`${FRONTEND}${screen.url}`, { waitUntil: 'load', timeout: 90_000 });
    // The recording starts when the page does, so everything before the app has
    // drawn itself is time the reel would spend on a blank screen.
    await page
      .waitForFunction(
        () => {
          const main = document.querySelector('main');
          return !!main && main.innerText.trim().length > 40;
        },
        null,
        { timeout: 60_000 },
      )
      .catch(() => {});
    loading = (Date.now() - started) / 1000;
    await page.waitForTimeout(800);
    for (let i = 0; i < screen.scroll; i += 1) {
      await page.mouse.wheel(0, 260);
      await page.waitForTimeout(3000);
    }
    await page.waitForTimeout(4000);
  } finally {
    // The recording is only written once the context closes.
    await context.close();
  }
  const recorded = fs.readdirSync(tmp).filter((f) => f.endsWith('.webm'));
  if (!recorded.length) throw new Error(`nothing was recorded for ${screen.name}`);
  const out = path.join(OUTPUT, `${screen.name}.mp4`);
  await execFileAsync(
    process.env.FFMPEG_PATH || 'ffmpeg',
    [
      '-v', 'error',
      '-ss', loading.toFixed(2),
      '-i', path.join(tmp, recorded[0]),
      '-vf', 'scale=1080:1920:flags=lanczos,setsar=1',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-pix_fmt', 'yuv420p',
      '-movflags', '+faststart',
      '-y', out,
    ],
    { maxBuffer: 1024 * 1024 * 16 },
  );
  fs.rmSync(tmp, { recursive: true, force: true });
  // A cut past the end of the recording leaves a file with no video in it.
  const probe = await execFileAsync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out,
  ]);
  if (!Number(probe.stdout.trim())) throw new Error(`${screen.name} came out empty`);
  console.log(`  ${screen.name} -> ${path.relative(PATHS.assets, out)} (${Number(probe.stdout.trim()).toFixed(1)}s)`);
}

async function main() {
  const { chromium } = await import('playwright-core');
  fs.mkdirSync(OUTPUT, { recursive: true });
  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });

  const session = await browser.newContext({ viewport: PHONE, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await session.newPage();
  await signIn(page);
  const storageState = await session.storageState();
  await session.close();

  // `node automation/capture-app.mjs <screen>` records one screen only.
  const only = process.argv[2];
  const screens = only ? SCREENS.filter((screen) => screen.name === only) : SCREENS;
  if (!screens.length) {
    console.log(`No screen called "${only}".`);
    await browser.close();
    return;
  }

  try {
    for (const screen of screens) {
      try {
        await record(browser, storageState, screen);
      } catch (err) {
        // A cold route can time out; a second attempt usually works.
        console.log(`  ${screen.name} failed (${err.message}), trying once more`);
        await record(browser, storageState, screen);
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
