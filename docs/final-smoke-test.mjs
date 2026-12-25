import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
let pw = null;
try { pw = require('playwright'); } catch (_) {}
if (!pw) {
  for (const dir of (process.env.PATH || '').split(path.delimiter)) {
    if (!dir.includes('_npx')) continue;
    try { pw = createRequire(path.join(dir, '..', 'x.js'))('playwright'); break; } catch (_) {}
  }
}
if (!pw) throw new Error('Playwright не загружен. Запустите через npx -y -p playwright@latest node docs/final-smoke-test.mjs');

const { launchBrowser } = await import(pathToFileURL('C:/Users/Asus/.agents/skills/nurtech-sayt/scripts/lib/npx-module.mjs').href);
const browser = await launchBrowser(pw);
const base = process.env.SITE_URL || 'http://127.0.0.1:4173/';
let failed = 0;

async function scrollThrough(page) {
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  for (const sel of ['#prices', '#why', '#work', '#reviews', '#faq', '.closing']) {
    await page.evaluate((s) => {
      const el = document.querySelector(s);
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 10);
    }, sel);
    await page.waitForTimeout(350);
  }
}

{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto(base, { waitUntil: 'networkidle' });
  const initial = await page.evaluate(() => ({
    h1: document.querySelectorAll('h1').length,
    title: document.title,
    overflow: document.documentElement.scrollWidth - innerWidth,
    launcherAtTop: document.querySelector('.consultant-launcher')?.classList.contains('is-visible'),
    hrefs: Array.from(document.querySelectorAll('a[href^="#"]')).map((a) => a.getAttribute('href')),
    badAnchors: Array.from(document.querySelectorAll('a[href^="#"]')).map((a) => a.getAttribute('href')).filter((h) => h && h.length > 1 && !document.querySelector(h)),
    images: Array.from(document.images).map((img) => ({ src: img.getAttribute('src'), alt: img.alt.length, w: img.naturalWidth }))
  }));
  await scrollThrough(page);
  await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0), null, { timeout: 5000 }).catch(() => {});
  const afterScroll = await page.evaluate(() => ({
    launcherAtClosing: document.querySelector('.consultant-launcher')?.classList.contains('is-visible'),
    images: Array.from(document.images).map((img) => ({ src: img.getAttribute('src'), alt: img.alt.length, w: img.naturalWidth })),
    events: Array.from(new Set((window.dataLayer || []).map((e) => e.event))),
    failedImages: Array.from(document.images).filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src'))
  }));
  await page.evaluate(() => { window.scrollTo(0, document.querySelector('#why').offsetTop); });
  await page.waitForTimeout(350);
  const launcherInBody = await page.evaluate(() => document.querySelector('.consultant-launcher')?.classList.contains('is-visible'));
  await page.evaluate(() => { window.scrollTo(0, document.querySelector('.closing').offsetTop); });
  await page.waitForTimeout(350);
  const launcherAtClosingAfter = await page.evaluate(() => document.querySelector('.consultant-launcher')?.classList.contains('is-visible'));
  await page.screenshot({ path: 'shots/final/index-desktop-loaded.png', fullPage: true });
  await page.evaluate(() => { window.scrollTo(0, document.querySelector('#why').offsetTop); });
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'shots/final/why-desktop.png' });
  const firstFaq = page.locator('.faq-item summary').first();
  await firstFaq.scrollIntoViewIfNeeded();
  await firstFaq.click();
  const faqOpen = await page.evaluate(() => document.querySelector('.faq-item')?.open === true);
  const eventsAfterFaq = await page.evaluate(() => (window.dataLayer || []).map((e) => e.event));
  await page.locator('#faq [data-consultant-open]').click();
  await page.waitForSelector('.consultant-dialog[open]');
  await page.locator('[data-choice="flat"]').click();
  await page.locator('[data-choice="gloss"]').click();
  await page.locator('[data-choice="lamps"]').click();
  const recommendation = await page.locator('.consultant-result h3').innerText();
  const resultPrice = await page.locator('.consultant-price strong').innerText();
  const resultLabel = (await page.locator('.consultant-reco-label').innerText()).toLowerCase();
  const resultContext = await page.locator('.consultant-context').innerText();
  await page.locator('[data-channel="telegram"]').click();
  const channelMessage = await page.locator('[data-status]').innerText();
  const dialogEvents = await page.evaluate(() => (window.dataLayer || []).map((e) => e.event));
  await page.screenshot({ path: 'shots/final/dialog-desktop.png' });
  await page.locator('[data-restart]').click();
  await page.locator('[data-choice="office"]').click();
  await page.locator('[data-choice="help"]').click();
  await page.locator('[data-choice="lines"]').click();
  const helpRecommendation = await page.locator('.consultant-result h3').innerText();
  const helpLabel = (await page.locator('.consultant-reco-label').innerText()).toLowerCase();
  const helpContext = await page.locator('.consultant-context').innerText();
  const helpWhy = await page.locator('.consultant-why').innerText();
  await page.screenshot({ path: 'shots/final/dialog-help-desktop.png' });
  const ok = initial.h1 === 1 && initial.overflow <= 1 && !initial.launcherAtTop && initial.badAnchors.length === 0 && !afterScroll.launcherAtClosing && launcherInBody && !launcherAtClosingAfter && afterScroll.failedImages.length === 0 && afterScroll.images.every((img) => img.alt > 0) && faqOpen && eventsAfterFaq.includes('faq_open') && recommendation === 'Глянцевый потолок' && resultPrice.includes('790') && resultLabel === 'вы выбрали' && resultContext.includes('Встроенные светильники') && channelMessage.includes('не подключён') && dialogEvents.includes('price_view') && dialogEvents.includes('consultant_complete') && eventsAfterFaq.includes('page_view') && helpRecommendation === 'Глянцевый потолок' && helpLabel === 'совет помощника' && helpContext.includes('Офис') && helpContext.includes('Световые линии') && helpWhy.includes('Световые линии') && errors.length === 0;
  if (!ok) failed++;
  console.log(JSON.stringify({ desktop: { ok, initial, afterScroll, launcherInBody, launcherAtClosingAfter, faqOpen, recommendation, resultPrice, resultLabel, resultContext, channelMessage, helpRecommendation, helpLabel, helpContext, helpWhy, errors } }, null, 2));
  await page.close();
}

