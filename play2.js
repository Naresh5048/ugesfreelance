const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch({headless: true});
    const page = await browser.newPage();
    
    page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
    
    try {
        await page.goto('http://127.0.0.1:8000/signup.html');
        await page.fill('#fullName', 'Test User');
        await page.fill('#signupEmail', 'test55@example.com');
        await page.fill('#phone', '9876543210');
        await page.fill('#whatsapp', '9876543210');
        await page.fill('#signupPassword', 'password123');
        await page.fill('#confirmPassword', 'password123');
        
        await page.click('button[type="submit"]');
        await page.waitForTimeout(4000);
    } catch(e) {
        console.error("Script error:", e);
    }
    
    await browser.close();
})();
