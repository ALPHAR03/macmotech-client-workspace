import { expect, test } from '@playwright/test'

test.describe('Client Workspace', () => {
  test('loads the application successfully', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', {
        name: 'Client Workspace',
      }),
    ).toBeVisible()
  })

  test('displays the application description', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByText(
        'A central workspace for client relationships, onboarding, projects and support.',
      ),
    ).toBeVisible()
  })

  test('redirects unknown routes to the home page', async ({ page }) => {
    await page.goto('/unknown-route')

    await expect(page).toHaveURL('/')

    await expect(
      page.getByRole('heading', {
        name: 'Client Workspace',
      }),
    ).toBeVisible()
  })
})