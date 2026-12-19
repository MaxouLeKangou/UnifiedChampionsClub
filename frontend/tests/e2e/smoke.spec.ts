import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

/** Erreurs de la console, politique de sécurité comprise. */
function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', error => errors.push(error.message))
  return errors
}

const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

/** Première page de jeu proposée par la landing. */
async function firstGamePath(page: Page) {
  await page.goto('/')
  return await page.locator('a[href^="/teams/"]').first().getAttribute('href') ?? ''
}

test('la landing se charge sans erreur', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto('/', { waitUntil: 'networkidle' })

  await expect(page.locator('h1')).toHaveCount(1)
  expect(errors).toEqual([])
})

test('une page de jeu s’ouvre depuis la landing sans erreur', async ({ page }) => {
  const errors = watchErrors(page)
  const path = await firstGamePath(page)
  await page.goto(path, { waitUntil: 'networkidle' })

  await expect(page.locator('h1')).toHaveCount(1)
  expect(errors).toEqual([])
})

test('le menu mobile s’ouvre et se ferme', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/', { waitUntil: 'networkidle' })

  await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden()
})

for (const width of [390, 820, 1440]) {
  test(`aucun défilement horizontal à ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const path = await firstGamePath(page)
    expect(await overflow(page)).toBe(0)

    await page.goto(path)
    expect(await overflow(page)).toBe(0)
  })
}

test('la landing n’a pas de défaut d’accessibilité critique', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/', { waitUntil: 'networkidle' })

  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations.filter(violation => violation.impact === 'critical')).toEqual([])
})

test('en mouvement réduit, tout est visible et rien ne bouge', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/', { waitUntil: 'networkidle' })

  await expect(page.locator('.intro')).toBeHidden()
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
  const masked = await page.evaluate(() =>
    [...document.querySelectorAll('[data-fx]')].filter(element => getComputedStyle(element).opacity !== '1').length)
  expect(masked).toBe(0)
})

test('le clavier atteint d’abord le lien d’évitement', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/', { waitUntil: 'networkidle' })

  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Aller au contenu' })).toBeFocused()
})

test('les mentions légales sont accessibles depuis le pied de page', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.getByRole('link', { name: 'Mentions légales' }).click()

  await expect(page).toHaveURL(/\/legal$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Mentions légales')
})
