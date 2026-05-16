import { test, expect } from '@playwright/test'

async function goToLevel(page, levelNumber) {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.evaluate((n) => { localStorage.setItem('currentLevel', n - 1) }, levelNumber)
  await page.reload()
  await page.locator('.table .strobe').first().waitFor({ state: 'visible', timeout: 3000 })
}

async function submitSelector(page, selector) {
  const input = page.locator('input')
  await input.click()
  await input.fill(selector)
  await page.keyboard.press('Enter')
}

// Репрезентативные уровни из каждой категории селекторов
// [levelNumber, selector, doThis]
const levelCases = [
  [1,  'plate',            'Select the plates'],
  [2,  'bento',            'Select the bento boxes'],
  [3,  '#fancy',           'Select the fancy plate'],
  [4,  'plate apple',      'Select the apple on the plate'],
  [6,  '.small',           'Select the small apples'],
  [7,  'orange.small',     'Select the small oranges'],
  [10, '*',                'Select all the things!'],
  [12, 'plate + apple',    "Select every apple that's next to a plate"],
  [14, 'plate > apple',    'Select the apple directly on a plate'],
  [15, 'plate :first-child','Select the top orange'],
  [17, '.small:last-child','Select the small apple and the pickle'],
  [18, ':nth-child(3)',    'Select the 3rd plate'],
  [25, 'bento:empty',      'Select the empty bentos'],
  [26, 'apple:not(.small)','Select the big apples'],
  [27, '[for]',            'Select the items for someone'],
  [29, '[for=Vitaly]',     "Select Vitaly's meal"],
  [32, '[for*="obb"]',     "Select the meals for names that contain 'obb'"],
]

for (const [levelNum, selector, doThis] of levelCases) {
  test(`уровень ${levelNum}: "${selector}" проходит`, async ({ page }) => {
    await goToLevel(page, levelNum)

    await expect(page.locator('.order')).toContainText(doThis, { timeout: 2000 })

    await submitSelector(page, selector)

    if (levelNum < 32) {
      await expect(page.locator('.level-header .level-text')).toContainText(
        `Level ${levelNum + 1}`,
        { timeout: 4000 }
      )
    } else {
      // Последний уровень — победный экран
      await expect(page.locator('.table')).toContainText('You did it!', { timeout: 4000 })
    }
  })
}

test('неправильный тип без класса не завершает уровень .small', async ({ page }) => {
  await goToLevel(page, 6) // .small — только маленькие яблоки
  await expect(page.locator('.order')).toContainText('Select the small apples')

  await submitSelector(page, 'apple') // находит всё apple, включая не-small

  // Уровень не изменился (элементы shake, но не .editor)
  await expect(page.locator('.order')).toContainText('Select the small apples')
  await expect(page.locator('.table .shake')).toHaveCount(
    await page.locator('.table apple').count()
  )
})

test('нулевой матч вызывает shake на редакторе', async ({ page }) => {
  // .editor.shake появляется только когда ruleSelected.length == 0
  await goToLevel(page, 1)
  await submitSelector(page, 'div') // нет div на уровне 1

  await expect(page.locator('.editor')).toHaveClass(/shake/, { timeout: 1000 })
  await expect(page.locator('.order')).toContainText('Select the plates')
})

test('частичный матч plate на уровне plate,bento не засчитывается', async ({ page }) => {
  await goToLevel(page, 9) // "plate,bento" — нужно оба
  await submitSelector(page, 'plate') // только тарелки

  // Уровень не изменился
  await expect(page.locator('.order')).toContainText('Select all the plates and bentos')
})
