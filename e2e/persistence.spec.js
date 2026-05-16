import { test, expect } from '@playwright/test'

async function submitSelector(page, selector) {
  const input = page.locator('input')
  await input.click()
  await input.fill(selector)
  await page.keyboard.press('Enter')
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await page.locator('.table .strobe').first().waitFor({ state: 'visible' })
})

test('пройденный уровень отмечается в сайдбаре после перезагрузки', async ({ page }) => {
  await submitSelector(page, 'plate')
  await expect(page.locator('.order')).toContainText('Select the bento boxes', { timeout: 4000 })

  await page.reload()
  await page.locator('.table .strobe').first().waitFor({ state: 'visible' })

  await expect(page.locator('.levels a:nth-child(1)')).toHaveClass(/completed/)
})

test('текущий уровень восстанавливается после перезагрузки', async ({ page }) => {
  await page.locator('.levels a:nth-child(5)').click()
  await expect(page.locator('.level-header .level-text')).toContainText('Level 5', { timeout: 2000 })

  await page.reload()
  await page.locator('.table .strobe').first().waitFor({ state: 'visible' })

  await expect(page.locator('.level-header .level-text')).toContainText('Level 5')
})

test('прогресс нескольких уровней сохраняется', async ({ page }) => {
  // Уровень 1
  await submitSelector(page, 'plate')
  await expect(page.locator('.level-header .level-text')).toContainText('Level 2', { timeout: 4000 })
  await page.locator('.table .strobe').first().waitFor({ state: 'visible' })

  // Уровень 2
  await submitSelector(page, 'bento')
  await expect(page.locator('.level-header .level-text')).toContainText('Level 3', { timeout: 4000 })

  await page.reload()
  await page.locator('.table .strobe').first().waitFor({ state: 'visible' })

  await expect(page.locator('.levels a:nth-child(1)')).toHaveClass(/completed/)
  await expect(page.locator('.levels a:nth-child(2)')).toHaveClass(/completed/)
})

test('кнопка сброса прогресса возвращает на уровень 1', async ({ page }) => {
  await submitSelector(page, 'plate')
  await expect(page.locator('.level-header .level-text')).toContainText('Level 2', { timeout: 4000 })

  await page.locator('.reset-progress').click()

  await expect(page.locator('.level-header .level-text')).toContainText('Level 1', { timeout: 2000 })
})

test('после сброса прогресса можно снова проходить уровень 1', async ({ page }) => {
  await submitSelector(page, 'plate')
  await expect(page.locator('.level-header .level-text')).toContainText('Level 2', { timeout: 4000 })
  await page.locator('.table .strobe').first().waitFor({ state: 'visible' })

  await page.locator('.reset-progress').click()
  await expect(page.locator('.level-header .level-text')).toContainText('Level 1', { timeout: 2000 })
  await page.locator('.table .strobe').first().waitFor({ state: 'visible' })

  // После сброса уровень 1 снова проходим
  await submitSelector(page, 'plate')
  await expect(page.locator('.level-header .level-text')).toContainText('Level 2', { timeout: 4000 })
})
