import { test, expect } from "@playwright/test";
import { LoginPage } from '../pages/LoginPage';
import { AdminPage } from '../pages/AdminPage';

test('Admin search user', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto('/');
  await login.login('Admin','admin123');

  const admin = new AdminPage(page);
  await admin.gotoAdmin();
  await admin.searchUser('Admin');

  await expect(page.locator('body')).toBeVisible();
});
