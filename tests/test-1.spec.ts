import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await page.pause();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('test');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('username');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');

  await expect(page.getByRole('textbox', { name: 'What needs to be done?' })).toBeEmpty();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('test');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
});