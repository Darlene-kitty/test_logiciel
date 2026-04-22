
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/login';

test.describe('Tests de connexion avec Page Object', () => {
  
  test('Connexion avec email invalide', async ({ page }) => {

    const homePage = new HomePage(page);
    
 
    await homePage.goto();
    await homePage.goToLoginPage();
    await homePage.login('jpsdmsd@gmail.com', 'motdepasseincorrect');

    await expect(homePage.errorMessage).toBeVisible();
  });

  test('Test de connexion réussi', async ({ page }) => {
    const homePage = new HomePage(page);
    
    await homePage.goto();
    await homePage.goToLoginPage();
    await homePage.login('votre_email@test.com', 'votre_motdepasse');
    
    // Vérifier la connexion réussie. et visualiser avec le show report ou avec ui.
    await expect(page.getByText('Logged in as')).toBeVisible();
  });
});