import { test, expect } from '@playwright/test'

// Хелпер: сброс в начало каждого теста
test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  // Ждём пока strobe-анимация инициализируется (setTimeout 200ms в loadLevel)
  await page.locator('.table .strobe').first().waitFor({ state: 'visible' })
})

// Хелпер для ввода селектора
async function submitSelector(page, selector) {
  const input = page.locator('input')
  await input.click()
  await input.fill(selector)
  // Используем keyboard.press, а не locator.press — класс .input-strobe снимается после набора
  await page.keyboard.press('Enter')
}

test('уровень 1: правильный ввод завершает уровень', async ({ page }) => {
  await expect(page.locator('.order')).toContainText('Select the plates')

  await submitSelector(page, 'plate')

  // После победы → уровень 2 (levelTimeout = 1000ms + strobe 200ms)
  await expect(page.locator('.order')).toContainText('Select the bento boxes', { timeout: 4000 })
})

test('неправильный ввод: редактор трясётся, уровень не меняется', async ({ page }) => {
  await expect(page.locator('.order')).toContainText('Select the plates')

  await submitSelector(page, 'div')

  await expect(page.locator('.editor')).toHaveClass(/shake/, { timeout: 1000 })
  await expect(page.locator('.order')).toContainText('Select the plates')
})

test('пустой ввод: ничего не происходит', async ({ page }) => {
  await page.keyboard.press('Enter')
  await expect(page.locator('.order')).toContainText('Select the plates')
})

test('правильные элементы получают класс strobe на уровне 1', async ({ page }) => {
  // Strobe уже ждали в beforeEach
  const strobeCount = await page.locator('.table .strobe').count()
  expect(strobeCount).toBeGreaterThan(0)

  const plateCount = await page.locator('.table plate').count()
  expect(strobeCount).toBe(plateCount)
})

test('наведение на элемент показывает tooltip с HTML', async ({ page }) => {
  const plate = page.locator('.table plate').first()
  // force: true — элемент анимируется (strobe), Playwright иначе ждёт стабильности вечно
  await plate.hover({ force: true })
  await expect(page.locator('.helper')).toBeVisible({ timeout: 2000 })
  await expect(page.locator('.helper')).not.toBeEmpty()
})

test('после прохождения уровень в сайдбаре помечается как выполненный', async ({ page }) => {
  await submitSelector(page, 'plate')

  await expect(page.locator('.order')).toContainText('Select the bento boxes', { timeout: 4000 })
  await expect(page.locator('.levels a').first()).toHaveClass(/completed/)
})

test('кнопка Enter в редакторе эквивалентна нажатию клавиши Enter', async ({ page }) => {
  const input = page.locator('input')
  await input.click()
  await input.fill('plate')
  await page.locator('.enter-button').click()

  await expect(page.locator('.order')).toContainText('Select the bento boxes', { timeout: 4000 })
})
