#!/usr/bin/env node
/**
 * Records the app in the mobile view, for the app reels.
 *
 * The reels are 9:16 and people watch them on a phone, so the demonstration
 * has to be the phone version of the app - the desktop layout on camera reads
 * like a website, not like the product.
 *
 * The recordings are made on production, with the seeded demo accounts, so the
 * screens carry real data:
 *
 *   node automation/capture-app.mjs                 # every role
 *   node automation/capture-app.mjs couple          # one role
 *   node automation/capture-app.mjs couple checklist # one screen
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { PATHS } from '../lib/config.mjs';

const execFileAsync = promisify(execFile);

const FRONTEND = process.env.WW_APP_URL || 'https://weddingwise.gr';
const PASSWORD = process.env.WW_DEMO_PASSWORD || 'DemoPass!2026';
const WEDDING_ID = '11111111-1111-1111-1111-111111111111';

/** A large phone, in CSS pixels. The recording is at this size - Chromium's
 *  screencast ignores the device pixel ratio - so it is scaled up afterwards. */
const PHONE = { width: 430, height: 932 };
const OUTPUT = path.join(PATHS.assets, 'app-clips');

/**
 * The three audiences of the series, and the screens each of them shows.
 * The name of a screen is what a topic points at, so the names are short.
 */
const ROLES = {
  couple: {
    email: process.env.WW_DEMO_EMAIL || 'demo@weddingwise.test',
    screens: [
      { name: 'dashboard', url: `/my-wedding/${WEDDING_ID}`, scroll: 1 },
      { name: 'checklist', url: `/my-wedding/${WEDDING_ID}/checklist`, scroll: 2 },
      { name: 'budget', url: `/my-wedding/${WEDDING_ID}/budget`, scroll: 2 },
      { name: 'calendar', url: `/my-wedding/${WEDDING_ID}/calendar`, scroll: 1 },
      { name: 'timeline', url: `/my-wedding/${WEDDING_ID}/timeline`, scroll: 2 },
      { name: 'vendors', url: '/vendors', scroll: 1 },
      { name: 'guests', url: `/my-wedding/${WEDDING_ID}/guests`, scroll: 2 },
      { name: 'seating', url: `/my-wedding/${WEDDING_ID}/seating-chart`, scroll: 1 },
      { name: 'financial', url: `/my-wedding/${WEDDING_ID}/financial`, scroll: 1 },
      { name: 'creative', url: `/my-wedding/${WEDDING_ID}/creative`, scroll: 1 },
      { name: 'emergency', url: `/my-wedding/${WEDDING_ID}/emergency`, scroll: 1 },
      { name: 'camera', url: `/my-wedding/${WEDDING_ID}/camera`, scroll: 1 },
      { name: 'people', url: `/my-wedding/${WEDDING_ID}/people`, scroll: 1 },
      { name: 'book', url: `/my-wedding/${WEDDING_ID}/book`, scroll: 2 },
      { name: 'vision', url: `/my-wedding/${WEDDING_ID}/vision`, scroll: 1 },
      { name: 'website', url: '/w/demo-maria-giannis', scroll: 2 },
      { name: 'website-settings', url: `/my-wedding/${WEDDING_ID}/website/settings`, scroll: 1 },
      { name: 'details', url: `/my-wedding/${WEDDING_ID}/details`, scroll: 1 },
      { name: 'approvals', url: `/my-wedding/${WEDDING_ID}/approvals`, scroll: 1 },
      { name: 'legal', url: `/my-wedding/${WEDDING_ID}/legal`, scroll: 1 },
    ],
  },
  planner: {
    email: process.env.WW_PLANNER_EMAIL || 'demo-planner@weddingwise.test',
    screens: [
      { name: 'planner-home', url: '/planner', scroll: 2 },
      { name: 'planner-weddings', url: '/planner/weddings', scroll: 1 },
      { name: 'planner-inquiries', url: '/planner/inbox', scroll: 1 },
      { name: 'planner-leads', url: '/planner/inbox', click: 'Leads', scroll: 1 },
      { name: 'planner-requests', url: '/planner/inbox', click: 'Vendor Requests', scroll: 1 },
      { name: 'planner-offers', url: '/planner/offers', scroll: 1 },
      { name: 'planner-contracts', url: '/planner/contracts', scroll: 1 },
      { name: 'planner-invoices', url: '/planner/invoices', scroll: 1 },
      { name: 'planner-tasks', url: '/planner/tasks', scroll: 1 },
      { name: 'planner-meetings', url: '/planner/meetings', scroll: 1 },
      { name: 'planner-automations', url: '/planner/automations', scroll: 1 },
      { name: 'planner-team', url: '/planner/team', scroll: 1 },
      { name: 'planner-portfolio', url: '/planner/portfolio', scroll: 1 },
      { name: 'planner-consultations', url: '/planner/consultations', scroll: 1 },
    ],
  },
  vendor: {
    email: process.env.WW_VENDOR_EMAIL || 'demo-vendor@weddingwise.test',
    screens: [
      { name: 'vendor-dashboard', url: '/vendor/dashboard', scroll: 2 },
      { name: 'vendor-leads', url: '/vendor/leads', scroll: 1 },
      { name: 'vendor-requests', url: '/vendor/requests', scroll: 1 },
      { name: 'vendor-booking-requests', url: '/vendor/booking-requests', scroll: 1 },
      { name: 'vendor-b2b', url: '/vendor/b2b', scroll: 1 },
      { name: 'vendor-clients', url: '/vendor/clients', scroll: 1 },
      { name: 'vendor-calendar', url: '/vendor/calendar', scroll: 1 },
      { name: 'vendor-financials', url: '/vendor/financials', scroll: 1 },
      { name: 'vendor-offers', url: '/vendor/offers', scroll: 1 },
      { name: 'vendor-services', url: '/vendor/services', scroll: 1 },
      { name: 'vendor-documents', url: '/vendor/documents', scroll: 1 },
      { name: 'vendor-tasks', url: '/vendor/tasks', scroll: 1 },
      { name: 'vendor-reviews', url: '/vendor/reviews', scroll: 1 },
      { name: 'vendor-profile', url: '/vendor/profile', scroll: 1 },
      { name: 'vendor-portfolio', url: '/vendor/profile/portfolio', scroll: 1 },
      { name: 'vendor-analytics', url: '/vendor/analytics', scroll: 1 },
      { name: 'vendor-ai', url: '/vendor/ai', scroll: 1 },
    ],
  },
};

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

