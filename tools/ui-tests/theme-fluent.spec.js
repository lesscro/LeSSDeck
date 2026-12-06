// The fluent theme changes the accent and the metric colours, which widgets resolve once when they are built, and
// loads a font of its own, so these checks look at a built widget and at the loaded font, not only at the stylesheet.
const { test, expect } = require('@playwright/test');

async function show(page, display = {}, extra = {}) {
  await page.goto('/panel/style.css');
  await page.evaluate(({ display, extra }) => {
    localStorage.clear();
    localStorage.setItem('pb-demo-config', JSON.stringify({ night: { enabled: false }, shortcuts: [], ...extra,
      display: { idleReturnSec: 0, ...display },
      pages: [{ id: 'theme', title: 'Theme', widgets: [
        { id: 'cpu', type: 'stat', x: 0, y: 0, w: 4, h: 3, options: { metric: 'cpu' } },
        { id: 'gauge', type: 'gauge', x: 4, y: 0, w: 4, h: 3, options: { metric: 'gpu' } },
        { id: 'apps', type: 'phoneapps', x: 8, y: 0, w: 4, h: 6 },
      ] }] }));
  }, { display, extra });
  await page.goto('/panel/');
  await expect(page.locator('.w-stat').first()).toBeVisible();
}

// an 8 x 8 blue JPEG
const JPEG = Buffer.from('/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAwAP/bAEMACAYGBwYHCAgICAgICQkJCgoKCQkJCQoKCgoKCgwMDAoKCgoKCgoMDAwMDQ4NDQ0MDQ4ODw8PEhIRERUVFRkZH//EAEwAAQEAAAAAAAAAAAAAAAAAAAAGAQEBAAAAAAAAAAAAAAAAAAAFBxABAAAAAAAAAAAAAAAAAAAAABEBAAAAAAAAAAAAAAAAAAAAAP/AABEIAAgACAMBIgACEQADEQD/2gAMAwEAAhEDEQA/AJ0BWwD/2Q==', 'base64');

test('the fluent theme reaches <html> with Windows blue over the stock accent and its own metric colours', async ({ page }) => {
  await show(page, { theme: 'fluent' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'fluent');
  await expect(page.locator('body')).toHaveAttribute('data-theme', 'fluent');
  await expect.poll(() => page.evaluate(() => document.documentElement.style.getPropertyValue('--accent'))).toBe('rgb(76, 194, 255)');
  await expect.poll(() => page.locator('.w-stat').first().evaluate((n) => n.style.getPropertyValue('--c'))).toBe('#6ccb5f');
  // no halo around a dial
  expect(await page.locator('.g-dial .fg').first().evaluate((n) => getComputedStyle(n).filter)).toBe('none');
});

test('the fluent theme keeps a chosen accent', async ({ page }) => {
  await show(page, { theme: 'fluent', accent: '#3366ff' });
  await expect.poll(() => page.evaluate(() => document.documentElement.style.getPropertyValue('--accent'))).toBe('rgb(51, 102, 255)');
});

test('the fluent theme sets its own font and leaves the apps bare on the card', async ({ page }) => {
  await show(page, { theme: 'fluent' });
  await expect(page.locator('.ap-tile').first()).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.fonts.check('12px "PB Selawik"', 'Apps'))).toBe(true);
  expect(await page.locator('.w-title').first().evaluate((n) => getComputedStyle(n).fontFamily)).toContain('PB Selawik');
  // the tile has no fill until a finger lands on it, as in the Start menu
  expect(await page.locator('.ap-tile').first().evaluate((n) => getComputedStyle(n).backgroundColor)).toBe('rgba(0, 0, 0, 0)');
  // the clock redraws every second: its digits must be of one width in each face (the lighter Selawik faces are left
  // out for that reason). The fallback is a serif, where "1" is narrow, so an unloaded face fails here
  for (const weight of [400, 600, 700]) {
    await expect.poll(() => page.evaluate((w) => document.fonts.check(`${w} 12px "PB Selawik"`, '0'), weight)).toBe(true);
    const gap = await page.evaluate((weight) => {
      const width = (text) => {
        const s = document.createElement('span');
        s.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;font-family:"PB Selawik",serif;font-weight:${weight};font-size:100px`;
        s.textContent = text;
        document.body.append(s);
        const w = s.getBoundingClientRect().width;
        s.remove();
        return w;
      };
      return Math.abs(width('00:00') - width('11:11'));
    }, weight);
    expect(gap).toBeLessThan(0.5);
  }
});

test('the fluent theme frosts its cards with a blurred copy of the wallpaper, placed where each card rests', async ({ page }) => {
  await page.route('**/wallpaper*', (route) => route.fulfill({ contentType: 'image/jpeg', body: JPEG }));
  await show(page, { theme: 'fluent' }, { wallpaperRev: 7 });
  await expect(page.locator('body')).toHaveClass(/has-wallpaper/);
  // drawn once, small, and shown behind the card: not the compositor's blur, which is drawn again on every frame
  await expect.poll(() => page.evaluate(() => document.documentElement.style.getPropertyValue('--wp-glass'))).toContain('url("data:image/jpeg');
  const card = page.locator('.w-stat').first();
  await expect.poll(() => card.evaluate((n) => n.style.getPropertyValue('--wx'))).toMatch(/^-?[\d.]+px$/);
  expect(await card.evaluate((n) => getComputedStyle(n, '::before').backgroundImage)).toContain('data:image/jpeg');
  expect(await card.evaluate((n) => getComputedStyle(n).backdropFilter)).toBe('none');
});
