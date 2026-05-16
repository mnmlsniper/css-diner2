import { test, expect } from '@playwright/test'

async function goToLevel(page, levelNumber) {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.evaluate((n) => { localStorage.setItem('currentLevel', n - 1) }, levelNumber)
  await page.reload()
  // Ждём strobe — он появляется после 200ms setTimeout в loadLevel
  await page.locator('.table .strobe').first().waitFor({ state: 'visible', timeout: 3000 })
}

// DOM-снапшоты всех 32 уровней — платформонезависимые, работают в CI
for (let level = 1; level <= 32; level++) {
  test(`уровень ${level}: снапшот разметки board`, async ({ page }) => {
    await goToLevel(page, level)

    const boardHtml = await page.locator('.table').innerHTML()
    const normalized = boardHtml
      .replace(/style="[^"]*"/g, '') // убираем инлайн стили (могут зависеть от вьюпорта)
      .replace(/\s+/g, ' ')
      .trim()

    expect(normalized).toMatchSnapshot(`level-${level}-board.txt`)
  })
}

// Снапшот: какие элементы подсвечены (strobe) на каждом уровне
for (let level = 1; level <= 32; level++) {
  test(`уровень ${level}: снапшот strobe-элементов`, async ({ page }) => {
    await goToLevel(page, level)

    const strobed = await page.locator('.table .strobe').evaluateAll(
      els => els.map(el => {
        const clone = el.cloneNode(true)
        clone.classList.remove('strobe')
        clone.removeAttribute('style')
        return clone.outerHTML
      }).join('\n')
    )
    expect(strobed).toMatchSnapshot(`level-${level}-strobe.txt`)
  })
}

// Текст задания (doThis) для каждого уровня — отдельный тест на каждый уровень,
// чтобы избежать гонок при последовательной навигации внутри одного теста
for (let level = 1; level <= 32; level++) {
  test(`уровень ${level}: текст задания непустой`, async ({ page }) => {
    await goToLevel(page, level)
    const text = await page.locator('.order').textContent()
    expect(text.trim()).not.toBe('')
    expect(text.trim()).toMatchSnapshot(`level-${level}-doThis.txt`)
  })
}
