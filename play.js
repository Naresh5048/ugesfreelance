const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    
    page.on('console', msg => console.log('BROWSER_CONSOLE:', msg.text()));
    page.on('pageerror', err => console.log('BROWSER_ERROR:', err.message));
    
    await page.goto('http://localhost:8000/signup.html', {waitUntil: 'networkidle'});
    
    // Fill signup form
    await page.fill('#fullName', 'Test Name');
    await page.fill('#signupEmail', 'test@test.com');
    await page.fill('#phone', '1234567890');
    await page.fill('#whatsapp', '1234567890');
    await page.fill('#signupPassword', 'password');
    await page.fill('#confirmPassword', 'password');
    
    console.log('Filled form. clicking Register...');
    await page.click('button[type="submit"]');
    
    await page.waitForTimeout(5000); // Wait 5 seconds to see what it does
    
    const text = await page.evaluate(() => document.querySelector('button[type="submit"]').textContent);
    console.log('Button text:', text);
    
    await browser.close();
})();