{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto(base, { waitUntil: 'networkidle' });
  await scrollThrough(page);
  await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0), null, { timeout: 5000 }).catch(() => {});
  const mobile = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - innerWidth,
    height: document.documentElement.scrollHeight,
    images: Array.from(document.images).map((img) => ({ src: img.getAttribute('src'), w: img.naturalWidth })),
    launcherAtClosing: document.querySelector('.consultant-launcher')?.classList.contains('is-visible')
  }));
  await page.evaluate(() => { window.scrollTo(0, document.querySelector('#why').offsetTop); });
  await page.waitForTimeout(350);
  const mobileLauncherInBody = await page.evaluate(() => document.querySelector('.consultant-launcher')?.classList.contains('is-visible'));
  await page.screenshot({ path: 'shots/final/index-phone-loaded.png', fullPage: true });
  await page.locator('#faq [data-consultant-open]').click();
  await page.waitForSelector('.consultant-dialog[open]');
  const box = await page.locator('.consultant-shell').boundingBox();
  const ok = mobile.overflow <= 1 && mobile.images.length === 3 && mobile.images.every((img) => img.w > 0) && !mobile.launcherAtClosing && mobileLauncherInBody && box && box.width <= 390 && box.height <= 844 && errors.length === 0;
  if (!ok) failed++;
  await page.waitForTimeout(350);
  await page.screenshot({ path: 'shots/final/dialog-phone.png' });
  console.log(JSON.stringify({ mobile: { ok, ...mobile, mobileLauncherInBody, box, errors } }, null, 2));
  await page.close();
}

await browser.close();
console.log(failed ? `FAILED ${failed}` : 'ALL FINAL SMOKE CHECKS PASSED');
process.exitCode = failed ? 1 : 0;