/**
 * Signs in through the sign-in form - the API path is a different domain on
 * production, so the cookie it sets never reaches the app.
 */
async function signIn(page, email) {
  await page.goto(`${FRONTEND}/signin`, { waitUntil: 'load', timeout: 90_000 });
  await page.locator('input[type=email], input[name=email]').first().fill(email);
  await page.locator('input[type=password]').first().fill(PASSWORD);
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.waitForURL((url) => !url.pathname.startsWith('/signin'), { timeout: 60_000 });
  await page.waitForTimeout(1500);
}

/** The id of the couple's first conversation, for the messages screen. */
async function firstConversation(page) {
  await page.goto(`${FRONTEND}/messages`, { waitUntil: 'load', timeout: 90_000 });
  await page.waitForTimeout(2500);
  const href = await page.locator('a[href*="/messages/"]').first().getAttribute('href');
  const id = (href || '').split('/').pop();
  return id && id !== 'messages' ? id : null;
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
    await page.goto(`${FRONTEND}${screen.url}`, { waitUntil: 'load', timeout: 120_000 });
    // The recording starts when the page does, so everything before the app has
    // drawn itself is time the reel would spend on a blank screen.
    await page
      .waitForFunction(
        () => (document.body?.innerText || '').trim().length > 40,
        null,
        { timeout: 30_000 },
      )
      .catch(() => {});
    loading = (Date.now() - started) / 1000;
    // Some screens are tabs of one page, so the tab is pressed after the load
    // and before the scrolls - the press belongs in the clip.
    if (screen.click) {
      // The tabs of the planner's CRM are tabs, not buttons.
      await page.getByRole('tab', { name: screen.click }).first().click();
      await page.waitForTimeout(1500);
    }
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

async function captureRole(browser, role) {
  const session = await browser.newContext({ viewport: PHONE, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await session.newPage();
  await signIn(page, role.email);
  console.log(`  signed in as ${role.email}`);
  const storageState = await session.storageState();
  await session.close();

  let screens = role.screens;
  // The couple's messages screen needs a conversation, and the id is in the URL.
  if (screens.some((screen) => screen.name === 'messages')) {
    const session2 = await browser.newContext({ viewport: PHONE, storageState });
    const page2 = await session2.newPage();
    const conversation = await firstConversation(page2);
    await session2.close();
    if (conversation) {
      screens = screens.map((screen) =>
        screen.name === 'messages' ? { ...screen, url: `/messages/${conversation}` } : screen,
      );
    }
  }
  return { screens, storageState };
}

async function main() {
  const { chromium } = await import('playwright-core');
  fs.mkdirSync(OUTPUT, { recursive: true });
  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });

  const only = process.argv[2];
  const oneScreen = process.argv[3];
  const roles = only ? { [only]: ROLES[only] } : ROLES;
  if (!roles[only] && only) {
    console.log(`No role called "${only}". Use: ${Object.keys(ROLES).join(', ')}.`);
    await browser.close();
    return;
  }

  try {
    for (const [name, role] of Object.entries(roles)) {
      console.log(`\n${name}`);
      let { screens, storageState } = await captureRole(browser, role);
      if (oneScreen) screens = screens.filter((screen) => screen.name === oneScreen);
      for (const screen of screens) {
        try {
          await record(browser, storageState, screen);
        } catch (err) {
          // A cold route can time out; a second attempt usually works.
          console.log(`  ${screen.name} failed (${err.message}), trying once more`);
          await record(browser, storageState, screen);
        }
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
