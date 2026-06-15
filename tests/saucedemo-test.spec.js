const { test, expect, chromium } = require('@playwright/test');

const BASE_URL = 'https://www.saucedemo.com/';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

test.describe('Sauce Demo UI Automation Tests', () => {
  let browser;
  let page;

  test.beforeAll(async () => {
    browser = await chromium.launch({
      headless: false,
      slowMo: 300,
    });
  });

  test.beforeEach(async () => {
    page = await browser.newPage();
  });

  test.afterEach(async () => {
    await page.close();
  });

  test.afterAll(async () => {
    await browser.close();
  });

  test('Login with valid credentials', async () => {
    await page.goto(BASE_URL, { timeout: 60000, waitUntil: 'domcontentloaded' });
    
    await page.waitForSelector('input#user-name', { timeout: 30000 });
    
    await page.locator('input#user-name').fill(USERNAME);
    await page.locator('input#password').fill(PASSWORD);
    await page.locator('input#login-button').click();
    
    await page.waitForURL(/inventory/, { timeout: 30000 });
    await expect(page.locator('.title')).toHaveText('Products');
    console.log('✅ Login successful!');
  });

  test('Add item to cart', async () => {
    await page.goto(BASE_URL, { timeout: 60000, waitUntil: 'domcontentloaded' });
    
    await page.locator('input#user-name').fill(USERNAME);
    await page.locator('input#password').fill(PASSWORD);
    await page.locator('input#login-button').click();
    
    await page.waitForURL(/inventory/, { timeout: 30000 });
    
    await page.locator('button[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
    console.log('✅ Item added to cart!');
  });

  test('Navigate to cart', async () => {
    await page.goto(BASE_URL, { timeout: 60000, waitUntil: 'domcontentloaded' });
    
    await page.locator('input#user-name').fill(USERNAME);
    await page.locator('input#password').fill(PASSWORD);
    await page.locator('input#login-button').click();
    
    await page.waitForURL(/inventory/, { timeout: 30000 });
    
    await page.locator('button[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    
    await page.waitForURL(/cart/, { timeout: 30000 });
    await expect(page.locator('.title')).toHaveText('Your Cart');
    console.log('✅ Navigated to cart!');
  });

  test('Checkout process', async () => {
    await page.goto(BASE_URL, { timeout: 60000, waitUntil: 'domcontentloaded' });
    
    await page.locator('input#user-name').fill(USERNAME);
    await page.locator('input#password').fill(PASSWORD);
    await page.locator('input#login-button').click();
    
    await page.waitForURL(/inventory/, { timeout: 30000 });
    
    await page.locator('button[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    
    await page.waitForURL(/cart/, { timeout: 30000 });
    await page.locator('button[data-test="checkout"]').click();
    
    await page.waitForURL(/checkout-step-one/, { timeout: 30000 });
    await page.locator('input#first-name').fill('John');
    await page.locator('input#last-name').fill('Doe');
    await page.locator('input#postal-code').fill('12345');
    await page.locator('input#continue').click();
    
    await page.waitForURL(/checkout-step-two/, { timeout: 30000 });
    await page.locator('button[data-test="finish"]').click();
    
    await page.waitForURL(/checkout-complete/, { timeout: 30000 });
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
    console.log('✅ Checkout completed!');
  });

  test('Logout', async () => {
    await page.goto(BASE_URL, { timeout: 60000, waitUntil: 'domcontentloaded' });
    
    await page.locator('input#user-name').fill(USERNAME);
    await page.locator('input#password').fill(PASSWORD);
    await page.locator('input#login-button').click();
    
    await page.waitForURL(/inventory/, { timeout: 30000 });
    
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    
    await page.waitForURL(/$/, { timeout: 30000 });
    await expect(page.locator('input#user-name')).toBeVisible();
    console.log('✅ Logout successful!');
  });
});