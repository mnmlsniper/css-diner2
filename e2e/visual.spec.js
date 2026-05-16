import { test, expect } from '@playwright/test'

const IS_CI = !!process.env.CI

async function goToLevel(page, levelNumber) {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.evaluate((n) => { localStorage.setItem('currentLevel', n - 1) }, levelNumber)
  await page.reload()
  // Ждём strobe (200ms setTimeout в loadLevel)
  await page.locator('.table .strobe').first().waitFor({ state: 'visible', timeout: 3000 })
}

test.describe('визуальная регрессия', () => {
  test.beforeEach(async ({ page }) => {
    // Отключаем анимации — иначе скриншоты флакуют
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addStyleTag({
      content: '*, *::before, *::after { animation-duration: 0ms !important; transition-duration: 0ms !important; }'
    })
  })

  // По одному уровню из каждой категории
  for (const level of [1, 6, 14, 18, 23, 26, 32]) {
    test(`уровень ${level}: скриншот board`, async ({ page }) => {
      test.skip(IS_CI, 'скриншоты только локально — зависят от платформы')

      await goToLevel(page, level)
      await expect(page.locator('.table')).toHaveScreenshot(`level-${level}-board.png`)
    })
  }

  test('уровень 1: полная страница', async ({ page }) => {
    test.skip(IS_CI, 'скриншоты только локально — зависят от платформы')

    await goToLevel(page, 1)
    await expect(page).toHaveScreenshot('level-1-fullpage.png', { fullPage: true })
  })

  test('уровень 1: панель редактора', async ({ page }) => {
    test.skip(IS_CI, 'скриншоты только локально — зависят от платформы')

    await goToLevel(page, 1)
    await expect(page.locator('.editor')).toHaveScreenshot('level-1-editor.png')
  })

  test('уровень 1: сайдбар с уровнями', async ({ page }) => {
    test.skip(IS_CI, 'скриншоты только локально — зависят от платформы')

    await goToLevel(page, 1)
    await expect(page.locator('.right-col')).toHaveScreenshot('level-1-sidebar.png')
  })
})
