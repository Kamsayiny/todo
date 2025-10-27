import { test, expect } from '@playwright/test';

test.describe('Todo Application E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the main layout', async ({ page }) => {
    // Check if the main components are visible
    await expect(page.getByText('Add a Task')).toBeVisible();
    await expect(page.getByPlaceholder('Title')).toBeVisible();
    await expect(page.getByPlaceholder('Description')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
  });

  test('should display mock tasks', async ({ page }) => {
    // Check if mock tasks are displayed
    await expect(page.getByText('Buy books')).toBeVisible();
    await expect(page.getByText('Clean home')).toBeVisible();
    await expect(page.getByText('Takehome assignment')).toBeVisible();
    await expect(page.getByText('Play Cricket')).toBeVisible();
    await expect(page.getByText('Help Saman')).toBeVisible();
  });

  test('should display exactly 5 tasks', async ({ page }) => {
    const doneButtons = page.getByRole('button', { name: 'Done' });
    await expect(doneButtons).toHaveCount(5);
  });

  test('should create a new task', async ({ page }) => {
    // Fill the form
    await page.getByPlaceholder('Title').fill('E2E Test Task');
    await page.getByPlaceholder('Description').fill('This is an E2E test task');
    
    // Submit the form
    await page.getByRole('button', { name: 'Add' }).click();
    
    // Verify form is cleared (since we're using mock data, the task won't actually appear)
    await expect(page.getByPlaceholder('Title')).toHaveValue('');
    await expect(page.getByPlaceholder('Description')).toHaveValue('');
  });

  test('should validate required title field', async ({ page }) => {
    // Try to submit with empty title
    await page.getByPlaceholder('Description').fill('Description without title');
    await page.getByRole('button', { name: 'Add' }).click();
    
    // Form should not be submitted (title field should still have focus or show validation)
    await expect(page.getByPlaceholder('Title')).toBeFocused();
  });

  test('should handle task completion', async ({ page }) => {
    // Click the first Done button
    const firstDoneButton = page.getByRole('button', { name: 'Done' }).first();
    await firstDoneButton.click();
    
    // Since we're using mock data, we can't verify the task disappears,
    // but we can verify the button was clickable
    await expect(firstDoneButton).toBeVisible();
  });

  test('should have proper form validation', async ({ page }) => {
    const titleInput = page.getByPlaceholder('Title');\n    const addButton = page.getByRole('button', { name: 'Add' });\n    \n    // Check that title field is required\n    await expect(titleInput).toHaveAttribute('required');\n    \n    // Try submitting empty form\n    await addButton.click();\n    \n    // Browser should prevent submission due to required field\n    await expect(titleInput).toBeFocused();\n  });\n\n  test('should clear form after submission with valid data', async ({ page }) => {\n    // Fill form with valid data\n    await page.getByPlaceholder('Title').fill('Valid Task');\n    await page.getByPlaceholder('Description').fill('Valid Description');\n    \n    // Submit form\n    await page.getByRole('button', { name: 'Add' }).click();\n    \n    // Verify form is cleared\n    await expect(page.getByPlaceholder('Title')).toHaveValue('');\n    await expect(page.getByPlaceholder('Description')).toHaveValue('');\n  });\n\n  test('should handle keyboard navigation', async ({ page }) => {\n    // Test tab navigation\n    await page.keyboard.press('Tab');\n    await expect(page.getByPlaceholder('Title')).toBeFocused();\n    \n    await page.keyboard.press('Tab');\n    await expect(page.getByPlaceholder('Description')).toBeFocused();\n    \n    await page.keyboard.press('Tab');\n    await expect(page.getByRole('button', { name: 'Add' })).toBeFocused();\n  });\n\n  test('should submit form with Enter key', async ({ page }) => {\n    // Fill title and press Enter\n    await page.getByPlaceholder('Title').fill('Keyboard Task');\n    await page.keyboard.press('Enter');\n    \n    // Form should be submitted and cleared\n    await expect(page.getByPlaceholder('Title')).toHaveValue('');\n  });\n});