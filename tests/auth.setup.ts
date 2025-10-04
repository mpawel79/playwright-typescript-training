import { test as setup } from '@playwright/test'

const authFile = '.auth/user.json';

setup('authentication',async( { page }) => { 

    await page.goto('https://demo.realworld.show/#/login');
    await page.getByText('Sign up').click();
    await page.getByRole('textbox', { name: 'Username' }).fill('pwtest');
    await page.getByRole('textbox', { name: 'Email' }).fill('pwtest@test.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('pwtest');
    await page.getByRole('button', { name: 'Sign up' }).click();
    await page.waitForResponse('https://api.realworld.show/api/tags');

    await page.context().storageState({ path: authFile });

    console.log("User is logged in and state saved to: ", authFile);

});
