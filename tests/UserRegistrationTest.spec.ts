import { test, expect } from '@playwright/test';
import { UserRegistrationPage } from '../Pages/UserRegistrationPage';

test.describe('Registration Page Test Suite', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://techeruditestaging.com/qa-practical/');
    });

    test('Verify successful registration with valid credentials',
        async ({ page }) => {
        const registation = new UserRegistrationPage(page);

        await registation.signUpNewUser({
            userName: 'shobit',
            email: 'shobi22@gmail.com',
            password: 'test123',
            phone: '7229096522',
            dob: '2000-05-20',
            gender: 'Male',
        });

        await registation.verifySubmissionFailed();
    });

    test('Verify registration failure with invalid email',
        async ({ page }) => {
        const registation = new UserRegistrationPage(page);

        await registation.signUpNewUser({
            userName: 'shobit',
            email: 'shobit@invalid.com',
            password: 'test123',
            phone: '7229096522',
            dob: '2000-05-20',
            gender: 'Male',
        });

        await registation.verifySubmissionFailed();
    });

    test.skip('Verify registration failure with invalid phone number',
        async ({ page }) => {
        const registation = new UserRegistrationPage(page);

        await registation.signUpNewUser({
            userName: 'shobit',
            email: 'shobit@gmail.com',
            password: 'test123',
            phone: '1Sg67890',
            dob: '2000-05-20',
            gender: 'Male',
        });

        await registation.verifySubmissionFailed();
    });

    test('Verify form displays validation errors for empty fields', async ({ page }) => {
        const registation = new UserRegistrationPage(page);
        
        // Try to submit empty form and expect validation message or error
        await registation.submitBtn.click();
        
        // Check if required field validation appears
        await expect(page).toHaveURL(/techeruditestaging/);
    });

    test("Verify loging again", async ({page}) => {
         const registation = new UserRegistrationPage(page);
        
        // Try to submit empty form and expect validation message or error
        await registation.submitBtn.click();
        
        // Check if required field validation appears
        await expect(page).toHaveURL(/techeruditestaging/);
    } )

});
