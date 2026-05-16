import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await page.locator('.table .strobe').first().waitFor({ state: 'visible' })
})

test('клик по пункту меню переходит на нужный уровень', async ({ page }) => {
  await page.locator('.levels a:nth-child(6)').click()
  await expect(page.locator('.order')).toContainText('Select the small apples', { timeout: 2000 })
  await expect(page.locator('.level-header .level-text')).toContainText('Level 6')
})

test('кнопка "следующий" переходит на следующий уровень', async ({ page }) => {
  await expect(page.locator('.level-header .level-text')).toContainText('Level 1')
  await page.locator('.level-nav .next').click()
  await expect(page.locator('.level-header .level-text')).toContainText('Level 2', { timeout: 2000 })
})

test('кнопка "предыдущий" переходит на предыдущий уровень', async ({ page }) => {
  await page.locator('.levels a:nth-child(3)').click()
  await expect(page.locator('.level-header .level-text')).toContainText('Level 3', { timeout: 2000 })

  await page.locator('.level-nav .previous').click()
  await expect(page.locator('.level-header .level-text')).toContainText('Level 2', { timeout: 2000 })
})

test('кнопка "предыдущий" на уровне 1 не уходит за пределы', async ({ page }) => {
  await expect(page.locator('.level-header .level-text')).toContainText('Level 1')
  await page.locator('.level-nav .previous').click()
  await expect(page.locator('.level-header .level-text')).toContainText('Level 1')
})

test('кнопка "следующий" на последнем уровне не уходит за пределы', async ({ page }) => {
  await page.locator('.levels a:nth-child(32)').click()
  await expect(page.locator('.level-header .level-text')).toContainText('Level 32', { timeout: 2000 })

  await page.locator('.level-nav .next').click()
  await expect(page.locator('.level-header .level-text')).toContainText('Level 32')
})

test('меню содержит 32 уровня', async ({ page }) => {
  const count = await page.locator('.levels a').count()
  expect(count).toBe(32)
})
