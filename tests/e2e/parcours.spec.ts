import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Tout refuser' }).click();
});

test('la page d’accueil présente la méthode, les offres et la garantie', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Un cuir chevelu plus propre');
  await expect(page.locator('#methode')).toContainText('E · Exfolier');
  await expect(page.locator('#offres')).toContainText('49,90');
  await expect(page.getByRole('heading', { name: '« Résultat ou Remboursé »' })).toBeVisible();
});

test('le choix cookies est mémorisé', async ({ page }) => {
  await page.reload();
  await expect(page.getByRole('dialog', { name: 'Vos choix en matière de cookies' })).toHaveCount(0);
});

test('ajout au panier, offre duo et paiement non configuré géré proprement', async ({ page }) => {
  await page.goto('/produits/brosse-massante-cuir-chevelu');
  await page.getByRole('button', { name: 'Ajouter au panier' }).click();
  await page.getByRole('button', { name: 'Ajouter le sérum' }).click();
  await page.goto('/panier');
  await expect(page.getByText('Offre duo : 1 × 24,90 €')).toBeVisible();
  await expect(page.locator('.cart__total')).toContainText('49,70');

  await page.getByRole('button', { name: 'Passer au paiement sécurisé' }).click();
  await expect(page.locator('.cart__summary [role=alert]')).toContainText('conditions générales');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Passer au paiement sécurisé' }).click();
  await expect(page.locator('.cart__summary [role=alert]')).toContainText('pas encore configuré');
});

test('le Reset 30 Jours™ bénéficie de la livraison offerte', async ({ page }) => {
  await page.goto('/produits/reset-30-jours');
  await page.getByRole('button', { name: 'Ajouter au panier' }).click();
  await page.goto('/panier');
  await expect(page.getByText('La livraison t’est offerte.')).toBeVisible();
  await expect(page.locator('.cart__total')).toContainText('49,90');
});

test('recherche et filtres du catalogue', async ({ page }) => {
  await page.goto('/boutique?q=romarin');
  await expect(page.getByRole('status')).toContainText('pour « romarin »');
  await expect(page.locator('.product-card')).not.toHaveCount(0);
  await page.goto('/boutique?categorie=pack');
  await expect(page.locator('.product-card')).toHaveCount(2);
});

test('les pages légales sont accessibles depuis le pied de page', async ({ page }) => {
  for (const name of ['Conditions générales de vente', 'Mentions légales', 'Politique de confidentialité', 'Politique cookies']) {
    await page.goto('/');
    await page.getByRole('contentinfo').getByRole('link', { name }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
  }
});

test('en-têtes de sécurité et page 404', async ({ page, request }) => {
  const response = await request.get('/');
  expect(response.headers()['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(response.headers()['x-content-type-options']).toBe('nosniff');
  await page.goto('/produits/inexistant');
  await expect(page.getByRole('heading', { name: 'Page introuvable' })).toBeVisible();
});
