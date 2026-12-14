'use strict';

const assert = require('node:assert/strict');
const { chromium } = require(process.env.HE_PLAYWRIGHT || 'playwright');
const renderPreview = require('./preview_christmas.cjs');

async function test() {
  const html = renderPreview();
  const url = 'http://127.0.0.1/christmas';
  const browser = await chromium.launch({ executablePath: process.env.HE_CHROME });
  try {
    const page = await browser.newPage({ reducedMotion: 'no-preference' });
    const errors = [];
    page.setDefaultTimeout(5000);
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => {
      if (route.request().url() === url) {
        return route.fulfill({ contentType: 'text/html; charset=utf-8', body: html });
      }
      errors.push('Unexpected request: ' + route.request().url());
      return route.abort();
    });

    const card = page.locator('#holiday-card');
    const pause = card.locator('#pause');
    const lights = page.locator('#holiday-lights');
    const motion = page.locator('#reduce-motion');
    const snow = page.locator('#holiday-snow');
    const reset = page.locator('#reset-appearance');
    const accent = () => page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--accent').trim());
    const preset = color => page.locator(`[data-theme="${color}"]`);

    await page.goto(url);
    for (const width of [320, 375, 430, 768, 1280]) {
      await page.setViewportSize({ width, height: 840 });
      await card.locator('.tree svg').waitFor();
      await pause.waitFor();
      await reset.waitFor();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(overflow <= 1, `Horizontal overflow of ${overflow}px at ${width}px`);
    }

    await pause.click();
    assert.equal(await pause.getAttribute('aria-label'), 'Play animation');
    assert.equal(await card.locator('.flurry').first().evaluate(el => getComputedStyle(el).animationPlayState), 'paused');
    await page.reload();
    assert.equal(await pause.getAttribute('aria-label'), 'Play animation');
    await pause.click();
    assert.equal(await pause.getAttribute('aria-label'), 'Pause animation');
    for (const color of ['#f2cd88', '#a4deff', '#ffb4bb']) {
      await preset(color).click();
      assert.equal(await accent(), color);
      assert.equal(await preset(color).getAttribute('aria-pressed'), 'true');
    }
    await snow.press('Home');
    assert.equal(await snow.inputValue(), '0');
    assert.ok(await card.locator('.weather').isHidden());
    await lights.uncheck();
    assert.ok(await pause.isDisabled());
    await lights.check();
    assert.ok(await pause.isEnabled());
    await snow.evaluate(input => {
      input.value = '35';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
    assert.equal(await snow.getAttribute('aria-valuetext'), '35%');
    await lights.uncheck();
    await motion.check();
    assert.ok(await pause.isDisabled());
    await page.reload();
    assert.equal(await accent(), '#ffb4bb');
    assert.equal(await snow.inputValue(), '35');
    assert.ok(!await lights.isChecked());
    assert.ok(await motion.isChecked());
    assert.ok(await pause.isDisabled());

    await reset.click();
    assert.equal(await accent(), '#f2cd88');
    assert.equal(await snow.inputValue(), '60');
    assert.ok(await lights.isChecked());
    assert.ok(!await motion.isChecked());
    assert.ok(await pause.isEnabled());
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.locator('#holiday-card[data-quiet]').waitFor();
    assert.ok(await pause.isDisabled());
    await page.emulateMedia({ reducedMotion: 'no-preference' });

    // Some WebViews throw even when reading the localStorage property.
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get() { throw new DOMException('Storage blocked', 'SecurityError'); }
      });
    });
    await page.reload();
    await preset('#a4deff').click();
    assert.equal(await accent(), '#a4deff');
    assert.match(await page.locator('#appearance-note').textContent(), /unavailable/);
    await motion.check();
    assert.ok(await pause.isDisabled());
    await reset.click();
    assert.equal(await accent(), '#f2cd88');
    assert.ok(await pause.isEnabled());
    assert.deepEqual(errors, []);
    console.log('PASS: Christmas preview layout, palettes, motion, persistence and blocked storage');
  } finally {
    await browser.close();
  }
}

test().catch(error => { console.error(error); process.exitCode = 1; });
