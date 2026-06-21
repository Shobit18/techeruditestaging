import { test, expect } from '@playwright/test';

test('Verify with valid test data', async ({ page }) => {
  await page.goto('https://techeruditestaging.com/qa-practical/');
  await page.locator('#name-input').fill('Shobit kunwar');
  await page.locator('#email-input').fill('shobit.kunwar@gmail.com');
  await page.locator('input[name="phone"]').fill('7229096522');
  await page.locator('input[name="dob"]').fill('2000-05-20');
 await page.locator('input[name="password"]').fill('test123');
  await page.locator('#gender-select').selectOption('male');
  await page.locator('#signature-canvas').click({
    position: {
      x: 50,
      y: 47
    }
  });

  await page.getByRole('button', { name: 'Clear Signature' }).click();

  await page.locator('#signature-canvas').click({
    position: {
      x: 58,
      y: 21
    }
 });
  await page.locator('#email-input').click();

  await page.getByRole('button', { name: 'Submit' }).click();
  const subText = await page.getByText('Submission failed')
  console.log("Submition text: ", subText);
});

test('Verify with blank test data', async ({ page }) => {
  await page.goto('https://techeruditestaging.com/qa-practical/');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Valid email required')).toBeVisible();
  await expect(page.getByText('Phone must be 10 digits')).toBeVisible();
  await expect(page.getByText('Date of Birth required')).toBeVisible();
  await expect(page.getByText('Minimum 6 characters')).toBeVisible();
  await expect(page.getByText('Minimum 6 characters')).toBeVisible();
  await expect(page.getByText('Gender is required')).toBeVisible();

});

test('Verify with invalid email', async ({ page }) => {
  await page.goto('https://techeruditestaging.com/qa-practical/');
  await page.locator('#name-input').fill('Shobit kunwar');
  await page.locator('#email-input').fill('invalid-email');
  await page.locator('input[name="phone"]').fill('7229096522');
    await page.locator('input[name="dob"]').fill('2000-05-20');
    await page.locator('input[name="password"]').fill('test123');
    await page.locator('#gender-select').selectOption('male');
  await page.locator('#signature-canvas').click({
    position: { x: 50, y: 47 }  });         
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Valid email required')).toBeVisible();
});

test('Verify with invalid phone number', async ({ page }) => {
  await page.goto('https://techeruditestaging.com/qa-practical/');
  await page.locator('#name-input').fill('Shobit kunwar');
  await page.locator('#email-input').fill('shobit.kunwar@gmail.com');
  await page.locator('input[name="phone"]').fill('123456789');
    await page.locator('input[name="dob"]').fill('2000-05-20');
    await page.locator('input[name="password"]').fill('test123');
    await page.locator('#gender-select').selectOption('male');
  await page.locator('#signature-canvas').click({
    position: { x: 50, y: 47 }  });         
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Phone must be 10 digits')).toBeVisible();            

});